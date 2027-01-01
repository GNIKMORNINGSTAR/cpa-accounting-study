import UIKit

@main
final class AppDelegate: UIResponder, UIApplicationDelegate {
    func application(_ application: UIApplication,
                     configurationForConnecting session: UISceneSession,
                     options: UIScene.ConnectionOptions) -> UISceneConfiguration {
        let configuration = UISceneConfiguration(name: "Study", sessionRole: session.role)
        configuration.delegateClass = StudyScene.self
        return configuration
    }
}

final class StudyScene: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?
    private let cover = UIView()

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession,
               options: UIScene.ConnectionOptions) {
        guard let scene = scene as? UIWindowScene else { return }
        let window = UIWindow(windowScene: scene)
        window.rootViewController = StudyController()
        self.window = window
        window.makeKeyAndVisible()
    }

    // Do not show an in-progress answer or sync settings in the app switcher.
    func sceneWillResignActive(_ scene: UIScene) {
        guard let window else { return }
        cover.backgroundColor = .systemBackground
        cover.frame = window.bounds
        cover.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        window.addSubview(cover)
    }

    func sceneDidBecomeActive(_ scene: UIScene) {
        cover.removeFromSuperview()
    }
}
