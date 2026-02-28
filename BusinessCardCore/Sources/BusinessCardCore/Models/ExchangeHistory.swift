import Foundation

public struct ExchangeHistory: Codable, Identifiable {
    public let id: String
    public var myCardId: String
    public var userId: String

    // Exchange details
    public var method: ExchangeMethod
    public var exchangedAt: Date

    // Recipient Info (Optional/Scanned)
    public var recipientName: String?
    public var recipientEmail: String?
    public var recipientSaved: Bool

    // Context
    public var location: ExchangeLocation?
    public var tags: [String]?
    public var notes: String?

    // Follow-up
    public var reminderSet: Bool
    public var reminderId: String?
    public var reminderDate: Date?
    public var reminderNote: String?
    public var reminderCompleted: Bool

    // Engagement
    public var lastContactAt: Date?
    public var interactionCount: Int

    public var createdAt: Date
    public var updatedAt: Date

    public enum ExchangeMethod: String, Codable {
        case qrScan = "qr_scan"
        case linkShare = "link_share"
        case linkKakaoTalk = "link_kakaotalk"
        case linkSms = "link_sms"
        case linkEmail = "link_email"
        case nfc = "nfc"
    }

    public struct ExchangeLocation: Codable {
        public let latitude: Double
        public let longitude: Double
        public let placeName: String?

        public init(latitude: Double, longitude: Double, placeName: String? = nil) {
            self.latitude = latitude
            self.longitude = longitude
            self.placeName = placeName
        }
    }

    public init(
        id: String = UUID().uuidString, myCardId: String, userId: String, method: ExchangeMethod,
        location: ExchangeLocation? = nil
    ) {
        self.id = id
        self.myCardId = myCardId
        self.userId = userId
        self.method = method
        self.location = location
        self.exchangedAt = Date()
        self.recipientSaved = false
        self.reminderSet = false
        self.reminderCompleted = false
        self.interactionCount = 0
        self.createdAt = Date()
        self.updatedAt = Date()
    }
}
