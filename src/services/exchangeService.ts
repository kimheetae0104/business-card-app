/**
 * Exchange Service
 * Handles exchange history tracking and logging
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { ExchangeHistory, ExchangeStats, MyCard } from '@/types';
import { generateId } from '@/utils/helpers';
import { incrementShareCount } from './myCardService';

const STORAGE_KEY = '@exchange_history';

/**
 * Log a new exchange event
 */
export const logExchange = async (
  myCard: MyCard,
  method: ExchangeHistory['method'],
  recipientInfo?: {
    name?: string;
    email?: string;
  },
  location?: {
    latitude: number;
    longitude: number;
    placeName?: string;
  }
): Promise<ExchangeHistory> => {
  try {
    const exchange: ExchangeHistory = {
      id: generateId(),
      myCardId: myCard.id,
      userId: myCard.userId,
      recipientName: recipientInfo?.name,
      recipientEmail: recipientInfo?.email,
      recipientSaved: false,
      method,
      location,
      tags: generateAutoTags(method, location),
      reminderSet: false,
      reminderCompleted: false,
      interactionCount: 0,
      exchangedAt: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Save exchange
    const exchanges = await getAllExchanges();
    exchanges.push(exchange);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(exchanges));

    // Update My Card stats
    const shareMethod = method.includes('qr') ? 'qr' : 'link';
    await incrementShareCount(myCard.id, shareMethod);

    return exchange;
  } catch (error) {
    console.error('Failed to log exchange:', error);
    throw error;
  }
};

/**
 * Generate auto-tags based on exchange context
 */
const generateAutoTags = (
  method: ExchangeHistory['method'],
  location?: { placeName?: string }
): string[] => {
  const tags = ['exchanged', 'today'];

  // Method-based tags
  if (method === 'qr_scan') {
    tags.push('in-person');
  } else {
    tags.push('online');
  }

  // Location-based tags
  if (location?.placeName) {
    tags.push(location.placeName.toLowerCase().replace(/\s+/g, '-'));
  }

  return tags;
};

/**
 * Get all exchange history
 */
export const getAllExchanges = async (): Promise<ExchangeHistory[]> => {
  try {
    const exchangesJson = await AsyncStorage.getItem(STORAGE_KEY);
    if (!exchangesJson) return [];

    const exchanges: ExchangeHistory[] = JSON.parse(exchangesJson);

    // Convert date strings back to Date objects
    return exchanges.map(exchange => ({
      ...exchange,
      exchangedAt: new Date(exchange.exchangedAt),
      createdAt: new Date(exchange.createdAt),
      updatedAt: new Date(exchange.updatedAt),
      lastContactAt: exchange.lastContactAt
        ? new Date(exchange.lastContactAt)
        : undefined,
      reminderDate: exchange.reminderDate
        ? new Date(exchange.reminderDate)
        : undefined,
    }));
  } catch (error) {
    console.error('Failed to load exchanges:', error);
    return [];
  }
};

/**
 * Get exchanges for a specific My Card
 */
export const getExchangesByCard = async (
  myCardId: string
): Promise<ExchangeHistory[]> => {
  try {
    const allExchanges = await getAllExchanges();
    return allExchanges.filter(ex => ex.myCardId === myCardId);
  } catch (error) {
    console.error('Failed to get exchanges by card:', error);
    return [];
  }
};

/**
 * Get recent exchanges (last N days)
 */
export const getRecentExchanges = async (
  days: number = 7
): Promise<ExchangeHistory[]> => {
  try {
    const allExchanges = await getAllExchanges();
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    return allExchanges.filter(ex => ex.exchangedAt >= cutoffDate);
  } catch (error) {
    console.error('Failed to get recent exchanges:', error);
    return [];
  }
};

/**
 * Update exchange (add notes, set reminder, etc.)
 */
export const updateExchange = async (
  exchangeId: string,
  updates: Partial<Omit<ExchangeHistory, 'id' | 'createdAt'>>
): Promise<ExchangeHistory> => {
  try {
    const exchanges = await getAllExchanges();
    const index = exchanges.findIndex(ex => ex.id === exchangeId);

    if (index === -1) {
      throw new Error('Exchange not found');
    }

    const updatedExchange: ExchangeHistory = {
      ...exchanges[index],
      ...updates,
      updatedAt: new Date(),
    };

    exchanges[index] = updatedExchange;
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(exchanges));

    return updatedExchange;
  } catch (error) {
    console.error('Failed to update exchange:', error);
    throw error;
  }
};

