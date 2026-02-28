import Foundation

public protocol MyCardManagerProtocol {
    func getAllMyCards() throws -> [MyCard]
    func getMyCard(byId id: String) throws -> MyCard?
    func createMyCard(_ card: MyCard) throws -> MyCard
    func updateMyCard(_ card: MyCard) throws -> MyCard
    func deleteMyCard(byId id: String) throws
    func incrementShareCount(forCardId id: String, method: String) throws
}

public class MyCardManager: MyCardManagerProtocol {
    private let userDefaults: UserDefaults
    private let storageKey = "co.namecard.myCards"

    public init(userDefaults: UserDefaults = .standard) {
        self.userDefaults = userDefaults
    }

    public func getAllMyCards() throws -> [MyCard] {
        guard let data = userDefaults.data(forKey: storageKey) else {
            return []
        }
        let decoder = JSONDecoder()
        return try decoder.decode([MyCard].self, from: data)
    }

    public func getMyCard(byId id: String) throws -> MyCard? {
        let cards = try getAllMyCards()
        return cards.first { $0.id == id }
    }

    public func createMyCard(_ card: MyCard) throws -> MyCard {
        var cards = try getAllMyCards()
        var newCard = card
        newCard.createdAt = Date()
        newCard.updatedAt = Date()

        cards.append(newCard)
        try saveCards(cards)
        return newCard
    }

    public func updateMyCard(_ card: MyCard) throws -> MyCard {
        var cards = try getAllMyCards()
        guard let index = cards.firstIndex(where: { $0.id == card.id }) else {
            throw NSError(
                domain: "MyCardError", code: 404,
                userInfo: [NSLocalizedDescriptionKey: "Card not found"])
        }

        var updatedCard = card
        updatedCard.updatedAt = Date()
        cards[index] = updatedCard

        try saveCards(cards)
        return updatedCard
    }

    public func deleteMyCard(byId id: String) throws {
        var cards = try getAllMyCards()
        cards.removeAll { $0.id == id }
        try saveCards(cards)
    }

    public func incrementShareCount(forCardId id: String, method: String) throws {
        guard var card = try getMyCard(byId: id) else { return }
        card.totalShares += 1
        card.lastSharedAt = Date()
        _ = try updateMyCard(card)
    }

    private func saveCards(_ cards: [MyCard]) throws {
        let encoder = JSONEncoder()
        let data = try encoder.encode(cards)
        userDefaults.set(data, forKey: storageKey)
    }
}
