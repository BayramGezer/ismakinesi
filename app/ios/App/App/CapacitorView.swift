import SwiftUI
import StoreKit
import Capacitor

public struct CapacitorView: UIViewControllerRepresentable {
    public func makeUIViewController(context: Context) -> CAPBridgeViewController {
        HGBridgeViewController()
    }

    public func updateUIViewController(_ vc: CAPBridgeViewController, context: Context) {}
}

class HGBridgeViewController: CAPBridgeViewController {
    override open func capacitorDidLoad() {
        bridge?.registerPluginInstance(FullVersionPlugin())
    }
}

/// "Tam sürüm" kilidi: tek seferlik (non-consumable) uygulama içi satın alma, StoreKit 2.
/// JS: Capacitor.Plugins.FullVersion.status() / product() / buy() / restore(), olay: "change" {pro}
@objc(FullVersionPlugin)
public class FullVersionPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "FullVersionPlugin"
    public let jsName = "FullVersion"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "status", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "product", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "buy", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "restore", returnType: CAPPluginReturnPromise)
    ]

    static let productID = "com.bayramgezer.ismakinesi.full"
    private var updates: Task<Void, Never>?

    override public func load() {
        updates = Task.detached { [weak self] in
            for await result in Transaction.updates {
                if case .verified(let t) = result {
                    await t.finish()
                    let pro = await FullVersionPlugin.owned()
                    self?.notifyListeners("change", data: ["pro": pro])
                }
            }
        }
    }

    deinit { updates?.cancel() }

    static func owned() async -> Bool {
        for await result in Transaction.currentEntitlements {
            if case .verified(let t) = result, t.productID == productID, t.revocationDate == nil {
                return true
            }
        }
        return false
    }

    @objc func status(_ call: CAPPluginCall) {
        Task {
            let pro = await FullVersionPlugin.owned()
            call.resolve(["pro": pro])
        }
    }

    @objc func product(_ call: CAPPluginCall) {
        Task {
            do {
                guard let p = try await Product.products(for: [FullVersionPlugin.productID]).first else {
                    call.reject("Ürün bulunamadı", "NO_PRODUCT")
                    return
                }
                call.resolve(["id": p.id, "price": p.displayPrice, "title": p.displayName, "description": p.description])
            } catch {
                call.reject(error.localizedDescription, "STORE", error)
            }
        }
    }

    @objc func buy(_ call: CAPPluginCall) {
        Task {
            do {
                guard let p = try await Product.products(for: [FullVersionPlugin.productID]).first else {
                    call.reject("Ürün bulunamadı", "NO_PRODUCT")
                    return
                }
                let result = try await p.purchase()
                switch result {
                case .success(let v):
                    if case .verified(let t) = v {
                        await t.finish()
                        call.resolve(["pro": true])
                    } else {
                        call.reject("Satın alma doğrulanamadı", "UNVERIFIED")
                    }
                case .userCancelled:
                    call.resolve(["pro": false, "cancelled": true])
                case .pending:
                    call.resolve(["pro": false, "pending": true])
                @unknown default:
                    call.resolve(["pro": false])
                }
            } catch {
                call.reject(error.localizedDescription, "STORE", error)
            }
        }
    }

    @objc func restore(_ call: CAPPluginCall) {
        Task {
            do { try await AppStore.sync() } catch {}
            let pro = await FullVersionPlugin.owned()
            call.resolve(["pro": pro])
        }
    }
}
