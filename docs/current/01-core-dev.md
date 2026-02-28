# Core Development - UI & Card Components

**Domain**: Core UI, Card Wallet, Animations
**Last Updated**: 2026-01-13
**Status**: 🔴 Not Started

---

## 📋 Active Tasks

### TASK-001: Expo + TypeScript Setup
**Priority**: 긴급
**Status**: 🔴 TODO
**Description**: Initialize Expo project with TypeScript configuration

**Steps**:
1. Run `npx create-expo-app@latest business-card-app --template`
2. Choose "blank (TypeScript)" template
3. Configure `tsconfig.json` for strict mode
4. Install core dependencies
5. Set up ESLint + Prettier
6. Configure app.json (name, slug, version)

**Dependencies to Install**:
```bash
npm install @react-navigation/native @react-navigation/bottom-tabs @react-navigation/stack
npm install react-native-screens react-native-safe-area-context
npm install react-native-reanimated react-native-gesture-handler
npm install zustand
```

---

### TASK-003: Navigation Structure
**Priority**: 높음
**Status**: 🔴 TODO
**Description**: Implement Tab + Stack navigation architecture

**Navigation Hierarchy**:
```
App
└── BottomTabNavigator
    ├── WalletStack
    │   ├── WalletScreen (list of cards)
    │   └── CardDetailScreen (single card view)
    ├── ScanStack
    │   ├── ScanScreen (camera view)
    │   └── OCRResultScreen (edit scanned data)
    ├── ExchangeStack
    │   ├── ExchangeScreen (tabs: Scan QR, Show QR, Share)
    │   └── QRScannerScreen
    └── ProfileStack
        ├── MyCardScreen (my digital cards)
        └── SettingsScreen
```

**Files to Create**:
- `/src/navigation/AppNavigator.tsx`
- `/src/navigation/TabNavigator.tsx`
- `/src/navigation/types.ts` (navigation param types)

---

### TASK-004: Card Flip Component
**Priority**: 높음
**Status**: 🔴 TODO
**Description**: Build 3D flip animation component using Reanimated

**Requirements**:
- Tap to flip between front/back
- Smooth 3D rotation animation (Y-axis)
- Front: Card image or design template
- Back: Contact details + notes
- Configurable flip duration (default 600ms)

**Component Props**:
```typescript
interface CardFlipProps {
  cardId: string;
  frontContent: ReactNode;
  backContent: ReactNode;
  isFlipped: boolean;
  onFlip: () => void;
  style?: ViewStyle;
}
```

**Animation Approach**:
- Use `useSharedValue` for rotation angle
- Use `useAnimatedStyle` for transform
- Interpolate rotation: 0° → 180°
- Handle backface visibility

**Files to Create**:
- `/src/components/wallet/CardFlip.tsx`
- `/src/hooks/useCardFlip.ts`

---

### TASK-005: CardWallet Screen
**Priority**: 중간
**Status**: 🔴 TODO
**Description**: Main screen with card list and swipe functionality

**Features**:
- Toggle view: Grid (2 cols) vs Stack (swipe)
- Sort by: Date, Name, Company
- Filter by tags
- Search bar
- Pull-to-refresh
- Empty state (no cards yet)

**Component Structure**:
```typescript
<WalletScreen>
  <Header>
    <SearchBar />
    <ViewToggle /> (grid/stack icon)
    <SortButton />
  </Header>

  <CardList mode="grid" | "stack">
    {cards.map(card => (
      <CardFlip key={card.id} {...card} />
    ))}
  </CardList>
</WalletScreen>
```

**Files to Create**:
- `/src/screens/WalletScreen.tsx`
- `/src/components/wallet/CardList.tsx`
- `/src/components/wallet/CardGrid.tsx`
- `/src/components/wallet/CardStack.tsx`

---

## 🎨 Design Specifications

### Card Dimensions
- Width: 85.6mm (equivalent to standard business card)
- Aspect Ratio: 1.75:1 (width:height)
- Border Radius: 12px
- Shadow: elevation 5 (Android), shadow (iOS)

### Colors (Design Tokens)
```typescript
const colors = {
  primary: '#2563eb', // blue-600
  secondary: '#7c3aed', // violet-600
  background: '#f8fafc', // slate-50
  card: '#ffffff',
  cardShadow: 'rgba(0, 0, 0, 0.1)',
  text: {
    primary: '#0f172a', // slate-900
    secondary: '#64748b', // slate-500
  },
  border: '#e2e8f0', // slate-200
};
```

### Typography
- Title: 18px, bold (card name)
- Subtitle: 14px, medium (company)
- Body: 12px, regular (contact info)
- Caption: 10px, regular (tags)

---

## 🔧 Technical Details

### Card Data Model
```typescript
interface BusinessCard {
  id: string;
  userId: string;

  // Basic Info
  name: string;
  company?: string;
  position?: string;

  // Contact
  phone?: string;
  email?: string;
  website?: string;
  address?: string;

  // Card Design
  frontImageUrl?: string; // scanned card image
  backgroundColor?: string; // custom design
  templateId?: string;

  // Metadata
  tags: string[]; // ['client', 'event-2024']
  isFavorite: boolean;
  notes?: string;

  // Timestamps
  createdAt: Date;
  updatedAt: Date;
  scannedAt?: Date;
  lastContactedAt?: Date;
}
```

### Animation Configuration
```typescript
const ANIMATION_CONFIG = {
  flipDuration: 600,
  swipeDuration: 300,
  spring: {
    damping: 15,
    stiffness: 120,
  },
};
```

---

## ✅ Completion Criteria

- [ ] Expo project runs on iOS/Android
- [ ] Navigation works between all screens
- [ ] Card flip animation is smooth (60fps)
- [ ] Cards display correctly in grid and stack views
- [ ] TypeScript has no errors (strict mode)
- [ ] All screens have proper TypeScript types

---

## 🔗 Related Files

- Data Models: [04-data-management.md](./04-data-management.md)
- Card Scanning: [02-camera-ocr.md](./02-camera-ocr.md)

---

## 📝 Notes

- Use FlatList for card list (not ScrollView) for performance
- Implement image caching for card images
- Test flip animation on both iOS and Android
- Consider accessibility (VoiceOver, TalkBack)
