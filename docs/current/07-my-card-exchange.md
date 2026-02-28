# My Card Exchange System

**Domain**: My Card Creation, Exchange Platform, CRM-Lite
**Last Updated**: 2026-01-13
**Status**: 🔴 Not Started
**Priority**: 긴급 (Urgent) - Core differentiator feature

---

## 🎯 Vision

**"Your business card, always in your pocket, ready to share instantly."**

My Card is the digital equivalent of the business card sitting at the front of your wallet - always accessible, beautifully presented, and ready to exchange in seconds.

---

## 📋 Active Tasks

### TASK-006: MyCard Data Model
**Priority**: 긴급 (Urgent)
**Status**: 🔴 TODO

**Data Structure**:
```typescript
interface MyCard {
  id: string;
  userId: string;
  isDefault: boolean; // Primary card for quick sharing

  // Design
  frontImage?: string; // Scanned card image URL
  template?: 'minimalist' | 'professional' | 'creative' | 'custom';
  backgroundColor?: string;
  textColor?: string;

  // Contact Info
  name: string; // Required
  company: string; // Required
  position: string;
  phone?: string;
  email?: string;
  website?: string;
  linkedIn?: string;
  address?: string;

  // Additional
  bio?: string;
  socialLinks?: SocialLink[];

  // Badge & Context
  badge: 'Work' | 'Side Project' | 'Personal' | 'Custom';
  customBadgeText?: string;

  // Analytics
  timesShared: number;
  lastSharedAt?: Date;
  qrScans: number;
  linkShares: number;

  // Metadata
  createdAt: Date;
  updatedAt: Date;
}

interface SocialLink {
  platform: 'linkedin' | 'twitter' | 'instagram' | 'github' | 'custom';
  url: string;
  label?: string;
}
```

**Files to Create**:
- `/src/types/myCard.ts`
- Update `/src/types/index.ts` to export MyCard

---

### TASK-007: MyCard UI Component
**Priority**: 높음 (High)
**Status**: 🔴 TODO

**Requirements**:
1. **Pinned Position**: Always at top of wallet, cannot scroll past
2. **Badge Display**: "My Card" badge with customizable text
3. **Visual Distinction**: Subtle glow/highlight effect
4. **Flip Animation**: Same 3D flip as other cards
5. **Quick Actions**: Floating buttons (Share, Edit, Preview, Stats)

**Component Structure**:
```typescript
<MyCardSection>
  <MyCardBadge>My Card - Work</MyCardBadge>

  {myCards.length > 1 && (
    <CardCarousel>
      {myCards.map(card => (
        <CardFlip key={card.id} {...card}>
          <Front>
            {card.frontImage ? (
              <Image source={card.frontImage} />
            ) : (
              <TemplateCard template={card.template} />
            )}
          </Front>
          <Back>
            <ContactDetails {...card} />
          </Back>
        </CardFlip>
      ))}
    </CardCarousel>
  )}

  <QuickActions>
    <ActionButton icon="share" onPress={handleShare} />
    <ActionButton icon="edit" onPress={handleEdit} />
    <ActionButton icon="eye" onPress={handlePreview} />
    <ActionButton icon="stats" onPress={handleStats} />
  </QuickActions>
</MyCardSection>
```

**Styling**:
- Border: 2px solid with gradient (blue to violet)
- Shadow: More prominent than regular cards (elevation 8)
- Background: Slight shine effect on white background
- Badge: Floating chip at top-right corner

**Files to Create**:
- `/src/components/wallet/MyCardSection.tsx`
- `/src/components/wallet/MyCardBadge.tsx`
- `/src/components/wallet/QuickActions.tsx`

---

### TASK-008: My Card Creation Flow
**Priority**: 높음 (High)
**Status**: 🔴 TODO

**Method A: Scan Physical Card**
```
Flow:
1. User taps "Create My Card" button
2. Modal opens with two options
3. User selects "Scan My Business Card"
4. Camera screen opens (reuse existing ScanScreen)
5. User captures card photo
6. OCR extracts text (reuse existing OCR service)
7. Edit form pre-filled with extracted data
8. User confirms/edits fields
9. Choose badge type (Work, Side Project, Personal)
10. Tap "Save as My Card"
11. Animation: Card flies to top of wallet
12. Success message: "Your card is ready to share!"
```

