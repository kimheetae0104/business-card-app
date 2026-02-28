/**
 * User Profile & Settings
 */

export interface User {
  id: string;
  email: string;
  name: string;
  profileImageUrl?: string;

  // Settings
  settings: UserSettings;

  // Subscription
  plan: SubscriptionPlan;
  subscriptionExpiry?: Date;

  // Stats
  stats: UserStats;

  // Timestamps
  createdAt: Date;
  updatedAt: Date;
}

export interface UserSettings {
  // Notifications
  remindersEnabled: boolean;
  pushNotificationsEnabled: boolean;
  emailNotificationsEnabled: boolean;

  // Privacy
  defaultCardVisibility: 'public' | 'private';
  sharePhoneNumber: boolean;
  shareEmail: boolean;
  shareAddress: boolean;

  // Display
  defaultCardView: 'grid' | 'stack' | 'list';
  defaultSortBy: 'date' | 'name' | 'company' | 'lastContacted';
  theme: 'light' | 'dark' | 'auto';

  // Features
  autoTagging: boolean;
  autoReminders: boolean;

  // Language
  language: 'en' | 'ko' | 'ja' | 'zh';
}

export interface UserStats {
  totalCards: number;
  cardsScannedThisMonth: number;
  exchangesThisMonth: number;
  lastActiveAt: Date;
}

export type SubscriptionPlan = 'free' | 'pro' | 'business';

/**
 * Default user settings
 */
export const DEFAULT_USER_SETTINGS: UserSettings = {
  remindersEnabled: true,
  pushNotificationsEnabled: true,
  emailNotificationsEnabled: false,
  defaultCardVisibility: 'private',
  sharePhoneNumber: true,
  shareEmail: true,
  shareAddress: false,
  defaultCardView: 'grid',
  defaultSortBy: 'date',
  theme: 'auto',
  autoTagging: true,
  autoReminders: false,
  language: 'en',
};