/**
 * Delete an exchange record
 */
export const deleteExchange = async (exchangeId: string): Promise<void> => {
  try {
    const exchanges = await getAllExchanges();
    const filtered = exchanges.filter(ex => ex.id !== exchangeId);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Failed to delete exchange:', error);
    throw error;
  }
};

/**
 * Add note to exchange
 */
export const addExchangeNote = async (
  exchangeId: string,
  note: string
): Promise<void> => {
  await updateExchange(exchangeId, { notes: note });
};

/**
 * Set reminder for exchange
 */
export const setExchangeReminder = async (
  exchangeId: string,
  reminderId: string,
  reminderDate: Date,
  reminderNote?: string
): Promise<void> => {
  await updateExchange(exchangeId, {
    reminderSet: true,
    reminderId,
    reminderDate,
    reminderNote,
  });
};

/**
 * Mark reminder as completed
 */
export const completeExchangeReminder = async (
  exchangeId: string
): Promise<void> => {
  const exchanges = await getAllExchanges();
  const exchange = exchanges.find(ex => ex.id === exchangeId);

  if (!exchange) {
    throw new Error('Exchange not found');
  }

  await updateExchange(exchangeId, {
    reminderCompleted: true,
    lastContactAt: new Date(),
    interactionCount: exchange.interactionCount + 1,
  });
};

/**
 * Get exchange statistics
 */
export const getExchangeStats = async (): Promise<ExchangeStats> => {
  try {
    const allExchanges = await getAllExchanges();
    const now = new Date();

    // Today
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const todayExchanges = allExchanges.filter(
      ex => ex.exchangedAt >= todayStart
    );

    // This week
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - now.getDay());
    const weekExchanges = allExchanges.filter(ex => ex.exchangedAt >= weekStart);

    // This month
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const monthExchanges = allExchanges.filter(
      ex => ex.exchangedAt >= monthStart
    );

    // By method
    const qrScans = allExchanges.filter(ex => ex.method === 'qr_scan').length;
    const linkShares = allExchanges.filter(ex =>
      ['link_share', 'link_kakaotalk', 'link_sms', 'link_email'].includes(
        ex.method
      )
    ).length;
    const nfcExchanges = allExchanges.filter(ex => ex.method === 'nfc').length;

    // Average exchanges per day
    const oldestExchange = allExchanges.reduce((oldest, ex) =>
      ex.exchangedAt < oldest ? ex.exchangedAt : oldest
    , now);
    const daysSinceFirst = Math.max(
      1,
      Math.floor((now.getTime() - oldestExchange.getTime()) / (1000 * 60 * 60 * 24))
    );
    const averageExchangesPerDay = allExchanges.length / daysSinceFirst;

    // Peak exchange day
    const dayCount: Record<string, number> = {};
    allExchanges.forEach(ex => {
      const day = ex.exchangedAt.toLocaleDateString('en-US', { weekday: 'long' });
      dayCount[day] = (dayCount[day] || 0) + 1;
    });
    const peakExchangeDay = Object.keys(dayCount).reduce((a, b) =>
      dayCount[a] > dayCount[b] ? a : b
    , 'Monday');

    // Top location
    const locationCount: Record<string, number> = {};
    allExchanges.forEach(ex => {
      if (ex.location?.placeName) {
        const place = ex.location.placeName;
        locationCount[place] = (locationCount[place] || 0) + 1;
      }
    });
    const topLocation =
      Object.keys(locationCount).length > 0
        ? Object.keys(locationCount).reduce((a, b) =>
            locationCount[a] > locationCount[b] ? a : b
          )
        : undefined;

    // Follow-up rates
    const withReminders = allExchanges.filter(ex => ex.reminderSet).length;
    const reminderSetRate =
      allExchanges.length > 0 ? (withReminders / allExchanges.length) * 100 : 0;

    const completedReminders = allExchanges.filter(
      ex => ex.reminderSet && ex.reminderCompleted
    ).length;
    const reminderCompletionRate =
      withReminders > 0 ? (completedReminders / withReminders) * 100 : 0;

    return {
      totalExchanges: allExchanges.length,
      thisMonth: monthExchanges.length,
      thisWeek: weekExchanges.length,
      today: todayExchanges.length,
      qrScans,
      linkShares,
      nfcExchanges,
      averageExchangesPerDay,
      peakExchangeDay,
      topLocation,
      reminderSetRate,
      reminderCompletionRate,
    };
  } catch (error) {
    console.error('Failed to get exchange stats:', error);
    throw error;
  }
};
