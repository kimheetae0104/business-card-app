# Project Structure

```
business-card-app/
├── 📄 App.tsx                          # Main entry point
├── 📄 README.md                        # Project overview
├── 📄 SETUP.md                         # Setup instructions
├── 📄 QUICKSTART.md                    # Quick start guide
├── 📄 PROJECT_STRUCTURE.md             # This file
│
├── 📋 Configuration Files
│   ├── app.json                        # Expo configuration
│   ├── package.json                    # Dependencies
│   ├── tsconfig.json                   # TypeScript config
│   ├── babel.config.js                 # Babel config
│   ├── .eslintrc.js                    # ESLint config
│   ├── .gitignore                      # Git ignore rules
│   └── .env.example                    # Environment variables template
│
├── 📚 docs/                            # Documentation (Hub-and-Spoke)
│   ├── index.md                        # 🎯 MASTER HUB (start here!)
│   ├── completed-archive.md            # Completed tasks
│   └── current/                        # Active domain docs
│       ├── 01-core-dev.md              # UI & components
│       ├── 02-camera-ocr.md            # Card scanning
│       ├── 03-qr-exchange.md           # QR code sharing
│       ├── 04-data-management.md       # Storage & data
│       ├── 05-reminders.md             # Notifications
│       └── 06-future-features.md       # Future roadmap
│
├── 📱 src/                             # Source code
│   │
│   ├── 🎨 constants/                   # Design system
│   │   ├── colors.ts                   # Color palette
│   │   ├── sizes.ts                    # Spacing, typography
│   │   └── index.ts                    # Central export
│   │
│   ├── 🧭 navigation/                  # Navigation structure
│   │   ├── AppNavigator.tsx            # Root navigator
│   │   ├── TabNavigator.tsx            # Bottom tabs
│   │   ├── types.ts                    # Navigation types
│   │   └── stacks/                     # Stack navigators
│   │       ├── WalletStack.tsx
│   │       ├── ScanStack.tsx
│   │       ├── ExchangeStack.tsx
│   │       └── ProfileStack.tsx
│   │
│   ├── 📱 screens/                     # Screen components
│   │   ├── WalletScreen.tsx            # Card wallet
│   │   ├── CardDetailScreen.tsx        # Card details
│   │   ├── ScanScreen.tsx              # Camera & scan
│   │   ├── OCRResultScreen.tsx         # Edit OCR results
│   │   ├── ExchangeScreen.tsx          # Exchange hub
│   │   ├── QRScannerScreen.tsx         # Scan QR codes
│   │   ├── MyCardQRScreen.tsx          # Show QR code
│   │   ├── CardPreviewScreen.tsx       # Preview new card
│   │   ├── ProfileScreen.tsx           # User profile
│   │   ├── MyCardsScreen.tsx           # My business cards
│   │   ├── EditCardScreen.tsx          # Edit card
│   │   └── SettingsScreen.tsx          # App settings
│   │
│   ├── 🧩 components/                  # Reusable components (TODO)
│   │   ├── common/                     # Common UI
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   └── Card.tsx
│   │   ├── wallet/                     # Wallet components
│   │   │   ├── CardFlip.tsx
│   │   │   ├── CardList.tsx
│   │   │   ├── CardGrid.tsx
│   │   │   └── CardStack.tsx
│   │   ├── scanner/                    # Scanner components
│   │   │   ├── CameraView.tsx
│   │   │   └── OCRResults.tsx
│   │   └── exchange/                   # Exchange components
│   │       ├── QRGenerator.tsx
│   │       ├── QRScanner.tsx
│   │       └── ShareModal.tsx
│   │
│   ├── 🪝 hooks/                       # Custom hooks (TODO)
│   │   ├── useCardFlip.ts
│   │   ├── useOCR.ts
│   │   ├── useCameraPermissions.ts
│   │   └── useQRScanner.ts
│   │
│   ├── 🔧 services/                    # API & services (TODO)
│   │   ├── storageService.ts           # AsyncStorage
│   │   ├── ocrService.ts               # OCR API
│   │   ├── notificationService.ts      # Push notifications
│   │   ├── sharingService.ts           # Share links
│   │   └── firebaseService.ts          # Firebase (future)
│   │
│   ├── 🗄️ store/                       # State management (TODO)
│   │   ├── cardStore.ts                # Card state
│   │   └── userStore.ts                # User state
│   │
│   ├── 📐 types/                       # TypeScript types
│   │   ├── card.ts                     # Card interfaces
│   │   ├── user.ts                     # User interfaces
│   │   ├── reminder.ts                 # Reminder interfaces
│   │   ├── exchange.ts                 # Exchange interfaces
│   │   └── index.ts                    # Central export
│   │
│   └── 🛠️ utils/                       # Helper functions
│       └── helpers.ts                  # Utility functions
│
└── 🖼️ assets/                          # Static assets (TODO)
    ├── images/
    ├── fonts/
    └── icons/
```

---

## 📊 Status Legend

- ✅ **Completed** - Fully implemented
- 🔄 **In Progress** - Currently working on
- 🔲 **Planned** - Not started yet
- 📝 **TODO** - To be implemented

---

## 🎯 Current Status

### ✅ Completed (Week 1 Foundation)
- Documentation structure (hub-and-spoke)
- Project setup & configuration
- TypeScript types & interfaces
- Navigation architecture (4-level deep)
- Placeholder screens (12 screens)
- Design system (colors, sizes)
- Utility helpers

### 🔲 Next Steps (Week 1 Continued)
1. Implement storage service (AsyncStorage)
2. Build card flip component
3. Create wallet UI components
4. Set up Zustand stores

---

## 📏 Code Standards

### Naming Conventions
- Files: `PascalCase.tsx`
- Components: `PascalCase`
- Functions: `camelCase`
- Constants: `UPPER_SNAKE_CASE`
- Types: `PascalCase`

### Import Order
1. React & React Native
2. Third-party libraries
3. Navigation types
4. Local components
5. Services & utilities
6. Types
7. Constants & styles

### File Size
- Keep files under 300 lines
- Split large components
- Use composition over complexity

---

## 🔗 Key Entry Points

1. **Start Here**: [`docs/index.md`](./docs/index.md) - Master hub
2. **Quick Start**: [`QUICKSTART.md`](./QUICKSTART.md) - 5-min setup
3. **Full Setup**: [`SETUP.md`](./SETUP.md) - Detailed instructions
4. **Main App**: [`App.tsx`](./App.tsx) - Entry point
5. **Navigation**: [`src/navigation/AppNavigator.tsx`](./src/navigation/AppNavigator.tsx)

---

**Last Updated**: 2026-01-13
