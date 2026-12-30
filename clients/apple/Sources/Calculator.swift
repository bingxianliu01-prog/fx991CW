import Foundation
import WebKit
import UniformTypeIdentifiers

#if os(macOS)
import AppKit
#else
import UIKit
#endif

// Stable origin and path keep the PWA's location-scoped storage independent
// of an installation's bundle UUID, DMG location or release version.
@MainActor
final class Assets: NSObject, WKURLSchemeHandler {
    static let entry = URL(string: "cwcalc://app/index.html")!
    private let webRoot = Bundle.main.resourceURL!.appendingPathComponent("client-web", isDirectory: true)
    private static let types = [
        "js":"text/javascript", "css":"text/css", "html":"text/html",
        "woff2":"font/woff2", "woff":"font/woff", "ttf":"font/ttf",
        "png":"image/png", "svg":"image/svg+xml", "json":"application/json",
        "txt":"text/plain", "webmanifest":"application/manifest+json"
    ]

    private func file(for url: URL) -> URL? {
        guard url.scheme == Self.entry.scheme, url.host == Self.entry.host,
              url.user == nil, url.password == nil, url.port == nil else { return nil }
        let components = url.pathComponents.dropFirst()
        guard !components.isEmpty,
              components.allSatisfy({ !$0.hasPrefix(".") && !$0.contains("/") && !$0.contains("\\") })
        else { return nil }
        let file = webRoot.appendingPathComponent(components.joined(separator: "/")).resolvingSymlinksInPath()
        guard file.path.hasPrefix(webRoot.resolvingSymlinksInPath().path + "/") else { return nil }
        return file
    }

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        // Local assets are small. Finish synchronously on WebKit's queue so a
        // stopped task never gets an asynchronous callback after cancellation.
        guard let url = task.request.url, let file = file(for: url),
              let type = Self.types[file.pathExtension], let bytes = try? Data(contentsOf: file) else {
            task.didFailWithError(URLError(.fileDoesNotExist))
            return
        }
        let encoding = type.hasPrefix("text/") ? "utf-8" : nil
        task.didReceive(URLResponse(url: url, mimeType: type, expectedContentLength: bytes.count, textEncodingName: encoding))
        task.didReceive(bytes)
        task.didFinish()
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}
}

enum JSONFile {
    static let limit = 2 * 1024 * 1024 // identical to data.js
    static func read(_ url: URL) throws -> String {
        let granted = url.startAccessingSecurityScopedResource()
        defer { if granted { url.stopAccessingSecurityScopedResource() } }
        let info = try url.resourceValues(forKeys: [.fileSizeKey, .isRegularFileKey])
        guard info.isRegularFile == true, (info.fileSize ?? 0) <= limit else {
            throw CocoaError(.fileReadTooLarge)
        }
        let handle = try FileHandle(forReadingFrom: url)
        defer { try? handle.close() }
        guard let bytes = try handle.read(upToCount: limit + 1), bytes.count <= limit,
              let text = String(data: bytes, encoding: .utf8) else {
            throw CocoaError(.fileReadCorruptFile)
        }
        // Let the PWA validate its schema and preview changes before import.
        return text
    }
}

@MainActor
final class Calculator: NSObject, WKNavigationDelegate, WKScriptMessageHandler {
    private(set) var web: WKWebView!
    private var activeID: Int?
    #if os(iOS)
    weak var presenter: UIViewController?
    private var exportFolder: URL?
    #endif
    #if CLIENT_TEST
    var testStarted = false
    var filesForTest: URL?
    #endif

    override init() {
        super.init()
        let config = WKWebViewConfiguration()
        config.websiteDataStore = .default()
        config.preferences.javaScriptCanOpenWindowsAutomatically = false
        config.setURLSchemeHandler(Assets(), forURLScheme: Assets.entry.scheme!)
        config.userContentController.add(self, name: "fxNative")
        #if CLIENT_TEST
        registerTestHooks(config)
        #endif
        web = WKWebView(frame: .zero, configuration: config)
        web.navigationDelegate = self
        web.allowsBackForwardNavigationGestures = false
        #if os(iOS)
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.scrollView.bounces = false
        web.scrollView.isScrollEnabled = false
        web.isOpaque = false
        web.backgroundColor = .clear
        #endif
    }

