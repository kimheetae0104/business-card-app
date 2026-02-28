import Foundation

public struct ExchangeStats: Codable {
    public var totalExchanges: Int
    public var thisMonth: Int
    public var thisWeek: Int
    public var today: Int

    // By Method
    public var qrScans: Int
    public var linkShares: Int
    public var nfcExchanges: Int

    // Insights
    public var averageExchangesPerDay: Double
    public var peakExchangeDay: String
    public var topLocation: String?

    // Engagement
    public var reminderSetRate: Double
    public var reminderCompletionRate: Double

    public init(
        totalExchanges: Int = 0,
        thisMonth: Int = 0,
        thisWeek: Int = 0,
        today: Int = 0,
        qrScans: Int = 0,
        linkShares: Int = 0,
        nfcExchanges: Int = 0,
        averageExchangesPerDay: Double = 0.0,
        peakExchangeDay: String = "Monday",
        topLocation: String? = nil,
        reminderSetRate: Double = 0.0,
        reminderCompletionRate: Double = 0.0
    ) {
        self.totalExchanges = totalExchanges
        self.thisMonth = thisMonth
        self.thisWeek = thisWeek
        self.today = today
        self.qrScans = qrScans
        self.linkShares = linkShares
        self.nfcExchanges = nfcExchanges
        self.averageExchangesPerDay = averageExchangesPerDay
        self.peakExchangeDay = peakExchangeDay
        self.topLocation = topLocation
        self.reminderSetRate = reminderSetRate
        self.reminderCompletionRate = reminderCompletionRate
    }
}
