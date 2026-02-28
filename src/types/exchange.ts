/**
 * Card Exchange Event Tracking
 */

export interface ExchangeEvent {
  id: string;
  userId: string;

  // Exchange Details
  type: 'sent' | 'received';
  method: ExchangeMethod;

  // Card Information
  cardId: string; // Reference to BusinessCard
  recipientName?: string; // If sent
  recipientEmail?: string;
  senderName?: string; // If received
  senderEmail?: string;

  // Context
  location?: LocationData;
  eventName?: string; // "Tech Conference 2024"
  eventTags?: string[];

  // Metadata
  timestamp: Date;
  ipAddress?: string;
  deviceInfo?: string;
}

export type ExchangeMethod = 'qr' | 'link' | 'nfc' | 'manual' | 'bluetooth';

export interface LocationData {
  latitude: number;
  longitude: number;
  placeName?: string;
  city?: string;
  country?: string;
}

/**
 * QR Code Data Format
 */
export interface QRCodeData {
  type: 'business-card';
  version: string; // "1.0"
  timestamp?: number; // For expiration check
  data: {
    name: string;
    company?: string;
    position?: string;
    phone?: string;
    email?: string;
    website?: string;
    address?: string;
    socialMedia?: {
      linkedin?: string;
      twitter?: string;
      instagram?: string;
    };
  };
}

/**
 * Share Link Format
 * Example: https://businesscard.app/card?data=encodedData
 */
export interface ShareLinkData {
  cardData: string; // Encoded card JSON
  expiresAt?: number; // Unix timestamp
}

/**
 * Exchange History - Enhanced tracking for My Card exchanges
 */
export interface ExchangeHistory {
  id: string;
  myCardId: string; // Which My Card was shared
  userId: string;

  // Recipient Information (if available)
  recipientName?: string;
  recipientEmail?: string;
  recipientSaved: boolean; // Did they save to their wallet?

  // Exchange Details
  method: 'qr_scan' | 'link_share' | 'link_kakaotalk' | 'link_sms' | 'link_email' | 'nfc' | 'bluetooth';
  platform?: 'kakaotalk' | 'sms' | 'email' | 'whatsapp' | 'direct';

  // Context
  location?: LocationData;
  tags: string[]; // Auto-generated + manual tags
  notes?: string;

  // Follow-up Integration
  reminderSet: boolean;
  reminderId?: string; // Reference to Reminder
  reminderDate?: Date;
  reminderCompleted: boolean;
  reminderNote?: string;

  // Interaction Tracking
  lastContactAt?: Date;
  interactionCount: number; // Number of follow-ups

  // Timestamps
  exchangedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Exchange statistics for analytics
 */
export interface ExchangeStats {
  // Overall stats
  totalExchanges: number;
  thisMonth: number;
  thisWeek: number;
  today: number;

  // By method
  qrScans: number;
  linkShares: number;
  nfcExchanges: number;

  // Engagement
  averageExchangesPerDay: number;
  peakExchangeDay: string; // Day of week
  topLocation?: string;

  // Follow-up
  reminderSetRate: number; // Percentage
  reminderCompletionRate: number; // Percentage
}
