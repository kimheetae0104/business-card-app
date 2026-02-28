# QR Code Exchange System

**Domain**: Card Sharing, QR Generation, Deep Linking
**Last Updated**: 2026-01-13
**Status**: 🔴 Not Started

---

## 📋 Tasks

### QR Code Generation
**Priority**: 높음
**Status**: 🔴 TODO

**Requirements**:
- Generate QR from "My Card" data
- Full-screen QR display (easy to scan)
- Adjustable brightness for scanning
- Share QR as image

---

### QR Code Scanning
**Priority**: 높음
**Status**: 🔴 TODO

**Requirements**:
- Scan others' QR codes
- Parse card data from QR
- Preview card before saving
- Auto-save to wallet

---

### Link Sharing
**Priority**: 높음
**Status**: 🔴 TODO

**Requirements**:
- Generate shareable link
- Share via KakaoTalk, SMS, Email
- Deep linking (open app if installed)
- Web fallback (if app not installed)

---

## 🔧 Technical Implementation

### QR Code Generation

**Library**: `react-native-qrcode-svg`

```typescript
// /src/components/exchange/QRGenerator.tsx
import React from 'react';
import QRCode from 'react-native-qrcode-svg';
import { BusinessCard } from '@/types';

interface QRGeneratorProps {
  card: BusinessCard;
  size?: number;
}

export const QRGenerator: React.FC<QRGeneratorProps> = ({
  card,
  size = 250
}) => {
  // Encode card data as JSON
  const qrData = JSON.stringify({
    type: 'business-card',
    version: '1.0',
    data: {
      name: card.name,
      company: card.company,
      position: card.position,
      phone: card.phone,
      email: card.email,
      website: card.website,
      address: card.address,
    },
  });

  return (
    <QRCode
      value={qrData}
      size={size}
      backgroundColor="white"
      color="black"
      logo={require('@/assets/app-icon.png')} // Optional logo in center
      logoSize={50}
      logoBackgroundColor="white"
    />
  );
};
```

---

### QR Code Scanning

**Library**: `react-native-qrcode-scanner` or `expo-barcode-scanner`

```typescript
// /src/screens/QRScannerScreen.tsx
import React, { useState, useEffect } from 'react';
import { BarCodeScanner } from 'expo-barcode-scanner';
import { BusinessCard } from '@/types';

const QRScannerScreen = ({ navigation }) => {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await BarCodeScanner.requestPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {
    setScanned(true);

    try {
      const parsedData = JSON.parse(data);

      if (parsedData.type === 'business-card') {
        const cardData: Partial<BusinessCard> = parsedData.data;

        // Navigate to preview screen
        navigation.navigate('CardPreview', { cardData });
      } else {
        alert('Invalid QR code format');
      }
    } catch (error) {
      alert('Failed to parse QR code');
    }
  };

  if (hasPermission === null) {
    return <Text>Requesting camera permission...</Text>;
  }

  if (hasPermission === false) {
    return <Text>No access to camera</Text>;
  }

  return (
    <View style={{ flex: 1 }}>
      <BarCodeScanner
        onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
        style={StyleSheet.absoluteFillObject}
      />
      {scanned && (
        <Button title="Tap to Scan Again" onPress={() => setScanned(false)} />
      )}
    </View>
  );
};
```

---

### Deep Linking & Web Fallback

**Setup Deep Links**:

```json
// app.json
{
  "expo": {
    "scheme": "businesscard",
    "android": {
      "intentFilters": [
        {
          "action": "VIEW",
          "data": [
            {
              "scheme": "https",
              "host": "businesscard.app",
              "pathPrefix": "/card"
            }
          ],
          "category": ["BROWSABLE", "DEFAULT"]
        }
      ]
    },
    "ios": {
      "associatedDomains": ["applinks:businesscard.app"]
    }
  }
}
```

**Link Generation**:

```typescript
// /src/services/sharingService.ts
import * as Linking from 'expo-linking';
import { BusinessCard } from '@/types';

export const generateShareableLink = (card: BusinessCard): string => {
  // Encode card data
  const encodedData = encodeURIComponent(JSON.stringify({
    name: card.name,
    company: card.company,
    position: card.position,
    phone: card.phone,
    email: card.email,
    website: card.website,
  }));

  // Generate deep link
  // Format: businesscard://card?data=...
  return `https://businesscard.app/card?data=${encodedData}`;
};

export const shareCard = async (card: BusinessCard) => {
  const link = generateShareableLink(card);

  try {
    await Share.share({
      message: `Here's my business card: ${link}`,
      title: `${card.name}'s Business Card`,
    });
  } catch (error) {
    console.error('Error sharing card:', error);
  }
};
```

**Handle Incoming Links**:

```typescript
// /src/navigation/LinkingConfiguration.ts
import * as Linking from 'expo-linking';

