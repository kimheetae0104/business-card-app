# Next Steps - Implementation Roadmap

## 🎯 Current Status
✅ **Phase 1 Foundation Complete**
- Project structure created
- Documentation hub established
- Navigation architecture implemented
- TypeScript types defined
- Design system configured

---

## 🚀 Immediate Next Steps (Week 1 Continued)

### 1. Install Node.js & Dependencies
**Priority**: 긴급 (Urgent)

```bash
# Install Homebrew (if needed)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Node.js
brew install node

# Install project dependencies
cd /Users/gimhuitae/Work/namecard
npm install
```

**Expected Time**: 10-15 minutes

---

### 2. Test Basic App Launch
**Priority**: 긴급 (Urgent)

```bash
# Start development server
npm start

# Test on device (scan QR code)
# or
npm run ios   # for iOS simulator
npm run android   # for Android emulator
```

**Expected Outcome**: App launches with 4 tabs and placeholder screens

---

### 3. Implement Storage Service
**Priority**: 높음 (High)

**File**: `src/services/storageService.ts`

**Tasks**:
- [ ] Implement AsyncStorage CRUD operations
- [ ] Add card save/load functions
- [ ] Add search & filter functions
- [ ] Test data persistence

**Reference**: [`docs/current/04-data-management.md`](./docs/current/04-data-management.md)

---

### 4. Build Zustand Stores
**Priority**: 높음 (High)

**Files**:
- `src/store/cardStore.ts`
- `src/store/userStore.ts`

**Tasks**:
- [ ] Set up card state management
- [ ] Implement CRUD actions
- [ ] Add loading & error states
- [ ] Test state updates

**Reference**: [`docs/current/04-data-management.md#state-management`](./docs/current/04-data-management.md#state-management-zustand)

---

### 5. Create Card Flip Component
**Priority**: 높음 (High)

**File**: `src/components/wallet/CardFlip.tsx`

**Tasks**:
- [ ] Implement 3D flip animation with Reanimated
- [ ] Create front/back card views
- [ ] Add tap gesture handling
- [ ] Test on iOS & Android

**Reference**: [`docs/current/01-core-dev.md#task-004`](./docs/current/01-core-dev.md#task-004-card-flip-component)

---

## 📅 Week 2: Core Features

### 6. Build Wallet UI
- [ ] Card grid view
- [ ] Card stack view (swipe)
- [ ] Search bar
- [ ] Filter/sort options
- [ ] Empty state

### 7. Implement Card Detail Screen
- [ ] Full card view
- [ ] Edit button
- [ ] Contact actions (call, email)
- [ ] Add to favorites
- [ ] Delete card

### 8. Camera Integration
- [ ] Set up expo-camera
- [ ] Implement camera permissions
- [ ] Add capture button
- [ ] Guide overlay

### 9. OCR Integration
- [ ] Google Cloud Vision API setup
- [ ] Image processing
- [ ] Text extraction
- [ ] Parse business card data

---

## 📅 Week 3: Exchange Features

### 10. QR Code Generation
- [ ] Generate QR from card data
- [ ] Full-screen QR display
- [ ] Share QR as image

### 11. QR Code Scanning
- [ ] Implement barcode scanner
- [ ] Parse QR data
- [ ] Card preview screen
- [ ] Save to wallet

### 12. Link Sharing
- [ ] Generate shareable links
- [ ] Deep linking setup
- [ ] Share via native sheet
- [ ] Web fallback page

---

## 📅 Week 4: Polish & Testing

### 13. UI Polish
- [ ] Loading states
- [ ] Error handling
- [ ] Animations
- [ ] Accessibility

### 14. Testing
- [ ] Test on real devices
- [ ] Test camera features
- [ ] Test QR exchange
- [ ] Bug fixes

### 15. Documentation Updates
- [ ] Update completed tasks
- [ ] Move to archive
- [ ] Update top priorities
- [ ] Add screenshots

---

## 🎯 MVP Definition

**A user can:**
1. ✅ Navigate between screens
2. 🔲 Scan a business card
3. 🔲 View cards in wallet with flip animation
4. 🔲 Create their own digital card
5. 🔲 Share card via QR code
6. 🔲 Receive card via QR scan

**MVP = Complete when all 6 are checked ✅**

---

## 📚 Development Workflow

### Before Starting a Task
1. Read [`docs/index.md`](./docs/index.md) (master hub)
2. Open relevant domain file
3. Follow task steps
4. Update task status

### After Completing a Task
1. Test the feature
2. Update documentation
3. Move completed task to archive
4. Update top 5 priorities

### When Stuck
1. Check domain documentation
2. Review TypeScript types
3. Check navigation types
4. Read React Native docs

---

## 🔧 Useful Commands

```bash
# Development
npm start                 # Start dev server
npm run ios              # Run on iOS
npm run android          # Run on Android

# Code Quality
npm run type-check       # TypeScript check
npm run lint             # ESLint check

# Debugging
npx expo start -c        # Clear cache
npx expo doctor          # Check setup

# Info
npm list                 # List dependencies
expo --version           # Check Expo version
```

---

## 🐛 Common Issues & Solutions

### Issue: "npx not found"
**Solution**: Install Node.js (`brew install node`)

### Issue: "Cannot find module @/..."
**Solution**: Run `npm install` and restart dev server

### Issue: TypeScript errors
**Solution**: Run `npm run type-check` to see all errors

### Issue: Metro bundler stuck
**Solution**: Clear cache with `npx expo start -c`

### Issue: Camera not working
**Solution**: Test on real device, not simulator

---

## 💡 Pro Tips

1. **Always test on real device** for camera/QR features
2. **Use TypeScript strict mode** - it catches bugs early
3. **Follow hub-and-spoke docs** - don't load all files
4. **Commit often** - small, focused commits
5. **Read error messages** - they're usually helpful

---

## 🎨 Design Guidelines

### Card Design
- Width: 85% of screen
- Aspect ratio: 1.75:1
- Border radius: 12px
- Shadow: subtle elevation

### Colors
- Primary: Blue (`#2563eb`)
- Secondary: Violet (`#7c3aed`)
- Background: Light gray (`#f8fafc`)
- Text: Dark slate (`#0f172a`)

### Spacing
- Base unit: 8px
- Small: 8px
- Medium: 16px
- Large: 24px

---

## 📊 Progress Tracking

### Completed ✅
- [x] Documentation setup
- [x] Project structure
- [x] Navigation architecture
- [x] TypeScript types
- [x] Design system

### In Progress 🔄
- [ ] Install dependencies
- [ ] Test app launch

### Next Up 🔲
- [ ] Storage service
- [ ] State management
- [ ] Card flip component
- [ ] Wallet UI

---

## 🚀 Ready to Build!

**Start with**: Install Node.js → `npm install` → `npm start`

**Then**: Implement storage service ([`04-data-management.md`](./docs/current/04-data-management.md))

**Questions?**: Check [`docs/index.md`](./docs/index.md) first

---

**Last Updated**: 2026-01-13
**Phase**: Week 1 - Foundation
**Status**: 🟡 In Progress
