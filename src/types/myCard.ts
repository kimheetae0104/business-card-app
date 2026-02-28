/**
 * My Card Types - User's own digital business card
 */

export interface MyCard {
  // Identity
  id: string;
  userId: string;
  isDefault: boolean; // Primary card for quick sharing

  // Design
  frontImage?: string; // Scanned card image URL or custom upload
  backImage?: string;
  template?: CardTemplate;
  backgroundColor?: string; // Hex color
  textColor?: string; // Hex color
  notes?: string; // Memo for the card

  // Contact Information
  name: string; // Required
  company: string; // Required
  position: string;
  phone?: string;
  email?: string;
  website?: string;
  linkedIn?: string;
  address?: string;

  // Additional Information
  bio?: string; // Short bio (200 chars max)
  socialLinks?: SocialLink[];

  // Badge & Context
  badge: BadgeType;
  customBadgeText?: string; // If badge is 'Custom'

  // Analytics
  timesShared: number;
  lastSharedAt?: Date;
  qrScans: number; // Times shared via QR
  linkShares: number; // Times shared via link

  // Metadata
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Social media link
 */
export interface SocialLink {
  platform: SocialPlatform;
  url: string;
  label?: string; // Display name
}

/**
 * Supported social media platforms
 */
export type SocialPlatform =
  | 'linkedin'
  | 'twitter'
  | 'instagram'
  | 'github'
  | 'facebook'
  | 'medium'
  | 'behance'
  | 'dribbble'
  | 'custom';

/**
 * Card design templates
 */
export type CardTemplate = 'minimalist' | 'professional' | 'creative' | 'custom';

/**
 * Badge types for My Card
 */
export type BadgeType = 'Work' | 'Side Project' | 'Personal' | 'Custom';

/**
 * Privacy levels for sharing
 */
export type PrivacyLevel = 'full' | 'professional' | 'minimal' | 'custom';

/**
 * Privacy settings for card sharing
 */
export interface PrivacySettings {
  level: PrivacyLevel;
  hiddenFields: string[]; // Fields to hide when sharing
}

/**
 * Default privacy presets
 */
export const PRIVACY_PRESETS: Record<PrivacyLevel, string[]> = {
  full: [], // Share everything
  professional: ['address', 'phone'], // Hide address and phone
  minimal: ['phone', 'email', 'address', 'website'], // Only name, company, LinkedIn
  custom: [], // User-defined
};

/**
 * QR Code data format for My Card sharing
 */
export interface MyCardQRData {
  type: 'business-card-mycard';
  version: '2.0';
  cardId: string;
  data: Partial<MyCard>; // Filtered based on privacy settings
  privacy: PrivacySettings;
  timestamp: number; // For optional expiration
}

/**
 * Share link data
 */
export interface ShareLink {
  id: string;
  myCardId: string;
  shortCode: string; // e.g., 'abc123' for /c/abc123

  // Privacy
  privacySettings: PrivacySettings;

  // Security
  expiresAt?: Date;
  revoked: boolean;
  revokedAt?: Date;

  // Analytics
  views: number;
  saves: number;
  viewLog: ViewLog[];

  // Metadata
  createdAt: Date;
  updatedAt: Date;
}

/**
 * View log entry for link analytics
 */
export interface ViewLog {
  timestamp: Date;
  userAgent?: string;
  location?: string;
  ipAddress?: string;
}

/**
 * Card creation method
 */
export type CardCreationMethod = 'scan' | 'manual' | 'import';

/**
 * Template configuration for card designs
 */
export interface TemplateConfig {
  id: CardTemplate;
  name: string;
  description: string;
  backgroundColor: string;
  textColor: string;
  accentColor?: string;
  pattern?: 'none' | 'grid' | 'gradient' | 'shapes';
  layout: 'left-aligned' | 'centered' | 'asymmetric';
  preview?: string; // Image URL for template preview
}

/**
 * Predefined card templates
 */
export const CARD_TEMPLATES: TemplateConfig[] = [
  {
    id: 'minimalist',
    name: 'Minimalist',
    description: 'Clean white background with simple typography',
    backgroundColor: '#ffffff',
    textColor: '#0f172a',
    pattern: 'none',
    layout: 'left-aligned',
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'Corporate blue with subtle grid pattern',
    backgroundColor: '#2563eb',
    textColor: '#ffffff',
    accentColor: '#1e40af',
    pattern: 'grid',
    layout: 'centered',
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Bold gradient with asymmetric design',
    backgroundColor: '#7c3aed',
    textColor: '#ffffff',
    accentColor: '#ec4899',
    pattern: 'gradient',
    layout: 'asymmetric',
  },
  {
    id: 'custom',
    name: 'Custom',
    description: 'Upload your own design or image',
    backgroundColor: '#ffffff',
    textColor: '#0f172a',
    pattern: 'none',
    layout: 'left-aligned',
  },
];

/**
 * Badge color mapping
 */
export const BADGE_COLORS: Record<BadgeType, { background: string; text: string }> = {
  Work: {
    background: '#2563eb', // primary-600
    text: '#ffffff',
  },
  'Side Project': {
    background: '#7c3aed', // secondary-600
    text: '#ffffff',
  },
  Personal: {
    background: '#22c55e', // success-main
    text: '#ffffff',
  },
  Custom: {
    background: '#334155', // slate-700
    text: '#ffffff',
  },
};
