import Foundation

public protocol ExchangeManagerProtocol {
    func logExchange(
        myCardId: String, userId: String, method: ExchangeHistory.ExchangeMethod,
        location: ExchangeHistory.ExchangeLocation?
    ) throws -> ExchangeHistory
    func getAllExchanges() throws -> [ExchangeHistory]
    func getExchanges(byCardId myCardId: String) throws -> [ExchangeHistory]
    func updateExchange(_ exchange: ExchangeHistory) throws -> ExchangeHistory
    func deleteExchange(byId id: String) throws
    func getExchangeStats() throws -> ExchangeStats
}

public class ExchangeManager: ExchangeManagerProtocol {
    private let userDefaults: UserDefaults
    private let storageKey = "co.namecard.exchangeHistory"
    private var myCardManager: MyCardManagerProtocol?

    public init(userDefaults: UserDefaults = .standard, myCardManager: MyCardManagerProtocol? = nil)
    {
        self.userDefaults = userDefaults
        self.myCardManager = myCardManager
    }

    public func logExchange(
        myCardId: String, userId: String, method: ExchangeHistory.ExchangeMethod,
        location: ExchangeHistory.ExchangeLocation? = nil
    ) throws -> ExchangeHistory {
        var newExchange = ExchangeHistory(
            myCardId: myCardId,
            userId: userId,
            method: method,
            location: location
        )
        newExchange.tags = generateAutoTags(method: method, location: location)

        var exchanges = try getAllExchanges()
        exchanges.append(newExchange)
        try saveExchanges(exchanges)

        // Try incrementing share count if myCardManager is available
        try? myCardManager?.incrementShareCount(forCardId: myCardId, method: method.rawValue)

        return newExchange
    }

    public func getAllExchanges() throws -> [ExchangeHistory] {
        guard let data = userDefaults.data(forKey: storageKey) else {
            return []
        }
        let decoder = JSONDecoder()
        return try decoder.decode([ExchangeHistory].self, from: data)
    }

    public func getExchanges(byCardId myCardId: String) throws -> [ExchangeHistory] {
        let allExchanges = try getAllExchanges()
        return allExchanges.filter { $0.myCardId == myCardId }
    }

    public func updateExchange(_ exchange: ExchangeHistory) throws -> ExchangeHistory {
        var exchanges = try getAllExchanges()
        guard let index = exchanges.firstIndex(where: { $0.id == exchange.id }) else {
            throw NSError(
                domain: "ExchangeError", code: 404,
                userInfo: [NSLocalizedDescriptionKey: "Exchange record not found"])
        }

        var updatedExchange = exchange
        updatedExchange.updatedAt = Date()
        exchanges[index] = updatedExchange

        try saveExchanges(exchanges)
        return updatedExchange
    }

    public func deleteExchange(byId id: String) throws {
        var exchanges = try getAllExchanges()
        exchanges.removeAll { $0.id == id }
        try saveExchanges(exchanges)
    }

    public func getExchangeStats() throws -> ExchangeStats {
        let allExchanges = try getAllExchanges()

        let now = Date()
        let calendar = Calendar.current

        let todayExchanges = allExchanges.filter {
            calendar.isDate($0.exchangedAt, inSameDayAs: now)
        }

        let startOfWeek = calendar.date(
            from: calendar.dateComponents([.yearForWeekOfYear, .weekOfYear], from: now))!
        let weekExchanges = allExchanges.filter { $0.exchangedAt >= startOfWeek }

        let startOfMonth = calendar.date(
            from: calendar.dateComponents([.year, .month], from: now))!
        let monthExchanges = allExchanges.filter { $0.exchangedAt >= startOfMonth }

        let qrScans = allExchanges.filter { $0.method == .qrScan }.count
        let linkShares = allExchanges.filter {
            $0.method == .linkShare || $0.method == .linkEmail || $0.method == .linkSms
                || $0.method == .linkKakaoTalk
        }.count
        let nfcExchanges = allExchanges.filter { $0.method == .nfc }.count

        // Simple day calculations
        var dayCount = [String: Int]()
        for ex in allExchanges {
            let formatter = DateFormatter()
            formatter.dateFormat = "EEEE"
            let dayName = formatter.string(from: ex.exchangedAt)
            dayCount[dayName, default: 0] += 1
        }
        let peakExchangeDay = dayCount.max { a, b in a.value < b.value }?.key ?? "Monday"

        var locationCount = [String: Int]()
        allExchanges.forEach { ex in
            if let place = ex.location?.placeName {
                locationCount[place, default: 0] += 1
            }
        }
        let topLocation = locationCount.max { a, b in a.value < b.value }?.key

        let withReminders = allExchanges.filter { $0.reminderSet }
        let completedReminders = withReminders.filter { $0.reminderCompleted }

        let reminderSetRate =
            allExchanges.isEmpty
            ? 0 : Double(withReminders.count) / Double(allExchanges.count) * 100
        let reminderCompletionRate =
            withReminders.isEmpty
            ? 0 : Double(completedReminders.count) / Double(withReminders.count) * 100

        let oldestExchange =
            allExchanges.min(by: { $0.exchangedAt < $1.exchangedAt })?.exchangedAt ?? now
        let daysSinceFirst = max(1.0, now.timeIntervalSince(oldestExchange) / (60 * 60 * 24))
        let avgPerDay = Double(allExchanges.count) / daysSinceFirst

        return ExchangeStats(
            totalExchanges: allExchanges.count,
            thisMonth: monthExchanges.count,
            thisWeek: weekExchanges.count,
            today: todayExchanges.count,
            qrScans: qrScans,
            linkShares: linkShares,
            nfcExchanges: nfcExchanges,
            averageExchangesPerDay: avgPerDay,
            peakExchangeDay: peakExchangeDay,
            topLocation: topLocation,
            reminderSetRate: reminderSetRate,
            reminderCompletionRate: reminderCompletionRate
        )
    }

    private func saveExchanges(_ exchanges: [ExchangeHistory]) throws {
        let encoder = JSONEncoder()
        let data = try encoder.encode(exchanges)
        userDefaults.set(data, forKey: storageKey)
    }

    private func generateAutoTags(
        method: ExchangeHistory.ExchangeMethod, location: ExchangeHistory.ExchangeLocation?
    ) -> [String] {
        var tags = ["exchanged", "today"]

        if method == .qrScan {
            tags.append("in-person")
        } else if method == .nfc {
            tags.append("in-person")
        } else {
            tags.append("online")
        }

        if let placeName = location?.placeName {
            let processedName = placeName.lowercased().replacingOccurrences(of: " ", with: "-")
            tags.append(processedName)
        }

        return tags
    }
}
