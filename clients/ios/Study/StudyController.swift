import UIKit
import WebKit

private final class MessageProxy: NSObject, WKScriptMessageHandler {
    weak var owner: StudyController?
    func userContentController(_ userContentController: WKUserContentController,
                               didReceive message: WKScriptMessage) {
        owner?.handle(message)
    }
}

final class StudyController: UIViewController, WKNavigationDelegate, WKUIDelegate, UIDocumentPickerDelegate {
    private var bundleServer: BundleServer?
    private var web: WKWebView?
    private let vaultQueue = DispatchQueue(label: "study.keychain")
    private let exportRoot = FileManager.default.temporaryDirectory.appendingPathComponent("StudyExport", isDirectory: true)
    private var exportRequest: Int?
    private let retry = UIButton(type: .system)
    private let errorLabel = UILabel()

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .systemBackground
        errorLabel.numberOfLines = 0
        errorLabel.textAlignment = .center
        errorLabel.font = .preferredFont(forTextStyle: .body)
        errorLabel.adjustsFontForContentSizeCategory = true
        retry.configuration = .filled()
        retry.tintColor = .label
        retry.configuration?.baseForegroundColor = .systemBackground
        retry.configuration?.cornerStyle = .capsule
        retry.setTitle("重新打开", for: .normal)
        retry.addTarget(self, action: #selector(start), for: .touchUpInside)
        let fallback = UIStackView(arrangedSubviews: [errorLabel, retry])
        fallback.axis = .vertical
        fallback.spacing = 18
        fallback.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(fallback)
        NSLayoutConstraint.activate([
            fallback.centerXAnchor.constraint(equalTo: view.safeAreaLayoutGuide.centerXAnchor),
            fallback.centerYAnchor.constraint(equalTo: view.safeAreaLayoutGuide.centerYAnchor),
            fallback.widthAnchor.constraint(lessThanOrEqualTo: view.safeAreaLayoutGuide.widthAnchor, constant: -48),
            retry.heightAnchor.constraint(greaterThanOrEqualToConstant: 48)
        ])
        removeTemporaryExport()
        start()
    }

    deinit { bundleServer?.stop() }

    @objc private func start() {
        retry.isHidden = true
        errorLabel.text = "正在打开学无止境…"
        do {
            guard let root = Bundle.main.url(forResource: "dist", withExtension: nil) else {
                throw BundleServer.Failure.incompleteBuild
            }
            let server = try BundleServer(root: root)
            bundleServer = server
            server.start { [weak self, weak server] owned in
                guard let self, let server, self.bundleServer === server else { return }
                guard owned else { self.fail(); return }
                if self.web == nil { self.open(server.index) }
            }
        } catch {
            fail()
        }
    }

    private func fail() {
        web?.configuration.userContentController.removeScriptMessageHandler(forName: "study")
        web?.stopLoading()
        web?.removeFromSuperview()
        web = nil
        bundleServer?.stop()
        bundleServer = nil
        errorLabel.text = "未能打开本机离线课程。请稍后重试，已保存的学习记录会保留。"
        retry.isHidden = false
    }

    private func open(_ index: URL) {
        let config = WKWebViewConfiguration()
        config.websiteDataStore = .default()
        let proxy = MessageProxy()
        proxy.owner = self
        config.userContentController.add(proxy, name: "study")
        let web = WKWebView(frame: .zero, configuration: config)
        self.web = web
        web.uiDelegate = self
        web.navigationDelegate = self
        web.isInspectable = false
        web.translatesAutoresizingMaskIntoConstraints = false
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.scrollView.keyboardDismissMode = .interactive
        web.underPageBackgroundColor = .systemBackground
        view.addSubview(web)
        let safe = view.safeAreaLayoutGuide
        NSLayoutConstraint.activate([
            web.topAnchor.constraint(equalTo: safe.topAnchor),
            web.leadingAnchor.constraint(equalTo: safe.leadingAnchor),
            web.trailingAnchor.constraint(equalTo: safe.trailingAnchor),
            web.bottomAnchor.constraint(equalTo: view.keyboardLayoutGuide.topAnchor)
        ])
        let back = UIScreenEdgePanGestureRecognizer(target: self, action: #selector(back(_:)))
        back.edges = .left
        web.addGestureRecognizer(back)
        web.scrollView.panGestureRecognizer.require(toFail: back)
        web.load(URLRequest(url: index, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: 15))
    }

    @objc private func back(_ gesture: UIScreenEdgePanGestureRecognizer) {
        guard gesture.state == .ended, gesture.translation(in: view).x > 56 else { return }
        web?.evaluateJavaScript("window.StudyNativeBack?.()", completionHandler: nil)
    }

    private func isIndex(_ url: URL?) -> Bool {
        guard let url, let index = bundleServer?.index,
              var components = URLComponents(url: url, resolvingAgainstBaseURL: false) else { return false }
        components.fragment = nil
        return components.url == index
    }

    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        if webView === web, action.targetFrame?.isMainFrame == true, isIndex(action.request.url) {
            decisionHandler(.allow)
            return
        }
        decisionHandler(.cancel)
        if webView === web, action.sourceFrame.isMainFrame, isIndex(webView.url),
           action.navigationType == .linkActivated, let url = action.request.url {
            openExternal(url) { _ in }
        }
    }

