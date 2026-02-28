# Setup Instructions

## Prerequisites Installation

### 1. Install Homebrew (macOS package manager)
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

### 2. Install Node.js and npm
```bash
brew install node
```

Verify installation:
```bash
node --version  # Should show v18+ or v20+
npm --version   # Should show 9+ or 10+
```

### 3. Install Expo CLI
```bash
npm install -g expo-cli
```

---

## Project Initialization

### Option A: Initialize with Expo CLI (Recommended)
```bash
# Navigate to project directory
cd /Users/gimhuitae/Work/namecard

# Initialize Expo project with TypeScript
npx create-expo-app@latest . --template blank-typescript

# Install dependencies
npm install
```

### Option B: Manual Setup (Current Structure)
The project structure has been pre-created. After installing Node.js:

```bash
npm install
```

---

## Install Core Dependencies

```bash
# Navigation
npm install @react-navigation/native @react-navigation/bottom-tabs @react-navigation/stack

# Required peer dependencies for navigation
npm install react-native-screens react-native-safe-area-context

# Animations & Gestures
npm install react-native-reanimated react-native-gesture-handler

# State Management
npm install zustand

# Storage
npm install @react-native-async-storage/async-storage

# Camera & Scanning
npx expo install expo-camera expo-barcode-scanner

# QR Code
npm install react-native-qrcode-svg react-native-svg

# Image Processing
npx expo install expo-image-manipulator

# Notifications
npx expo install expo-notifications

# Contacts Export
npx expo install expo-contacts

# Utilities
npm install uuid
npm install --save-dev @types/uuid
```

---

## Development Environment Setup

### 1. Install Expo Go App (for testing)

**iOS**: Download from App Store
**Android**: Download from Google Play

### 2. Start Development Server

```bash
npx expo start
```

This will show a QR code. Scan it with:
- **iOS**: Camera app
- **Android**: Expo Go app

---

## Running the App

### Start Development Server
```bash
npm start
# or
npx expo start
```

### Run on iOS Simulator (macOS only)
```bash
npx expo start --ios
```

### Run on Android Emulator
```bash
npx expo start --android
```

---

## Project Structure

The project follows this structure:

```
/business-card-app
├── /docs                  # Documentation (hub-and-spoke)
│   ├── index.md
│   ├── completed-archive.md
│   └── /current
│       ├── 01-core-dev.md
│       ├── 02-camera-ocr.md
│       ├── 03-qr-exchange.md
│       ├── 04-data-management.md
│       ├── 05-reminders.md
│       └── 06-future-features.md
│
├── /src                   # Source code
│   ├── /components
│   │   ├── /common       # Reusable components
│   │   ├── /wallet       # Card wallet components
│   │   ├── /scanner      # Camera/OCR components
│   │   └── /exchange     # QR exchange components
│   ├── /screens
│   │   ├── WalletScreen.tsx
│   │   ├── CardDetailScreen.tsx
│   │   ├── ScanScreen.tsx
│   │   ├── MyCardScreen.tsx
│   │   └── ExchangeScreen.tsx
│   ├── /navigation
│   │   ├── AppNavigator.tsx
│   │   ├── TabNavigator.tsx
│   │   └── types.ts
│   ├── /hooks
│   │   ├── useCardFlip.ts
│   │   ├── useOCR.ts
│   │   └── useCameraPermissions.ts
│   ├── /services
│   │   ├── storageService.ts
│   │   ├── ocrService.ts
│   │   ├── notificationService.ts
│   │   └── sharingService.ts
│   ├── /store
│   │   ├── cardStore.ts
│   │   └── userStore.ts
│   ├── /types
│   │   ├── card.ts
│   │   ├── user.ts
│   │   ├── reminder.ts
│   │   └── exchange.ts
│   ├── /utils
│   │   └── helpers.ts
│   └── /constants
│       ├── colors.ts
│       └── sizes.ts
│
├── /assets
│   ├── /images
│   ├── /fonts
│   └── /icons
│
├── App.tsx
├── app.json
├── package.json
├── tsconfig.json
├── .gitignore
└── README.md
```

---

## Troubleshooting

### "command not found: npx"
- Install Node.js first: `brew install node`

### "Cannot find module"
- Run: `npm install`

### Metro bundler issues
- Clear cache: `npx expo start -c`

### iOS simulator not opening
- Make sure Xcode is installed
- Run: `xcode-select --install`

---

## Next Steps After Setup

1. Verify all dependencies are installed
2. Run `npm start` and test on device
3. Start building core components:
   - Card data models
   - Basic navigation
   - Card flip component
   - Wallet screen

---

## Useful Commands

```bash
# Type checking
npx tsc --noEmit

# Clear cache
npx expo start -c

# Update dependencies
npm update

# Check for outdated packages
npm outdated
```

---

## Environment Variables

Create a `.env` file (not committed to git):

```env
GOOGLE_CLOUD_VISION_API_KEY=your_api_key_here
```

---

For more details, see documentation in `/docs/index.md`
