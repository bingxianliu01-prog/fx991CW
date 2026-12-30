#if CLIENT_TEST
import Foundation
import WebKit
#if os(macOS)
import AppKit
#else
import UIKit
#endif

// This extension and the named JS fixture are not linked into release binaries.
// All IPC still traverses the actual native handler. Only the system file panel
// is replaced by a path inside the disposable test profile.
@MainActor
extension Calculator {
    func registerTestHooks(_ config: WKWebViewConfiguration) {
        let script = """
          window.nativeTestErrors = [];
          window.addEventListener('error', e => nativeTestErrors.push(e.message || e.target.src || e.target.href || 'resource'), true);
          window.addEventListener('unhandledrejection', e => nativeTestErrors.push(String(e.reason)));
          """
        config.userContentController.addUserScript(WKUserScript(source: script, injectionTime: .atDocumentStart, forMainFrameOnly: true))
    }

    private var directory: URL {
        #if os(macOS)
        return URL(fileURLWithPath: ProcessInfo.processInfo.environment["FX_TEST_DIR"]!, isDirectory: true)
        #else
        return FileManager.default.urls(for: .documentDirectory, in: .userDomainMask).first!
        #endif
    }

    func runTests() {
        guard !testStarted else { return }
        testStarted = true
        Task { @MainActor in
            let phase = CommandLine.arguments.contains("--restart") ? "restart" : "fresh"
            let output = directory.appendingPathComponent(phase+".json")
            do {
                try await Task.sleep(nanoseconds: 650_000_000)
                let source = try String(contentsOf: Bundle.main.url(forResource:"apple-native", withExtension:"js")!, encoding:.utf8)
                var record: [String: Any] = [:]
                let scenario = try await web.callAsyncJavaScript(
                    "await document.fonts.ready; return await (" + source + "\n)(phase)",
                    arguments: ["phase":phase], in:nil, contentWorld:.page)
                record["core"] = scenario
                let sample = directory.appendingPathComponent(phase+"-backup.json")
                filesForTest = sample
                let roundtrip = try await web.callAsyncJavaScript("""
                    const backup = calculatorData.backup();
                    await cwClient.save('Calculator.json',backup);
                    const result = await cwClient.open();
                    if (result !== backup) throw Error('altered JSON');
                    calculatorData.parse(result);
                    return result.length;
                    """,arguments: [:],in:nil,contentWorld:.page)
                filesForTest = nil
                record["roundTrip"] = roundtrip
                let large = directory.appendingPathComponent("oversize.json")
                try Data(repeating:0,count:JSONFile.limit + 1).write(to:large)
                guard (try? JSONFile.read(large)) == nil else { throw CocoaError(.fileReadTooLarge) }
                try FileManager.default.removeItem(at:large)
                record["sizeLimit"] = true
                if phase == "fresh" {
                    _ = try await web.evaluateJavaScript("""
                        'home 1 settings'.split(' ').forEach(k=>document.querySelector('[data-key="'+k+'"]').click())
                        """)
                    try await Task.sleep(nanoseconds: 450_000_000)
                    record["portrait"] = try await snapshot("portrait")
                    #if os(macOS)
                    web.window?.setContentSize(NSSize(width:844,height:390))
                    #else
                    web.window?.windowScene?.requestGeometryUpdate(.iOS(interfaceOrientations: .landscapeRight))
                    #endif
                    try await Task.sleep(nanoseconds: 1_500_000_000)
                    #if os(iOS)
                    if UIDevice.current.userInterfaceIdiom == .pad && web.bounds.width < web.bounds.height,
                       let host = web.superview {
                        // Windowed iPadOS can reject programmatic scene rotation.
                        // Test a smaller landscape window in that case and mark
                        // it explicitly, never report it as device rotation.
                        let oldFrame = web.frame
                        NSLayoutConstraint.deactivate(host.constraints.filter { ($0.firstItem as? UIView) === web })
                        web.translatesAutoresizingMaskIntoConstraints = true
                        web.frame = CGRect(origin:oldFrame.origin,
                            size:CGSize(width: oldFrame.width, height:floor(oldFrame.width * 0.63)))
                        record["windowResizeOnly"] = true
                        try await Task.sleep(nanoseconds: 600_000_000)
                    }
                    #endif
                    record["landscape"] = try await snapshot("landscape")
                }
                #if os(macOS)
                if phase == "restart" {
                    _ = try await web.evaluateJavaScript("""
                        document.activeElement.blur();
                        'home 1 AC'.split(' ').forEach(k=>document.querySelector('[data-key="'+k+'"]').click())
                        """)
                    let window = web.window!
                    window.makeFirstResponder(web)
                    // AppKit events go to this test window only. No global event
                    // posting, accessibility grants or system automation.
                    let keys: [(String,UInt16)] = [("6",22),("7",26),("\r",36)]
                    for (key, code) in keys {
                        for kind in [NSEvent.EventType.keyDown,.keyUp] {
                            let event = NSEvent.keyEvent(with:kind,location:.zero,modifierFlags:[],
                                timestamp:ProcessInfo.processInfo.systemUptime,windowNumber:window.windowNumber,
                                context:nil,characters:key,charactersIgnoringModifiers:key,isARepeat:false,keyCode:code)!
                            window.sendEvent(event)
                        }
                        try await Task.sleep(nanoseconds: 130_000_000)
                    }
                    record["keyboard"] = try await web.evaluateJavaScript("String(calculatorData.parse(calculatorData.backup()).ans)")
                }
                #endif
                record["errors"] = try await web.evaluateJavaScript("window.nativeTestErrors")
                try await Task.sleep(nanoseconds: 900_000_000)
                try JSONSerialization.data(withJSONObject:record,options:.sortedKeys).write(to:output,options:.atomic)
            } catch {
                let failure: [String:String] = ["error":String(describing:error)]
                try? JSONSerialization.data(withJSONObject:failure).write(to:output,options:.atomic)
            }
            #if os(macOS)
            NSApplication.shared.terminate(nil)
            #endif
        }
    }

    private func snapshot(_ name: String) async throws -> Any {
        let image = try await web.takeSnapshot(configuration:nil)
        #if os(macOS)
        let bytes = NSBitmapImageRep(data:image.tiffRepresentation!)!.representation(using:.png,properties:[:])!
        #else
        let bytes = image.pngData()!
        #endif
        try bytes.write(to:directory.appendingPathComponent(name+".png"))
        return try await web.evaluateJavaScript("""
            (() => {
                const inside = [...document.querySelectorAll('[data-key]')].every(button=>{
                    const r=button.getBoundingClientRect();
                    return r.width>0 && r.height>0 && r.left>=-1 && r.top>=-1 && r.right<=innerWidth+1 && r.bottom<=innerHeight+1;
                });
                return {inside,width:innerWidth,height:innerHeight,dpr:devicePixelRatio};
            })()
            """) as Any
    }
}
#endif
