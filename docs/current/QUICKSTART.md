# Quick Start Guide

## ⚡ 5-Minute Setup

### 1. Install Node.js (if not installed)
```bash
# Check if Node.js is installed
node --version

# If not installed, install via Homebrew
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
brew install node
```

### 2. Install Dependencies
```bash
cd /Users/gimhuitae/Work/namecard
npm install
```

### 3. Start the App
```bash
npm start
```

Scan the QR code with:
- **iOS**: Camera app → opens in Expo Go
- **Android**: Expo Go app

---

## 📱 Test the App

After starting, you should see:
- **Wallet Tab**: Empty wallet (placeholder)
- **Scan Tab**: Camera screen (placeholder)
- **Exchange Tab**: QR code exchange (placeholder)
- **Profile Tab**: User profile (placeholder)

---

## 🎯 Next Steps

### Week 1: Core Foundation
1. ✅ Project setup (DONE)
2. ✅ Navigation structure (DONE)
3. ✅ Data models (DONE)
4. 🔲 Implement Card flip component
5. 🔲 Build Wallet UI

### Week 2: Scanning
1. 🔲 Camera integration
2. 🔲 OCR setup
3. 🔲 Image processing

### Week 3: Exchange
1. 🔲 QR generation
2. 🔲 QR scanning
3. 🔲 Link sharing

### Week 4: Polish
1. 🔲 Storage service
2. 🔲 State management
3. 🔲 Testing & bug fixes

---

## 🐛 Common Issues

### "command not found: npx"
→ Install Node.js: `brew install node`

### "Cannot find module"
→ Run: `npm install`

### Metro bundler stuck
→ Clear cache: `npx expo start -c`

### TypeScript errors
→ Check: `npm run type-check`

---

## 📖 Documentation

- **Master Hub**: [`docs/index.md`](./docs/index.md)
- **Full Setup**: [`SETUP.md`](./SETUP.md)
- **Core Dev**: [`docs/current/01-core-dev.md`](./docs/current/01-core-dev.md)

---

## 💡 Tips

1. Always read `docs/index.md` first
2. Open only ONE domain file per task
3. Follow hub-and-spoke structure
4. Test on real device for camera features

---

**Ready to build!** 🚀