const linking = {
  prefixes: [Linking.createURL('/'), 'businesscard://', 'https://businesscard.app'],
  config: {
    screens: {
      CardPreview: {
        path: 'card',
        parse: {
          data: (data: string) => JSON.parse(decodeURIComponent(data)),
        },
      },
    },
  },
};

export default linking;
```

---

## 🎨 UI Design

### MyCard QR Screen
```
┌─────────────────────────┐
│  ← My Card              │
├─────────────────────────┤
│                         │
│   [Card Preview]        │
│                         │
│   ┌─────────────────┐   │
│   │                 │   │
│   │   QR CODE       │   │
│   │   [QR Image]    │   │
│   │                 │   │
│   └─────────────────┘   │
│                         │
│   Scan this code to     │
│   get my business card  │
│                         │
│  [Share as Image]       │
│  [Share Link]           │
│                         │
└─────────────────────────┘
```

### QR Scanner Screen
```
┌─────────────────────────┐
│  ← Scan Business Card   │
├─────────────────────────┤
│                         │
│  ┌─────────────────┐    │
│  │                 │    │
│  │  Camera View    │    │
│  │                 │    │
│  │   [QR Frame]    │    │
│  │                 │    │
│  └─────────────────┘    │
│                         │
│  Position QR code       │
│  within the frame       │
│                         │
│  [Flash] [Gallery]      │
│                         │
└─────────────────────────┘
```

### Card Preview Screen (After Scan)
```
┌─────────────────────────┐
│  ← New Card             │
├─────────────────────────┤
│                         │
│   [Card Front Image]    │
│                         │
│   John Doe              │
│   CEO, Tech Corp        │
│                         │
│   📞 +1-555-0123       │
│   ✉️  john@tech.com     │
│   🌐 tech.com          │
│                         │
│   [Add Note...]         │
│   [Add Tags...]         │
│                         │
│   [Save to Wallet]      │
│   [Discard]             │
│                         │
└─────────────────────────┘
```

---

## 📱 Share Options Integration

### KakaoTalk (Korea-specific)
```typescript
// Using KakaoTalk SDK
import KakaoShareLink from 'react-native-kakao-share-link';

const shareViaKakao = async (card: BusinessCard) => {
  try {
    await KakaoShareLink.sendFeed({
      content: {
        title: `${card.name}'s Business Card`,
        description: `${card.position} at ${card.company}`,
        imageUrl: card.frontImageUrl || 'https://businesscard.app/default-card.png',
        link: {
          webUrl: generateShareableLink(card),
          mobileWebUrl: generateShareableLink(card),
        },
      },
    });
  } catch (error) {
    console.error('KakaoTalk share failed:', error);
  }
};
```

### Native Share Sheet
```typescript
import { Share } from 'react-native';

const shareViaSystem = async (card: BusinessCard) => {
  const link = generateShareableLink(card);

  await Share.share({
    message: `Check out ${card.name}'s business card: ${link}`,
    title: `${card.name}'s Business Card`,
  }, {
    subject: `Business Card - ${card.name}`, // For email
  });
};
```

---

## 🔒 Security Considerations

### QR Data Validation
```typescript
const validateQRData = (data: string): boolean => {
  try {
    const parsed = JSON.parse(data);

    // Check format version
    if (parsed.version !== '1.0') {
      return false;
    }

    // Validate required fields
    if (!parsed.data.name || !parsed.data.email) {
      return false;
    }

    // Sanitize inputs (prevent XSS)
    Object.keys(parsed.data).forEach(key => {
      if (typeof parsed.data[key] === 'string') {
        parsed.data[key] = sanitizeInput(parsed.data[key]);
      }
    });

    return true;
  } catch {
    return false;
  }
};
```

### Link Expiration (Optional)
```typescript
// Add timestamp to QR data
const qrData = {
  type: 'business-card',
  version: '1.0',
  timestamp: Date.now(),
  data: cardData,
};

// Validate on scan
const isExpired = (timestamp: number, maxAgeHours = 24) => {
  const ageMs = Date.now() - timestamp;
  return ageMs > maxAgeHours * 60 * 60 * 1000;
};
```

---

## ✅ Completion Criteria

- [ ] QR code generates from My Card
- [ ] QR code can be scanned successfully
- [ ] Card data transfers correctly via QR
- [ ] Share link works (SMS, Email)
- [ ] Deep links open app when installed
- [ ] Web fallback works when app not installed
- [ ] Camera permissions handled properly

---

## 🔗 Related Files

- My Card: [01-core-dev.md](./01-core-dev.md)
- Data Models: [04-data-management.md](./04-data-management.md)

---

## 📝 Notes

### QR Code Best Practices
- Use error correction level M or H
- Keep data size small (< 500 chars)
- Test scanning in low light conditions
- Provide manual fallback (copy link)

### Future Enhancements
- NFC card exchange (tap phones together)
- Bluetooth proximity exchange
- Batch QR scanning (multiple cards at event)
- QR code customization (colors, logo)
- Analytics: track who scanned my QR
