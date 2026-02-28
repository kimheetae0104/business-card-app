import Foundation

public struct MyCard: Codable, Identifiable {
    public let id: String
    public var userId: String
    
    // Core Info
    public var name: String
    public var company: String
    public var title: String
    public var email: String
    public var phone: String
    
    // Optional Info
    public var website: String?
    public var address: String?
    public var bio: String?
    public var socialLinks: [String: String]?
    
    // Customization
    public var templateId: String?
    public var badge: BadgeType
    public var colorTheme: String?
    
    // Status
    public var isDefault: Bool
    public var privacyLevel: PrivacyLevel
    
    // Stats
    public var totalShares: Int
    public var lastSharedAt: Date?
    
    public var createdAt: Date
    public var updatedAt: Date
    
    public enum BadgeType: String, Codable {
        case work = "work"
        case sideProject = "side_project"
        case personal = "personal"
    }
    
    public enum PrivacyLevel: String, Codable {
        case full = "full"
        case professional = "professional"
        case minimal = "minimal"
    }
    
    public init(id: String = UUID().uuidString, userId: String, name: String, company: String, title: String, email: String, phone: String, badge: BadgeType = .work, privacyLevel: PrivacyLevel = .full) {
        self.id = id
        self.userId = userId
        self.name = name
        self.company = company
        self.title = title
        self.email = email
        self.phone = phone
        self.badge = badge
        self.privacyLevel = privacyLevel
        self.isDefault = false
        self.totalShares = 0
        self.createdAt = Date()
        self.updatedAt = Date()
    }
}
