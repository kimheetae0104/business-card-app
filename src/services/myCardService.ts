/**
 * MyCard Service
 * Handles CRUD operations for user's My Cards
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { MyCard } from '@/types';
import { generateId } from '@/utils/helpers';

const STORAGE_KEY = '@my_cards';

/**
 * Get all My Cards for the current user
 */
export const getAllMyCards = async (): Promise<MyCard[]> => {
  try {
    const cardsJson = await AsyncStorage.getItem(STORAGE_KEY);
    if (!cardsJson) return [];

    const cards: MyCard[] = JSON.parse(cardsJson);
    // Convert date strings back to Date objects
    return cards.map(card => ({
      ...card,
      createdAt: new Date(card.createdAt),
      updatedAt: new Date(card.updatedAt),
      lastSharedAt: card.lastSharedAt ? new Date(card.lastSharedAt) : undefined,
    }));
  } catch (error) {
    console.error('Failed to load My Cards:', error);
    return [];
  }
};

/**
 * Get a specific My Card by ID
 */
export const getMyCardById = async (cardId: string): Promise<MyCard | null> => {
  try {
    const cards = await getAllMyCards();
    return cards.find(card => card.id === cardId) || null;
  } catch (error) {
    console.error('Failed to get My Card:', error);
    return null;
  }
};

/**
 * Get the default My Card
 */
export const getDefaultMyCard = async (): Promise<MyCard | null> => {
  try {
    const cards = await getAllMyCards();
    return cards.find(card => card.isDefault) || cards[0] || null;
  } catch (error) {
    console.error('Failed to get default My Card:', error);
    return null;
  }
};

/**
 * Create a new My Card
 */
export const createMyCard = async (
  cardData: Omit<MyCard, 'id' | 'createdAt' | 'updatedAt' | 'timesShared' | 'qrScans' | 'linkShares'>
): Promise<MyCard> => {
  try {
    const existingCards = await getAllMyCards();

    // If this is the first card, make it default
    const isFirstCard = existingCards.length === 0;

    const newCard: MyCard = {
      ...cardData,
      id: generateId(),
      isDefault: isFirstCard || cardData.isDefault,
      timesShared: 0,
      qrScans: 0,
      linkShares: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // If setting as default, unset other default cards
    if (newCard.isDefault) {
      existingCards.forEach(card => {
        card.isDefault = false;
      });
    }

    const updatedCards = [...existingCards, newCard];
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedCards));

    return newCard;
  } catch (error) {
    console.error('Failed to create My Card:', error);
    throw error;
  }
};

/**
 * Update an existing My Card
 */
export const updateMyCard = async (
  cardId: string,
  updates: Partial<Omit<MyCard, 'id' | 'createdAt' | 'userId'>>
): Promise<MyCard> => {
  try {
    const cards = await getAllMyCards();
    const cardIndex = cards.findIndex(card => card.id === cardId);

    if (cardIndex === -1) {
      throw new Error('My Card not found');
    }

    // If setting as default, unset other defaults
    if (updates.isDefault) {
      cards.forEach(card => {
        if (card.id !== cardId) {
          card.isDefault = false;
        }
      });
    }

    const updatedCard: MyCard = {
      ...cards[cardIndex],
      ...updates,
      updatedAt: new Date(),
    };

    cards[cardIndex] = updatedCard;
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(cards));

    return updatedCard;
  } catch (error) {
    console.error('Failed to update My Card:', error);
    throw error;
  }
};

/**
 * Delete a My Card
 */
export const deleteMyCard = async (cardId: string): Promise<void> => {
  try {
    const cards = await getAllMyCards();
    const cardToDelete = cards.find(card => card.id === cardId);

    if (!cardToDelete) {
      throw new Error('My Card not found');
    }

    const filteredCards = cards.filter(card => card.id !== cardId);

    // If deleted card was default, set first remaining card as default
    if (cardToDelete.isDefault && filteredCards.length > 0) {
      filteredCards[0].isDefault = true;
    }

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filteredCards));
  } catch (error) {
    console.error('Failed to delete My Card:', error);
    throw error;
  }
};

/**
 * Set a My Card as default
 */
export const setDefaultMyCard = async (cardId: string): Promise<void> => {
  try {
    const cards = await getAllMyCards();

    cards.forEach(card => {
      card.isDefault = card.id === cardId;
    });

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
  } catch (error) {
    console.error('Failed to set default My Card:', error);
    throw error;
  }
};

/**
 * Increment share count for a My Card
 */
export const incrementShareCount = async (
  cardId: string,
  method: 'qr' | 'link'
): Promise<void> => {
  try {
    const cards = await getAllMyCards();
    const card = cards.find(c => c.id === cardId);

    if (!card) {
      throw new Error('My Card not found');
    }

    card.timesShared += 1;
    card.lastSharedAt = new Date();

    if (method === 'qr') {
      card.qrScans += 1;
    } else {
      card.linkShares += 1;
    }

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
  } catch (error) {
    console.error('Failed to increment share count:', error);
    throw error;
  }
};

/**
 * Get My Card statistics
 */
export const getMyCardStats = async (cardId: string) => {
  try {
    const card = await getMyCardById(cardId);

    if (!card) {
      throw new Error('My Card not found');
    }

    return {
      totalShares: card.timesShared,
      qrScans: card.qrScans,
      linkShares: card.linkShares,
      lastShared: card.lastSharedAt,
      createdAt: card.createdAt,
    };
  } catch (error) {
    console.error('Failed to get My Card stats:', error);
    throw error;
  }
};
