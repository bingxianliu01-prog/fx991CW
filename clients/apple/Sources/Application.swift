#if os(macOS)
import AppKit
import WebKit

@main
@MainActor
final class AppDelegate: NSObject, NSApplicationDelegate {
    private var window: NSWindow!
    private var calculator: Calculator!

    static func main() {
        let delegate = AppDelegate()
        let app = NSApplication.shared
        app.setActivationPolicy(.regular)
        app.delegate = delegate
        withExtendedLifetime(delegate) { app.run() }
    }

    func applicationDidFinishLaunching(_ notification: Notification) {
        let app = NSApplication.shared
        let bar = NSMenu()
        let appMenu = NSMenu()
        bar.addItem(withTitle: "计算器", action: nil, keyEquivalent: "").submenu = appMenu
        appMenu.addItem(withTitle: "关于计算器", action: #selector(NSApplication.orderFrontStandardAboutPanel(_:)), keyEquivalent: "")
        appMenu.addItem(.separator())
        appMenu.addItem(withTitle: "隐藏计算器", action: #selector(NSApplication.hide(_:)), keyEquivalent: "h")
        appMenu.addItem(withTitle: "退出计算器", action: #selector(NSApplication.terminate(_:)), keyEquivalent: "q")
        let edit = NSMenu(title: "编辑")
        bar.addItem(withTitle: "编辑", action: nil, keyEquivalent: "").submenu = edit
        for (title, selector, key) in [
            ("拷贝","copy:","c"), ("粘贴","paste:","v"), ("全选","selectAll:","a")
        ] {
            edit.addItem(withTitle: title, action: NSSelectorFromString(selector), keyEquivalent: key)
        }
        let windows = NSMenu(title: "窗口")
        bar.addItem(withTitle: "窗口", action: nil, keyEquivalent: "").submenu = windows
        windows.addItem(withTitle: "最小化", action: #selector(NSWindow.performMiniaturize(_:)), keyEquivalent: "m")
        windows.addItem(withTitle: "缩放", action: #selector(NSWindow.performZoom(_:)), keyEquivalent: "")
        windows.addItem(withTitle: "关闭窗口", action: #selector(NSWindow.performClose(_:)), keyEquivalent: "w")
        app.mainMenu = bar
        app.windowsMenu = windows
        let height = min(830, (NSScreen.main?.visibleFrame.height ?? 880) - 56)
        let size = NSSize(width: max(350, round(height * 0.49)), height: height)
        window = NSWindow(contentRect: NSRect(origin: .zero, size: size),
                          styleMask: [.titled, .closable, .miniaturizable, .resizable],
                          backing: .buffered, defer: false)
        window.title = "fx-999CN CW II · fx-991CW"
        window.contentMinSize = NSSize(width: 320, height: 350)
        window.isReleasedWhenClosed = false
        window.center()
        window.setFrameAutosaveName("CalculatorWindow")
        calculator = Calculator()
        window.contentView = calculator.web
        window.makeKeyAndOrderFront(nil)
        window.makeFirstResponder(calculator.web)
        app.activate(ignoringOtherApps: true)
        calculator.start()
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { true }
}
#else
import UIKit
import WebKit

@main
final class AppDelegate: UIResponder, UIApplicationDelegate {
    func application(_ application: UIApplication,
                     configurationForConnecting session: UISceneSession,
                     options: UIScene.ConnectionOptions) -> UISceneConfiguration {
        let configuration = UISceneConfiguration(name: nil, sessionRole: session.role)
        configuration.delegateClass = CalculatorScene.self
        return configuration
    }
}

final class CalculatorScene: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options: UIScene.ConnectionOptions) {
        guard let scene = scene as? UIWindowScene else { return }
        let win = UIWindow(windowScene: scene)
        win.rootViewController = CalculatorView()
        window = win
        win.makeKeyAndVisible()
    }
}

final class CalculatorView: UIViewController {
    private let calculator = Calculator()
    override func viewDidLoad() {
        super.viewDidLoad()
        calculator.presenter = self
        view.backgroundColor = UIColor(white: 0.89, alpha: 1)
        let web = calculator.web!
        web.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(web)
        let safe = view.safeAreaLayoutGuide
        NSLayoutConstraint.activate([
            web.topAnchor.constraint(equalTo: safe.topAnchor),
            web.bottomAnchor.constraint(equalTo: safe.bottomAnchor),
            web.leadingAnchor.constraint(equalTo: safe.leadingAnchor),
            web.trailingAnchor.constraint(equalTo: safe.trailingAnchor)
        ])
        calculator.start()
    }

    override var preferredStatusBarStyle: UIStatusBarStyle { .darkContent }
}
#endif