    func start() {
        web.load(URLRequest(url: Assets.entry))
    }

    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        let trusted = action.targetFrame?.isMainFrame == true && action.request.url == Assets.entry
        decisionHandler(trusted ? .allow : .cancel)
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        start()
    }

    #if CLIENT_TEST
    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        runTests()
    }
    #endif

    private func reply(_ id: Int, _ status: String, _ text: String = "") {
        web.callAsyncJavaScript("window.fxReply(id,status,text)",
                arguments: ["id": id, "status": status, "text": text],
                in: nil, in: .page, completionHandler: nil)
    }

    func finish(_ status: String, _ text: String = "") {
        guard let id = activeID else { return }
        activeID = nil
        #if os(iOS)
        if let dir = exportFolder {
            try? FileManager.default.removeItem(at: dir)
            exportFolder = nil
        }
        #endif
        reply(id, status, text)
    }

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.frameInfo.isMainFrame, message.frameInfo.request.url == Assets.entry,
              message.webView === web, message.name == "fxNative",
              let raw = message.body as? String,
              let obj = try? JSONSerialization.jsonObject(with: Data(raw.utf8)) as? [String: Any],
              let id = obj["id"] as? Int else { return }
        guard activeID == nil else { reply(id, "error"); return }
        activeID = id
        let name = obj["name"] as? String ?? "fx-calculator.json"
        let filename = name.range(of: #"^[a-zA-Z0-9_.-]{1,100}\.json$"#, options: .regularExpression) == nil
            ? "fx-calculator.json" : name
        let outgoing: Data?
        switch obj["action"] as? String {
        case "save":
            guard let value = obj["text"] as? String, value.utf8.count <= JSONFile.limit else {
                finish("error"); return
            }
            outgoing = Data(value.utf8)
        case "open": outgoing = nil
        default: finish("error"); return
        }
        #if CLIENT_TEST
        if let file = filesForTest {
            exchange(outgoing, at: file)
            return
        }
        #endif
        chooseFile(outgoing, named: filename)
    }

    func exchange(_ outgoing: Data?, at file: URL) {
        do {
            if let bytes = outgoing {
                try bytes.write(to: file, options: .atomic)
                finish("ok")
            } else {
                finish("ok", try JSONFile.read(file))
            }
        } catch { finish("error") }
    }

    private func chooseFile(_ outgoing: Data?, named name: String) {
        #if os(macOS)
        guard let window = web.window else { finish("error"); return }
        let panel: NSSavePanel
        if outgoing != nil {
            panel = NSSavePanel()
            panel.nameFieldStringValue = name
        } else {
            let opener = NSOpenPanel()
            opener.canChooseDirectories = false
            opener.allowsMultipleSelection = false
            panel = opener
        }
        panel.allowedContentTypes = [.json]
        panel.beginSheetModal(for: window) { [weak self] response in
            guard response == .OK, let file = panel.url else { self?.finish("cancel"); return }
            self?.exchange(outgoing, at: file)
        }
        #else
        guard let host = presenter, host.presentedViewController == nil else {
            finish("error"); return
        }
        let picker: UIDocumentPickerViewController
        if let bytes = outgoing {
            do {
                let dir = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString, isDirectory: true)
                try FileManager.default.createDirectory(at: dir, withIntermediateDirectories: false)
                exportFolder = dir
                let file = dir.appendingPathComponent(name)
                try bytes.write(to: file, options: .atomic)
                picker = UIDocumentPickerViewController(forExporting: [file], asCopy: true)
            } catch { finish("error"); return }
        } else {
            picker = UIDocumentPickerViewController(forOpeningContentTypes: [.json], asCopy: true)
        }
        picker.delegate = self
        picker.allowsMultipleSelection = false
        host.present(picker, animated: true)
        #endif
    }
}

#if os(iOS)
extension Calculator: UIDocumentPickerDelegate {
    func documentPickerWasCancelled(_ controller: UIDocumentPickerViewController) { finish("cancel") }

    func documentPicker(_ controller: UIDocumentPickerViewController, didPickDocumentsAt urls: [URL]) {
        guard let file = urls.first else { finish("cancel"); return }
        if exportFolder != nil { finish("ok") }
        else { exchange(nil, at: file) }
    }
}
#endif