**Method B: Manual Input**
```
Flow:
1. User taps "Create My Card"
2. Selects "Create from Scratch"
3. Form with fields:
   - Name * (required)
   - Company * (required)
   - Position
   - Phone
   - Email
   - Website
   - LinkedIn
   - Address
   - Bio (optional, 200 chars)
4. Choose design template:
   - Minimalist (white, clean)
   - Professional (blue/grey)
   - Creative (gradient)
   - Custom (upload image)
5. Choose badge type
6. Preview card (flip animation)
7. Tap "Save"
```

**Design Templates**:
- **Minimalist**: White background, black text, clean lines
- **Professional**: Corporate blue (#2563eb), white text, subtle pattern
- **Creative**: Gradient background (blue to violet), white text
- **Custom**: User uploads their own card design image

**Files to Create**:
- `/src/screens/CreateMyCardScreen.tsx`
- `/src/components/myCard/CreateMethodModal.tsx`
- `/src/components/myCard/MyCardForm.tsx`
- `/src/components/myCard/TemplateSelector.tsx`

---

### TASK-009: QR Code Generation & Sharing
**Priority**: 높음 (High)
**Status**: 🔴 TODO

**Share Modal Design**:
```typescript
<ShareModal visible={showShare} onClose={handleClose}>
  <TabView>
    <Tab label="QR Code">
      <QRCodeDisplay>
        <QRCode
          value={generateQRData(myCard)}
          size={280}
          logo={appIcon}
        />
        <Instruction>
          "Point camera here to save my card"
        </Instruction>
        <Button onPress={shareQRAsImage}>
          Share QR as Image
        </Button>
      </QRCodeDisplay>
    </Tab>

    <Tab label="Share Link">
      <LinkShare>
        <PrivacySelector
          selected={privacyLevel}
          onChange={setPrivacyLevel}
        />
        <SharePlatforms>
          <PlatformButton platform="kakaotalk" />
          <PlatformButton platform="sms" />
          <PlatformButton platform="email" />
          <PlatformButton platform="copy" />
        </SharePlatforms>
      </LinkShare>
    </Tab>
  </TabView>
</ShareModal>
```

**QR Data Format**:
```typescript
interface QRCodeData {
  type: 'business-card-mycard';
  version: '2.0';
  cardId: string;
  data: {
    name: string;
    company: string;
    position?: string;
    phone?: string;
    email?: string;
    website?: string;
    linkedIn?: string;
  };
  privacy: {
    level: 'full' | 'professional' | 'minimal';
    hiddenFields: string[];
  };
  timestamp: number; // For optional expiration
}
```

**Privacy Levels**:
- **Full Disclosure**: All fields shared
- **Professional**: Name, company, position, email, LinkedIn only
- **Minimal**: Name, company, LinkedIn only
- **Custom**: User selects individual fields

**Files to Create**:
- `/src/components/exchange/ShareModal.tsx`
- `/src/components/exchange/QRCodeDisplay.tsx`
- `/src/components/exchange/PrivacySelector.tsx`
- `/src/components/exchange/SharePlatforms.tsx`
- `/src/services/qrService.ts`

---

### TASK-010: Exchange History Tracking
**Priority**: 중간 (Medium)
**Status**: 🔴 TODO

**Exchange History Data Model**:
```typescript
interface ExchangeHistory {
  id: string;
  myCardId: string; // Which My Card was shared

  // Recipient (if available)
  recipientName?: string;
  recipientEmail?: string;
  recipientSaved: boolean; // Did they save to their wallet?

  // Exchange Details
  method: 'qr_scan' | 'link_share' | 'link_kakaotalk' | 'link_sms' | 'link_email';
  platform?: string;

  // Context
  location?: {
    latitude: number;
    longitude: number;
    placeName?: string;
  };
  tags: string[]; // Auto: #exchanged, #today, #[event]
  notes?: string;

  // Follow-up
  reminderSet: boolean;
  reminderDate?: Date;
  reminderCompleted: boolean;
  reminderNote?: string;

  // Interaction
  lastContactAt?: Date;
  interactionCount: number;

  // Timestamps
  exchangedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}
```

**Exchange History Screen Layout**:
```
┌─────────────────────────────────────┐
│ Exchange History            🔍 📊    │
├─────────────────────────────────────┤
│ Filters: [All] [This Week] [Month] │
│                                     │
│ 📅 Today (3 exchanges)              │
│  ┌─────────────────────────────┐   │
│  │ 👤 John Doe                 │   │
│  │ 📱 QR Scan • 2:30 PM        │   │
│  │ 🏷️ #conference #today       │   │
│  │ [⏰ Set Reminder] [📝 Note] │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ 👤 Jane Smith               │   │
│  │ 💬 KakaoTalk • 11:15 AM     │   │
│  │ 🏷️ #client #potential       │   │
│  │ ⏰ Reminder: In 3 days      │   │
│  └─────────────────────────────┘   │
│                                     │
│ 📅 Yesterday (2)                    │
│ 📅 This Week (8)                    │
└─────────────────────────────────────┘
```

**Auto-Tagging Rules**:
- Always add: `#exchanged`
- Date-based: `#today`, `#yesterday`, `#this-week`
- Location-based: `#[venue-name]` (if permission granted)
- Method-based: `#qr-scan`, `#online-share`

**Files to Create**:
- `/src/types/exchangeHistory.ts`
- `/src/screens/ExchangeHistoryScreen.tsx`
- `/src/components/exchange/ExchangeHistoryList.tsx`
- `/src/components/exchange/ExchangeHistoryItem.tsx`
- `/src/services/exchangeService.ts`

---

## 🎨 UI/UX Specifications

### My Card Badge Styles

**Position**: Top-right corner of card, floating
**Size**:
- Text: 10px, bold, uppercase
- Padding: 4px 8px
- Border radius: 12px (pill shape)

**Colors by Badge Type**:
```typescript
const badgeStyles = {
  'Work': {
    background: colors.primary[600],
    text: '#ffffff',
  },
  'Side Project': {
    background: colors.secondary[600],
    text: '#ffffff',
  },
  'Personal': {
    background: colors.success.main,
    text: '#ffffff',
  },
  'Custom': {
    background: colors.slate[700],
    text: '#ffffff',
  },
};
```

### Card Templates

**Minimalist Template**:
```
Background: #ffffff
Text: #0f172a (slate-900)
Layout: Left-aligned text, simple lines
Accent: Thin blue line at bottom
```

**Professional Template**:
```
Background: Linear gradient (blue-600 to blue-800)
Text: #ffffff
Layout: Centered text, company logo placeholder
Accent: Subtle grid pattern overlay
```

**Creative Template**:
```
Background: Linear gradient (violet-600 to pink-600)
Text: #ffffff
Layout: Asymmetric design, bold typography
Accent: Abstract shapes in background
```

### Share Modal Animation

**Entry Animation**:
1. Modal slides up from bottom
2. QR code scales from 0 to full size with spring animation
3. Instructions fade in

**Exit Animation**:
1. QR code scales down to 0
2. Modal slides down to bottom

**Duration**: 400ms
**Easing**: Spring (damping: 15, stiffness: 120)

---

## 🔧 Technical Implementation

### QR Code Generation Service

```typescript
// /src/services/qrService.ts
import { MyCard, QRCodeData } from '@/types';

export const generateQRData = (
  card: MyCard,
  privacyLevel: 'full' | 'professional' | 'minimal' = 'professional'
): string => {
  const hiddenFields = getHiddenFields(privacyLevel);

  const qrData: QRCodeData = {
    type: 'business-card-mycard',
    version: '2.0',
    cardId: card.id,
    data: filterFields(card, hiddenFields),
    privacy: {
      level: privacyLevel,
      hiddenFields,
    },
    timestamp: Date.now(),
  };

  return JSON.stringify(qrData);
};

const getHiddenFields = (level: string): string[] => {
  switch (level) {
    case 'minimal':
      return ['phone', 'email', 'address', 'website'];
    case 'professional':
      return ['address', 'phone'];
    case 'full':
    default:
      return [];
  }
};

const filterFields = (card: MyCard, hiddenFields: string[]) => {
  const filtered = { ...card };
  hiddenFields.forEach(field => {
    delete filtered[field];
  });
  return filtered;
};
```

### Exchange Tracking Service

```typescript
// /src/services/exchangeService.ts
import { ExchangeHistory, MyCard } from '@/types';
import { generateId } from '@/utils/helpers';
import * as storageService from './storageService';

export const logExchange = async (
  myCard: MyCard,
  method: ExchangeHistory['method'],
  recipientInfo?: { name?: string; email?: string }
): Promise<ExchangeHistory> => {
  const exchange: ExchangeHistory = {
    id: generateId(),
    myCardId: myCard.id,
    recipientName: recipientInfo?.name,
    recipientEmail: recipientInfo?.email,
    recipientSaved: false, // Will be updated if confirmed
    method,
    tags: generateAutoTags(method),
    reminderSet: false,
    interactionCount: 0,
    exchangedAt: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  await storageService.saveExchange(exchange);

  // Update My Card stats
  await updateMyCardStats(myCard.id, method);

  return exchange;
};

const generateAutoTags = (method: string): string[] => {
  const tags = ['exchanged', 'today'];

  if (method === 'qr_scan') {
    tags.push('in-person');
  } else {
    tags.push('online');
  }

  return tags;
};

const updateMyCardStats = async (cardId: string, method: string) => {
  // Increment timesShared, qrScans or linkShares
  // Update lastSharedAt
};
```

---

## ✅ Completion Criteria

### My Card System
- [ ] MyCard data model implemented
- [ ] Can create My Card via scan or manual input
- [ ] My Card displays at top of wallet with badge
- [ ] Can swipe between multiple My Cards
- [ ] Can set default My Card
- [ ] Quick actions (Share, Edit, Preview, Stats) work

### Exchange System
- [ ] QR code generates correctly from My Card
- [ ] QR code displays fullscreen with instructions
- [ ] Privacy levels work (full, professional, minimal)
- [ ] Can share via KakaoTalk, SMS, Email, Copy
- [ ] Exchange is logged when QR scanned or link shared
- [ ] Auto-tags applied correctly

### History & Analytics
- [ ] Exchange history screen displays all exchanges
- [ ] Can filter by date range
- [ ] Can set reminder from exchange item
- [ ] Can add notes to exchange
- [ ] Statistics show total shares, scans, link shares
- [ ] Can view exchange details (who, when, how)

---

## 🔗 Integration Points

### With Existing Features

| Existing Feature | Integration |
|------------------|-------------|
| Card Wallet UI | My Card pinned to top |
| 3D Flip Animation | Applied to My Card |
| OCR System | Used for "Scan My Card" creation |
| Camera Component | Reused for card scanning |
| Tag System | Auto-tags for exchanges |
| Reminder System | Link to follow-up reminders |
| Search | Include My Cards and exchange history |

### New Services Needed

- [x] QR generation service
- [x] Exchange tracking service
- [ ] Link generation service (backend)
- [ ] Privacy filtering service
- [ ] Analytics aggregation service

---

## 📝 User Stories

### Story 1: Create First My Card
```
As a new user
I want to create my digital business card
So that I can share it with others instantly

Acceptance Criteria:
- I can scan my physical card or enter details manually
- Card is saved as "My Card" and appears at top of wallet
- I can choose a badge type (Work, Personal, Side Project)
- Card has same flip animation as other cards
```

### Story 2: Share at Networking Event
```
As a professional at a conference
I want to share my card via QR code
So that others can save my contact info in seconds

Acceptance Criteria:
- QR code displays fullscreen when I tap "Share"
- Other person can scan with any QR scanner
- Exchange is logged with #conference tag
- I can see how many times I've shared today
```

### Story 3: Review Exchange History
```
As a busy networker
I want to see who I exchanged cards with
So that I can follow up with important contacts

Acceptance Criteria:
- Exchange history shows all shares chronologically
- I can filter by date or method
- I can set reminders directly from history
- I can add notes about each exchange
```

---

## 🚀 Development Phases

### Phase 1: My Card Foundation (Week 1-2)
- [x] Data models
- [ ] My Card UI component
- [ ] Creation flow (scan + manual)
- [ ] Multiple cards support
- [ ] Badge system

### Phase 2: Exchange Core (Week 3-4)
- [ ] QR code generation
- [ ] Share modal with tabs
- [ ] Privacy controls
- [ ] Link sharing (native)

### Phase 3: History & CRM-Lite (Week 5)
- [ ] Exchange tracking
- [ ] History screen
- [ ] Auto-tagging
- [ ] Reminder integration

### Phase 4: Analytics & Polish (Week 6)
- [ ] Statistics dashboard
- [ ] View tracking
- [ ] Export exchange data
- [ ] UI polish & animations

---

## 📊 Success Metrics

### Adoption
- **My Card Creation Rate**: Target 80% of users create My Card within first session
- **Multi-Card Usage**: Target 30% of users create 2+ My Cards

### Engagement
- **Exchange Frequency**: Target avg 5 exchanges per user per month
- **QR vs Link Split**: Track preferred sharing method
- **Privacy Level Usage**: Track which privacy level most used

### Retention
- **Repeat Sharers**: Target 60% of users share 2+ times
- **Follow-Up Rate**: Target 40% of exchanges lead to reminders set

---

## 📚 References

- Main Hub: [index.md](../index.md)
- QR Exchange: [03-qr-exchange.md](./03-qr-exchange.md)
- Data Models: [04-data-management.md](./04-data-management.md)
- Reminders: [05-reminders.md](./05-reminders.md)

---

**Note**: This is the core differentiator feature. Prioritize My Card creation and QR exchange before other features.
