# Data Management & Storage

**Domain**: Data Models, Storage, Sync, Export
**Last Updated**: 2026-01-13
**Status**: 🔴 Not Started

---

## 📋 Tasks

### TASK-002: Data Models Design
**Priority**: 높음
**Status**: 🔴 TODO
**Description**: Define TypeScript interfaces for all data entities

---

## 📊 Core Data Models

### BusinessCard
```typescript
// /src/types/card.ts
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
  socialMedia?: {
    linkedin?: string;
    twitter?: string;
    instagram?: string;
  };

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
  category?: 'client' | 'prospect' | 'partner' | 'vendor' | 'other';

  // Metadata
  source: 'scanned' | 'qr' | 'manual' | 'imported';
  createdAt: Date;
  updatedAt: Date;
  scannedAt?: Date;
  exchangedAt?: Date;
  lastContactedAt?: Date;

  // Reminders
  reminders?: Reminder[];
}
```

### User
```typescript
// /src/types/user.ts
export interface User {
  id: string;
  email: string;
  name: string;
  profileImageUrl?: string;

  // Settings
  settings: UserSettings;

  // Subscription
  plan: 'free' | 'pro' | 'business';
  subscriptionExpiry?: Date;

  // Stats
  stats: {
    totalCards: number;
    cardsScannedThisMonth: number;
    exchangesThisMonth: number;
    lastActiveAt: Date;
  };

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

  // Display
  defaultCardView: 'grid' | 'stack';
  defaultSortBy: 'date' | 'name' | 'company';
  theme: 'light' | 'dark' | 'auto';

  // Features
  autoTagging: boolean;
  autoReminders: boolean;
}
```

### Reminder
```typescript
// /src/types/reminder.ts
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
  notificationSent: boolean;

  // Recurrence (optional)
  isRecurring: boolean;
  recurrencePattern?: 'daily' | 'weekly' | 'monthly';

  createdAt: Date;
  updatedAt: Date;
}
```

### Exchange Event
```typescript
// /src/types/exchange.ts
export interface ExchangeEvent {
  id: string;
  userId: string;

  // Exchange Details
  type: 'sent' | 'received';
  method: 'qr' | 'link' | 'nfc' | 'manual';

  // Card Information
  cardId: string; // Reference to BusinessCard
  recipientName?: string; // If sent
  senderName?: string; // If received

  // Context
  location?: {
    latitude: number;
    longitude: number;
    placeName?: string; // "Tech Conference 2024"
  };
  eventName?: string; // "CES 2024"
  eventTags?: string[];

  // Metadata
  timestamp: Date;
  ipAddress?: string;
  deviceInfo?: string;
}
```

---

## 💾 Storage Strategy

### MVP Phase: Local Storage
**Library**: `@react-native-async-storage/async-storage`

```typescript
// /src/services/storageService.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BusinessCard } from '@/types';

const STORAGE_KEYS = {
  CARDS: '@business_cards',
  USER: '@user_profile',
  SETTINGS: '@user_settings',
  REMINDERS: '@reminders',
};

// Card Storage
export const saveCard = async (card: BusinessCard): Promise<void> => {
  try {
    const existingCards = await getAllCards();
    const updatedCards = [...existingCards, card];
    await AsyncStorage.setItem(STORAGE_KEYS.CARDS, JSON.stringify(updatedCards));
  } catch (error) {
    console.error('Failed to save card:', error);
    throw error;
  }
};

export const getAllCards = async (): Promise<BusinessCard[]> => {
  try {
    const cardsJson = await AsyncStorage.getItem(STORAGE_KEYS.CARDS);
    return cardsJson ? JSON.parse(cardsJson) : [];
  } catch (error) {
    console.error('Failed to load cards:', error);
    return [];
  }
};

export const updateCard = async (cardId: string, updates: Partial<BusinessCard>): Promise<void> => {
  const cards = await getAllCards();
  const updatedCards = cards.map(card =>
    card.id === cardId ? { ...card, ...updates, updatedAt: new Date() } : card
  );
  await AsyncStorage.setItem(STORAGE_KEYS.CARDS, JSON.stringify(updatedCards));
};

export const deleteCard = async (cardId: string): Promise<void> => {
  const cards = await getAllCards();
  const filteredCards = cards.filter(card => card.id !== cardId);
  await AsyncStorage.setItem(STORAGE_KEYS.CARDS, JSON.stringify(filteredCards));
};

export const searchCards = async (query: string): Promise<BusinessCard[]> => {
  const cards = await getAllCards();
  const lowerQuery = query.toLowerCase();

  return cards.filter(card =>
    card.name.toLowerCase().includes(lowerQuery) ||
    card.company?.toLowerCase().includes(lowerQuery) ||
    card.email?.toLowerCase().includes(lowerQuery) ||
    card.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
};
```

---

### Future: Firebase/Supabase

