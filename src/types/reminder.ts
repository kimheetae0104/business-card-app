/**
 * Reminder & Notification Types
 */

export interface Reminder {
  id: string;
  cardId: string;
  userId: string;

  // Reminder Details
  title: string; // "Follow up with John"
  description?: string;
  dueDate: Date;

  // Status
  isCompleted: boolean;
  completedAt?: Date;

  // Notification
  notificationTime?: Date; // When to send push notification
  notificationId?: string; // Expo notification ID
  notificationSent: boolean;

  // Recurrence (optional)
  isRecurring: boolean;
  recurrencePattern?: RecurrencePattern;

  // Metadata
  createdAt: Date;
  updatedAt: Date;
}

export type RecurrencePattern = 'daily' | 'weekly' | 'monthly' | 'custom';

/**
 * Quick reminder presets
 */
export const REMINDER_PRESETS = [
  { label: 'In 1 hour', hours: 1 },
  { label: 'Tomorrow', hours: 24 },
  { label: 'In 3 days', hours: 72 },
  { label: 'Next week', hours: 168 },
  { label: 'In 1 month', hours: 720 },
] as const;

/**
 * Notification payload for handling tap events
 */
export interface ReminderNotificationData {
  type: 'reminder';
  reminderId: string;
  cardId: string;
  title: string;
}
