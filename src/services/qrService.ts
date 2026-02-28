/**
 * QR Service
 * Handles QR code generation and data formatting for My Card sharing
 */

import { MyCard, MyCardQRData, PrivacyLevel, PRIVACY_PRESETS } from '@/types';

/**
 * Generate QR code data string from My Card
 */
export const generateQRData = (
  card: MyCard,
  privacyLevel: PrivacyLevel = 'professional'
): string => {
  const filteredData = applyPrivacyFilter(card, privacyLevel);

  const qrData: MyCardQRData = {
    type: 'business-card-mycard',
    version: '2.0',
    cardId: card.id,
    data: filteredData,
    privacy: {
      level: privacyLevel,
      hiddenFields: PRIVACY_PRESETS[privacyLevel],
    },
    timestamp: Date.now(),
  };

  return JSON.stringify(qrData);
};

/**
 * Apply privacy filter to card data
 */
export const applyPrivacyFilter = (
  card: MyCard,
  privacyLevel: PrivacyLevel
): Partial<MyCard> => {
  const hiddenFields = PRIVACY_PRESETS[privacyLevel];

  const filtered: any = {
    name: card.name,
    company: card.company,
    position: card.position,
  };

  // Add fields that are not hidden
  if (!hiddenFields.includes('phone') && card.phone) {
    filtered.phone = card.phone;
  }
  if (!hiddenFields.includes('email') && card.email) {
    filtered.email = card.email;
  }
  if (!hiddenFields.includes('website') && card.website) {
    filtered.website = card.website;
  }
  if (!hiddenFields.includes('address') && card.address) {
    filtered.address = card.address;
  }
  if (card.linkedIn) {
    filtered.linkedIn = card.linkedIn;
  }
  if (card.bio) {
    filtered.bio = card.bio;
  }
  if (card.socialLinks && card.socialLinks.length > 0) {
    filtered.socialLinks = card.socialLinks;
  }

  return filtered;
};

/**
 * Parse QR code data
 */
export const parseQRData = (qrString: string): MyCardQRData | null => {
  try {
    const data = JSON.parse(qrString);

    // Validate QR data format
    if (
      data.type !== 'business-card-mycard' ||
      !data.version ||
      !data.data
    ) {
      return null;
    }

    return data as MyCardQRData;
  } catch (error) {
    console.error('Failed to parse QR data:', error);
    return null;
  }
};

/**
 * Check if QR code has expired
 */
export const isQRExpired = (
  qrData: MyCardQRData,
  expirationHours: number = 24
): boolean => {
  if (!qrData.timestamp) {
    return false; // No expiration if no timestamp
  }

  const now = Date.now();
  const ageMs = now - qrData.timestamp;
  const maxAgeMs = expirationHours * 60 * 60 * 1000;

  return ageMs > maxAgeMs;
};

/**
 * Get privacy level description
 */
export const getPrivacyDescription = (level: PrivacyLevel): string => {
  switch (level) {
    case 'full':
      return 'All contact information will be shared';
    case 'professional':
      return 'Name, company, position, email, and LinkedIn';
    case 'minimal':
      return 'Name, company, and LinkedIn only';
    case 'custom':
      return 'Custom selection of fields';
    default:
      return '';
  }
};

/**
 * Get hidden fields for privacy level
 */
export const getHiddenFields = (level: PrivacyLevel): string[] => {
  return PRIVACY_PRESETS[level];
};

/**
 * Validate card data for QR generation
 */
export const validateCardForQR = (card: MyCard): {
  valid: boolean;
  errors: string[];
} => {
  const errors: string[] = [];

  if (!card.name || card.name.trim() === '') {
    errors.push('Name is required');
  }

  if (!card.company || card.company.trim() === '') {
    errors.push('Company is required');
  }

  // Check if at least one contact method is available
  const hasContactMethod = !!(
    card.email ||
    card.phone ||
    card.website ||
    card.linkedIn
  );

  if (!hasContactMethod) {
    errors.push('At least one contact method (email, phone, website, or LinkedIn) is required');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};
