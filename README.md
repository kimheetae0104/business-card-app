# Business Card Exchange App

A digital business card management and exchange mobile app built with React Native.

## 🎯 Overview

Transform traditional business card exchange into a seamless digital experience. Scan physical cards, store them as a digital wallet, and exchange your own digital cards via QR codes.

## ✨ Features

### Phase 1 (MVP)
- 📷 **Card Scanning** - OCR technology to digitize business cards
- 💳 **Digital Wallet** - Card-style UI with 3D flip animation
- 🔄 **Card Exchange** - Share cards via QR codes or links
- 🏷️ **Organization** - Tags, favorites, notes, and search
- 📱 **My Card** - Create and share your own digital business card

### Phase 2 (Planned)
- ⏰ **Smart Reminders** - Follow-up notifications
- 📊 **Exchange History** - Track card exchanges
- 📤 **Contact Export** - Sync to phone contacts

### Phase 3 (Future)
- 📡 **NFC Exchange** - Tap phones to exchange cards
- 📈 **Analytics** - Networking insights
- 🎨 **Card Templates** - Custom designs for your card

## 🛠️ Tech Stack

- **Framework**: React Native (Expo)
- **Language**: TypeScript
- **Navigation**: React Navigation 6
- **State**: Zustand
- **Animation**: Reanimated 3
- **Storage**: AsyncStorage → Firebase/Supabase

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18+ or v20+)
- **npm** or **yarn**
- **Expo CLI** (`npm install -g expo-cli`)
- **iOS Simulator** (macOS only) or **Android Emulator**
- **Expo Go** app on your mobile device (for testing)

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm start
# or
npx expo start
```

### 3. Run on Device

**iOS:**
```bash
npm run ios
# or scan QR code with Camera app
```

**Android:**
```bash
npm run android
# or scan QR code with Expo Go app
```

## 📁 Project Structure

```
/business-card-app
├── /docs                  # Documentation (hub-and-spoke)
├── /src
│   ├── /components       # UI components
│   ├── /screens          # Screen components
│   ├── /navigation       # Navigation setup
│   ├── /hooks            # Custom hooks
│   ├── /services         # API & services
│   ├── /store            # State management
│   ├── /types            # TypeScript types
│   ├── /utils            # Helper functions
│   └── /constants        # Colors, sizes, etc.
├── /assets               # Images, fonts, icons
├── App.tsx               # Entry point
└── package.json
```

## 📚 Documentation

Full documentation available in `/docs`:

- **[index.md](./docs/index.md)** - Master hub (start here)
- **[SETUP.md](./SETUP.md)** - Detailed setup instructions

Domain-specific docs:
- [Core Development](./docs/current/01-core-dev.md) - UI & components
- [Camera & OCR](./docs/current/02-camera-ocr.md) - Card scanning
- [QR Exchange](./docs/current/03-qr-exchange.md) - Card sharing
- [Data Management](./docs/current/04-data-management.md) - Storage
- [Reminders](./docs/current/05-reminders.md) - Notifications
- [Future Features](./docs/current/06-future-features.md) - Roadmap

## 🧪 Development

### Type Checking
```bash
npm run type-check
```

### Linting
```bash
npm run lint
```

### Clear Cache
```bash
npx expo start -c
```

## 🌍 Environment Variables

Create a `.env` file in the root:

```env
GOOGLE_CLOUD_VISION_API_KEY=your_api_key_here
```

## 🎨 Design System

- **Colors**: Tailwind-inspired palette (see `src/constants/colors.ts`)
- **Typography**: Consistent font sizes and weights
- **Spacing**: 8px base unit system
- **Card Size**: 85% screen width, 1.75:1 aspect ratio

## 📱 Platform Support

- ✅ iOS 13+
- ✅ Android 6.0+

## 🤝 Contributing

This is a personal project. Contributions are welcome via pull requests.

## 📄 License

MIT License

## 🔗 Links

- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)

---

**Status**: 🟡 In Development (MVP Phase)

**Current Version**: 1.0.0
