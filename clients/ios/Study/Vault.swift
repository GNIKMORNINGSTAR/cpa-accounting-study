import Foundation
import Security

/// Only the opt-in sync code is stored here, never the exported study document.
enum Vault {
    enum Failure: Error { case unavailable, malformed }

    private static var item: [String: Any] {
        [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrService as String: Bundle.main.bundleIdentifier!,
            kSecAttrAccount as String: "study-sync-v1",
            kSecAttrSynchronizable as String: false
        ]
    }

    static func load() throws -> String {
        var query = item
        query[kSecReturnData as String] = true
        query[kSecMatchLimit as String] = kSecMatchLimitOne
        var raw: CFTypeRef?
        let status = SecItemCopyMatching(query as CFDictionary, &raw)
        if status == errSecItemNotFound { return "" }
        guard status == errSecSuccess, let data = raw as? Data,
              let value = String(data: data, encoding: .utf8) else { throw Failure.unavailable }
        return value
    }

    static func save(_ value: String) throws {
        guard value.hasPrefix("CPS1."), value.utf8.count <= 4096 else { throw Failure.malformed }
        let values: [String: Any] = [
            kSecValueData as String: Data(value.utf8),
            kSecAttrAccessible as String: kSecAttrAccessibleWhenUnlockedThisDeviceOnly
        ]
        let status = SecItemUpdate(item as CFDictionary, values as CFDictionary)
        if status == errSecItemNotFound {
            var query = item
            query.merge(values) { _, new in new }
            guard SecItemAdd(query as CFDictionary, nil) == errSecSuccess else { throw Failure.unavailable }
        } else if status != errSecSuccess {
            throw Failure.unavailable
        }
    }

    static func clear() throws {
        let status = SecItemDelete(item as CFDictionary)
        guard status == errSecSuccess || status == errSecItemNotFound else { throw Failure.unavailable }
    }
}