    private func openExternal(_ url: URL, completion: @escaping (Bool) -> Void) {
        guard url.scheme?.lowercased() == "https", url.user == nil, url.password == nil,
              let host = url.host, !host.isEmpty else { completion(false); return }
        UIApplication.shared.open(url, options: [:], completionHandler: completion)
    }

    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!,
                 withError error: Error) {
        if webView === web, (error as NSError).code != NSURLErrorCancelled { fail() }
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        if webView === web { fail() }
    }

    func webView(_ webView: WKWebView, runJavaScriptConfirmPanelWithMessage message: String,
                 initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (Bool) -> Void) {
        guard webView === web, frame.isMainFrame, isIndex(webView.url), presentedViewController == nil
        else { completionHandler(false); return }
        let alert = UIAlertController(title: "学无止境", message: message, preferredStyle: .alert)
        alert.addAction(UIAlertAction(title: "取消", style: .cancel) { _ in completionHandler(false) })
        alert.addAction(UIAlertAction(title: "确认", style: .default) { _ in completionHandler(true) })
        present(alert, animated: true)
    }

    fileprivate func handle(_ message: WKScriptMessage) {
        let frame = message.frameInfo
        guard let web, web === message.webView, message.name == "study",
              frame.isMainFrame, frame.securityOrigin.protocol == "http",
              frame.securityOrigin.host == BundleServer.host,
              frame.securityOrigin.port == Int(BundleServer.port.rawValue),
              isIndex(web.url), isIndex(frame.request.url),
              let request = message.body as? [String: Any],
              let id = request["id"] as? Int, id >= 0,
              let operation = request["op"] as? String else { return }
        let value = request["value"] as? String ?? ""
        switch operation {
        case "load", "save", "clear":
            vaultQueue.async { [weak self, weak web] in
                let result = Result<String, Error> {
                    switch operation {
                    case "load": return try Vault.load()
                    case "save": try Vault.save(value)
                    default: try Vault.clear()
                    }
                    return ""
                }
                DispatchQueue.main.async {
                    guard let self, let web, web === self.web else { return }
                    switch result {
                    case .success(let code): self.reply(id, true, code)
                    case .failure: self.reply(id, false)
                    }
                }
            }
        case "export":
            guard let name = request["name"] as? String, let data = request["base64"] as? String
            else { reply(id, false); return }
            export(id: id, name: name, encoded: data)
        case "open":
            guard let url = URL(string: value) else { reply(id, false); return }
            openExternal(url) { [weak self] ok in self?.reply(id, ok) }
        default: reply(id, false)
        }
    }

    private func reply(_ id: Int, _ ok: Bool, _ value: String = "") {
        guard let web, isIndex(web.url) else { return }
        web.callAsyncJavaScript("window.StudyNativeReply(id, ok, value)",
                                arguments: ["id": id, "ok": ok, "value": value],
                                in: nil, in: .page, completionHandler: nil)
    }

    private func export(id: Int, name: String, encoded: String) {
        guard exportRequest == nil, presentedViewController == nil, !name.hasPrefix("."),
              name.utf8.count <= 240, !name.contains("/"), !name.contains("\\"),
              name.rangeOfCharacter(from: .controlCharacters) == nil,
              ["docx", "json"].contains((name as NSString).pathExtension.lowercased()),
              encoded.utf8.count <= 64 * 1024 * 1024,
              let data = Data(base64Encoded: encoded), !data.isEmpty else { reply(id, false); return }
        do {
            try FileManager.default.createDirectory(at: exportRoot, withIntermediateDirectories: true)
            let file = exportRoot.appendingPathComponent(name)
            try data.write(to: file, options: [.atomic, .completeFileProtection])
            let picker = UIDocumentPickerViewController(forExporting: [file], asCopy: true)
            picker.delegate = self
            exportRequest = id
            present(picker, animated: true)
        } catch {
            removeTemporaryExport()
            reply(id, false)
        }
    }

    private func removeTemporaryExport() {
        try? FileManager.default.removeItem(at: exportRoot)
    }

    private func finishExport(_ ok: Bool) {
        guard let id = exportRequest else { return }
        exportRequest = nil
        removeTemporaryExport()
        reply(id, ok)
    }

    func documentPicker(_ controller: UIDocumentPickerViewController, didPickDocumentsAt urls: [URL]) {
        finishExport(!urls.isEmpty)
    }

    func documentPickerWasCancelled(_ controller: UIDocumentPickerViewController) {
        finishExport(false)
    }
}
