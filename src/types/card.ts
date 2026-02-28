/**
 * Core Business Card Data Model
 */

export interface BusinessCard {
  // Identity
  id: string; // UUID
  userId: string; // Owner of this card in wallet
  isMyCard: boolean; // True if this is user's own card

  // Basic Information
  name: string; // Required
  company?: string;
  position?: string;

  // Contact Details
  phone?: string;
  email?: string;
  website?: string;
  address?: string;

  // Additional Info
  socialMedia?: SocialMedia;

  // Card Design
  frontImageUrl?: string; // S3/Firebase Storage URL
  backImageUrl?: string;
  backgroundColor?: string; // Hex color
  textColor?: string;
  templateId?: string; // Reference to design template

  // Organization
  tags: string[]; // ['client', 'event-2024', 'hot-lead']
  isFavorite: boolean;
  notes?: string;
  category?: CardCategory;

  // Metadata
  source: CardSource;
  createdAt: Date;
  updatedAt: Date;
  scannedAt?: Date;
  exchangedAt?: Date;
  lastContactedAt?: Date;

  // Reminders
  reminders?: string[]; // Array of Reminder IDs
}

export interface SocialMedia {
  linkedin?: string;
  twitter?: string;
  instagram?: string;
  facebook?: string;
  github?: string;
}

export type CardCategory = 'client' | 'prospect' | 'partner' | 'vendor' | 'other';

export type CardSource = 'scanned' | 'qr' | 'manual' | 'imported' | 'link';

/**
 * Simplified card data for QR code sharing
 */
export interface CardShareData {
  name: string;
  company?: string;
  position?: string;
  phone?: string;
  email?: string;
  website?: string;
  address?: string;
  socialMedia?: SocialMedia;
}

/**
 * Card view modes
 */
export type CardViewMode = 'grid' | 'stack' | 'list';

/**
 * Card sort options
 */
export type CardSortBy = 'date' | 'name' | 'company' | 'lastContacted';

/**
 * Card filter options
 */
export interface CardFilters {
  category?: CardCategory;
  tags?: string[];
  isFavorite?: boolean;
  searchQuery?: string;
}