**Firebase Setup**:
```typescript
// /src/services/firebaseService.ts
import firestore from '@react-native-firebase/firestore';
import storage from '@react-native-firebase/storage';
import { BusinessCard } from '@/types';

const COLLECTIONS = {
  USERS: 'users',
  CARDS: 'cards',
  REMINDERS: 'reminders',
  EXCHANGES: 'exchanges',
};

// Firestore CRUD
export const saveCardToCloud = async (card: BusinessCard, userId: string) => {
  await firestore()
    .collection(COLLECTIONS.CARDS)
    .doc(card.id)
    .set({
      ...card,
      userId,
      createdAt: firestore.FieldValue.serverTimestamp(),
    });
};

export const getCardsFromCloud = async (userId: string): Promise<BusinessCard[]> => {
  const snapshot = await firestore()
    .collection(COLLECTIONS.CARDS)
    .where('userId', '==', userId)
    .orderBy('createdAt', 'desc')
    .get();

  return snapshot.docs.map(doc => doc.data() as BusinessCard);
};

// Upload card image to Firebase Storage
export const uploadCardImage = async (
  uri: string,
  cardId: string
): Promise<string> => {
  const filename = `cards/${cardId}/${Date.now()}.jpg`;
  const reference = storage().ref(filename);

  await reference.putFile(uri);
  const downloadUrl = await reference.getDownloadURL();

  return downloadUrl;
};
```

---

## 🔄 State Management (Zustand)

```typescript
// /src/store/cardStore.ts
import { create } from 'zustand';
import { BusinessCard } from '@/types';
import * as storageService from '@/services/storageService';

interface CardStore {
  // State
  cards: BusinessCard[];
  isLoading: boolean;
  error: string | null;

  // Actions
  loadCards: () => Promise<void>;
  addCard: (card: BusinessCard) => Promise<void>;
  updateCard: (cardId: string, updates: Partial<BusinessCard>) => Promise<void>;
  deleteCard: (cardId: string) => Promise<void>;
  searchCards: (query: string) => Promise<BusinessCard[]>;
  toggleFavorite: (cardId: string) => Promise<void>;
  addTag: (cardId: string, tag: string) => Promise<void>;
}

export const useCardStore = create<CardStore>((set, get) => ({
  cards: [],
  isLoading: false,
  error: null,

  loadCards: async () => {
    set({ isLoading: true, error: null });
    try {
      const cards = await storageService.getAllCards();
      set({ cards, isLoading: false });
    } catch (error) {
      set({ error: 'Failed to load cards', isLoading: false });
    }
  },

  addCard: async (card: BusinessCard) => {
    try {
      await storageService.saveCard(card);
      set({ cards: [...get().cards, card] });
    } catch (error) {
      set({ error: 'Failed to add card' });
    }
  },

  updateCard: async (cardId: string, updates: Partial<BusinessCard>) => {
    try {
      await storageService.updateCard(cardId, updates);
      set({
        cards: get().cards.map(card =>
          card.id === cardId ? { ...card, ...updates } : card
        ),
      });
    } catch (error) {
      set({ error: 'Failed to update card' });
    }
  },

  deleteCard: async (cardId: string) => {
    try {
      await storageService.deleteCard(cardId);
      set({ cards: get().cards.filter(card => card.id !== cardId) });
    } catch (error) {
      set({ error: 'Failed to delete card' });
    }
  },

  searchCards: async (query: string) => {
    return storageService.searchCards(query);
  },

  toggleFavorite: async (cardId: string) => {
    const card = get().cards.find(c => c.id === cardId);
    if (card) {
      await get().updateCard(cardId, { isFavorite: !card.isFavorite });
    }
  },

  addTag: async (cardId: string, tag: string) => {
    const card = get().cards.find(c => c.id === cardId);
    if (card && !card.tags.includes(tag)) {
      await get().updateCard(cardId, { tags: [...card.tags, tag] });
    }
  },
}));
```

---

## 📤 Export/Import

### Export to Contacts
```typescript
// /src/services/contactsService.ts
import * as Contacts from 'expo-contacts';
import { BusinessCard } from '@/types';

export const exportToContacts = async (card: BusinessCard) => {
  const { status } = await Contacts.requestPermissionsAsync();

  if (status === 'granted') {
    const contact = {
      [Contacts.Fields.FirstName]: card.name.split(' ')[0],
      [Contacts.Fields.LastName]: card.name.split(' ').slice(1).join(' '),
      [Contacts.Fields.Company]: card.company,
      [Contacts.Fields.JobTitle]: card.position,
      [Contacts.Fields.PhoneNumbers]: card.phone ? [{ number: card.phone }] : [],
      [Contacts.Fields.Emails]: card.email ? [{ email: card.email }] : [],
    };

    await Contacts.addContactAsync(contact);
  }
};
```

### Export to CSV/vCard
```typescript
export const exportToVCard = (card: BusinessCard): string => {
  return `BEGIN:VCARD
VERSION:3.0
FN:${card.name}
ORG:${card.company || ''}
TITLE:${card.position || ''}
TEL:${card.phone || ''}
EMAIL:${card.email || ''}
URL:${card.website || ''}
ADR:;;${card.address || ''};;;;
NOTE:${card.notes || ''}
END:VCARD`;
};
```

---

## ✅ Completion Criteria

- [ ] All TypeScript interfaces defined
- [ ] AsyncStorage CRUD operations work
- [ ] Zustand store manages state correctly
- [ ] Cards persist across app restarts
- [ ] Export to contacts works
- [ ] Search and filter functions work

---

## 🔗 Related Files

- Card UI: [01-core-dev.md](./01-core-dev.md)
- OCR: [02-camera-ocr.md](./02-camera-ocr.md)
- QR Exchange: [03-qr-exchange.md](./03-qr-exchange.md)

---

## 📝 Notes

### Data Migration Strategy
When moving from AsyncStorage to Firebase:
1. Export all local data
2. Upload to Firebase
3. Keep local cache for offline mode
4. Sync on app launch

### Performance Optimization
- Lazy load card images
- Paginate card list (50 cards per page)
- Cache frequently accessed cards
- Index tags for fast filtering
