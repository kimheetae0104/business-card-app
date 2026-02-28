# Digital Business Card Exchange App - Master Hub

**Last Updated**: 2026-01-13
**Project Status**: 🟡 In Development (MVP Phase)
**Current Sprint**: Week 1 - My Card Exchange Foundation
**Vision**: "A digital wallet that stores business cards like real cards, enables instant card exchange, and helps maintain professional relationships."

---

## 📊 Project Health Dashboard

| Metric | Status | Progress |
|--------|--------|----------|
| MVP Core Features | 🔴 Not Started | 0% |
| Documentation | 🟡 In Progress | 20% |
| Technical Setup | 🔴 Not Started | 0% |
| UI/UX Components | 🔴 Not Started | 0% |

---

## 🎯 Top 5 Current Priorities

1. **[TASK-006]** 긴급 - Create MyCard data model with exchange tracking
2. **[TASK-007]** 높음 - Implement MyCard UI component (pinned to top with badge)
3. **[TASK-008]** 높음 - Build My Card creation flow (scan + manual input)
4. **[TASK-009]** 높음 - QR code generation and sharing modal
5. **[TASK-010]** 중간 - Exchange history tracking system

---

## 📁 Domain Documentation Files

### Active Development
- **[01-core-dev.md](./current/01-core-dev.md)** - UI components, card wallet, animations
- **[02-camera-ocr.md](./current/02-camera-ocr.md)** - Card scanning & OCR integration
- **[03-qr-exchange.md](./current/03-qr-exchange.md)** - QR generation, scanning, sharing, My Card
- **[04-data-management.md](./current/04-data-management.md)** - Storage, sync, export
- **[05-reminders.md](./current/05-reminders.md)** - Notifications & follow-ups
- **[06-future-features.md](./current/06-future-features.md)** - NFC, analytics, advanced features
- **[07-my-card-exchange.md](./current/07-my-card-exchange.md)** - 🆕 My Card system & exchange platform

### Archive
- **[completed-archive.md](./completed-archive.md)** - Completed tasks and features

---

## 🏗️ Tech Stack

### Core
- **Framework**: React Native (Expo managed workflow)
- **Language**: TypeScript (strict mode)
- **Navigation**: React Navigation 6
- **State Management**: Zustand

### Key Libraries
- **Animation**: React Native Reanimated 3
- **Gestures**: React Native Gesture Handler
- **Camera**: expo-camera
- **OCR**: Google Cloud Vision API
- **QR Codes**: react-native-qrcode-svg, react-native-qrcode-scanner
- **Storage**: AsyncStorage (MVP) → Firebase/Supabase (later)

---

## 📱 MVP Feature Scope

### ✅ Must Have (Phase 1)
1. Card scanning with OCR
2. Card wallet UI with flip animation
3. Swipe navigation between cards
4. Create "My Card" (digital business card)
5. QR code generation & scanning
6. Basic card management (add, edit, delete, search)

### 🔄 Nice to Have (Phase 2)
7. Smart reminders & follow-ups
8. Tags & categorization
9. Contact export
10. Exchange history tracking

### 🔮 Future (Phase 3)
11. NFC/Bluetooth exchange
12. Analytics dashboard
13. Multiple card templates
14. Team/company features

---

## 📂 Project Structure

```
/business-card-app
├── /docs (this documentation)
├── /src
│   ├── /components (UI components)
│   ├── /screens (main screens)
│   ├── /navigation (navigation setup)
│   ├── /hooks (custom hooks)
│   ├── /services (API, storage, OCR)
│   ├── /store (state management)
│   ├── /types (TypeScript definitions)
│   └── /utils (helpers)
├── /assets (images, fonts, icons)
├── app.json
├── package.json
└── tsconfig.json
```

---

## 🚀 Quick Start Commands

```bash
# Install dependencies
npm install

# Start development server
npx expo start

# Run on iOS simulator
npx expo start --ios

# Run on Android emulator
npx expo start --android

# Type checking
npm run type-check

# Linting
npm run lint
```

---

## 📋 Active Tasks (Current Sprint)

### Week 1: Foundation Setup

| ID | Task | Priority | Status | Owner | Domain File |
|----|------|----------|--------|-------|-------------|
| TASK-001 | Expo + TypeScript setup | 긴급 | 🔴 TODO | - | 01-core-dev.md |
| TASK-002 | Data models design | 높음 | 🔴 TODO | - | 04-data-management.md |
| TASK-003 | Navigation structure | 높음 | 🔴 TODO | - | 01-core-dev.md |
| TASK-004 | Card flip component | 높음 | 🔴 TODO | - | 01-core-dev.md |
| TASK-005 | CardWallet screen | 중간 | 🔴 TODO | - | 01-core-dev.md |

---

## 🔗 Cross-References

- **Card Component** → See [01-core-dev.md](./current/01-core-dev.md#card-component)
- **OCR Integration** → See [02-camera-ocr.md](./current/02-camera-ocr.md#ocr-setup)
- **QR Exchange Flow** → See [03-qr-exchange.md](./current/03-qr-exchange.md#exchange-flow)
- **Data Models** → See [04-data-management.md](./current/04-data-management.md#data-models)

---

## 📊 Progress Tracking

### Completed (0%)
- None yet

### In Progress (0%)
- Documentation setup

### Blocked (0%)
- None

---

## 🎯 Current Focus

**This Week**: Project setup and core architecture
**Next Week**: Card UI and flip animation
**Week 3**: Camera and OCR integration
**Week 4**: QR exchange functionality

---

## 📝 Notes & Decisions

### Architecture Decisions
- Using Expo managed workflow for faster development
- Zustand over Redux for simpler state management
- AsyncStorage for MVP (will migrate to Firebase later)
- TypeScript strict mode enabled

### Design Decisions
- Card-first UI (inspired by Apple Wallet)
- 3D flip animation as core interaction
- Swipe navigation for card browsing
- QR code as primary exchange method

---

## 🚨 Known Issues

None yet.

---

## 📚 Resources

- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Reanimated Docs](https://docs.swmansion.com/react-native-reanimated/)

---

**Hub Rule**: Keep this file under 180 lines. Move completed tasks to archive.
