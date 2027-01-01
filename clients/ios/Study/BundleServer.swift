import Foundation
import Network

/// Only public files in the application bundle are reachable via HTTP.
/// Keep the origin stable for WKWebsiteDataStore, but change the document path on each launch.
final class BundleServer {
    static let port: NWEndpoint.Port = 49261
    static let host = "127.0.0.1"
    private static let authority = "\(host):\(port.rawValue)"
    private let queue = DispatchQueue(label: "study.bundle.loopback", qos: .userInitiated)
    private let listener: NWListener
    private let root: URL
    private let prefix = "/\(UUID().uuidString)/"
    private var active = Set<ObjectIdentifier>()
    private static let types = [
        "html": "text/html; charset=utf-8", "css": "text/css; charset=utf-8",
        "js": "text/javascript; charset=utf-8", "json": "application/json",
        "svg": "image/svg+xml", "png": "image/png", "jpg": "image/jpeg",
        "jpeg": "image/jpeg", "webp": "image/webp", "woff2": "font/woff2",
        "webmanifest": "application/manifest+json"
    ]

    var index: URL {
        URL(string: "http://\(Self.authority)\(prefix)index.html")!
    }

    enum Failure: Error { case incompleteBuild }

    init(root: URL) throws {
        for file in ["index.html", "data.json", "native-adapter.js"] {
            guard FileManager.default.fileExists(atPath: root.appendingPathComponent(file).path) else {
                throw Failure.incompleteBuild
            }
        }
        self.root = root
        let options = NWParameters.tcp
        options.allowLocalEndpointReuse = false
        options.requiredLocalEndpoint = .hostPort(host: .ipv4(.loopback), port: Self.port)
        listener = try NWListener(using: options)
    }

    func start(onState: @escaping (Bool) -> Void) {
        listener.stateUpdateHandler = { [weak self] state in
            guard let self else { return }
            switch state {
            case .ready:
                let owned = self.listener.port == Self.port
                DispatchQueue.main.async { onState(owned) }
            case .failed, .waiting:
                DispatchQueue.main.async { onState(false) }
            default: break
            }
        }
        listener.newConnectionHandler = { [weak self] connection in
            guard let self, case let .hostPort(.ipv4(ip), _) = connection.endpoint,
                  ip == .loopback, self.active.count < 32 else {
                connection.cancel()
                return
            }
            let key = ObjectIdentifier(connection)
            self.active.insert(key)
            connection.stateUpdateHandler = { [weak self, weak connection] state in
                switch state {
                case .failed, .cancelled:
                    self?.active.remove(key)
                    connection?.cancel()
                default: break
                }
            }
            connection.start(queue: self.queue)
            self.queue.asyncAfter(deadline: .now() + 15) { [weak connection] in connection?.cancel() }
            self.read(connection, pending: Data())
        }
        listener.start(queue: queue)
    }

    func stop() { listener.cancel() }

    private func read(_ connection: NWConnection, pending: Data) {
        connection.receive(minimumIncompleteLength: 1, maximumLength: 16_384 - pending.count) {
            [weak self] data, _, ended, error in
            guard let self, let data, !data.isEmpty, error == nil else {
                connection.cancel()
                return
            }
            let request = pending + data
            if let marker = request.range(of: Data("\r\n\r\n".utf8)) {
                let head = String(decoding: request[..<marker.lowerBound], as: UTF8.self)
                self.serve(head, connection: connection)
            } else if request.count < 16_384 && !ended {
                self.read(connection, pending: request)
            } else {
                connection.cancel()
            }
        }
    }

    private func serve(_ request: String, connection: NWConnection) {
        let lines = request.components(separatedBy: "\r\n")
        let parts = lines[0].split(separator: " ")
        let hosts = lines.dropFirst().filter { $0.lowercased().hasPrefix("host:") }
        guard parts.count == 3, parts[0] == "GET", hosts.count == 1,
              hosts.first?.lowercased() == "host: \(Self.authority)",
              parts[1].hasPrefix(prefix) else { return reject(connection) }
        let name = String(parts[1].dropFirst(prefix.count))
        guard name.range(of: #"^[A-Za-z0-9_-][A-Za-z0-9_.-]*$"#, options: .regularExpression) != nil,
              let ext = name.split(separator: ".").last, let mime = Self.types[String(ext)],
              name != "sw.js", name != "update.html",
              let content = try? Data(contentsOf: root.appendingPathComponent(name), options: .mappedIfSafe)
        else { return reject(connection) }

        let headers = [
            "HTTP/1.1 200 OK", "Content-Type: \(mime)", "Content-Length: \(content.count)",
            "Cache-Control: no-store", "Connection: close", "X-Content-Type-Options: nosniff",
            "Referrer-Policy: no-referrer", "Cross-Origin-Resource-Policy: same-origin",
            "Content-Security-Policy: default-src 'none'; script-src 'self' 'unsafe-inline'; " +
            "style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; " +
            "connect-src 'self' https://api.github.com; manifest-src 'self'; frame-ancestors 'none'; " +
            "base-uri 'none'; form-action 'none'; worker-src 'none'", "", ""
        ].joined(separator: "\r\n")
        let response = Data(headers.utf8) + content
        connection.send(content: response, completion: .contentProcessed { _ in connection.cancel() })
    }

    private func reject(_ connection: NWConnection) {
        let response = "HTTP/1.1 404 Not Found\r\nConnection: close\r\nContent-Length: 0\r\n\r\n"
        connection.send(content: Data(response.utf8), completion: .contentProcessed { _ in connection.cancel() })
    }
}
