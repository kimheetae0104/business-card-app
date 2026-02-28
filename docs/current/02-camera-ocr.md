# Camera & OCR Integration

**Domain**: Card Scanning, OCR, Image Processing
**Last Updated**: 2026-01-13
**Status**: 🔴 Not Started

---

## 📋 Tasks

### Card Scanning Flow
**Priority**: 높음
**Status**: 🔴 TODO

**User Flow**:
1. User taps "Scan Card" button
2. Camera screen opens with guide overlay
3. User positions business card in frame
4. Auto-detect card edges (optional)
5. User taps capture or auto-capture triggers
6. Image processing: crop, enhance, rotate
7. OCR extracts text
8. Show OCR results for editing
9. User confirms → save to wallet

---

## 🔧 Technical Implementation

### Camera Setup

**Library**: `expo-camera`

```typescript
import { Camera } from 'expo-camera';

interface ScanScreenProps {
  navigation: NavigationProp;
}

const ScanScreen = ({ navigation }) => {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [type, setType] = useState(Camera.Constants.Type.back);
  const cameraRef = useRef<Camera>(null);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const takePicture = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
        base64: true,
      });
      processImage(photo);
    }
  };

  // ... render camera UI
};
```

---

### OCR Integration

**Options**:
1. **Google Cloud Vision API** (Recommended for MVP)
   - Pros: High accuracy, easy setup
   - Cons: Requires internet, API costs
   - Free tier: 1000 requests/month

2. **Tesseract.js** (Offline alternative)
   - Pros: Free, offline
   - Cons: Lower accuracy, larger bundle size

**OCR Service Implementation**:

```typescript
// /src/services/ocrService.ts
import axios from 'axios';

const GOOGLE_CLOUD_VISION_API_KEY = process.env.GOOGLE_CLOUD_VISION_API_KEY;

export interface OCRResult {
  name?: string;
  company?: string;
  position?: string;
  phone?: string;
  email?: string;
  address?: string;
  website?: string;
  rawText: string;
}

export const extractTextFromImage = async (
  base64Image: string
): Promise<OCRResult> => {
  try {
    const response = await axios.post(
      `https://vision.googleapis.com/v1/images:annotate?key=${GOOGLE_CLOUD_VISION_API_KEY}`,
      {
        requests: [
          {
            image: { content: base64Image },
            features: [{ type: 'TEXT_DETECTION' }],
          },
        ],
      }
    );

    const rawText = response.data.responses[0]?.fullTextAnnotation?.text || '';
    return parseBusinessCardText(rawText);
  } catch (error) {
    console.error('OCR Error:', error);
    throw new Error('Failed to extract text from image');
  }
};

// Smart parsing logic
const parseBusinessCardText = (text: string): OCRResult => {
  const lines = text.split('\n').filter(line => line.trim());

  const result: OCRResult = {
    rawText: text,
  };

  // Email detection (regex)
  const emailRegex = /[\w.-]+@[\w.-]+\.\w+/g;
  const emails = text.match(emailRegex);
  if (emails && emails.length > 0) {
    result.email = emails[0];
  }

  // Phone detection (various formats)
  const phoneRegex = /(\+?\d{1,3}[-.\s]?)?\(?\d{2,4}\)?[-.\s]?\d{3,4}[-.\s]?\d{4}/g;
  const phones = text.match(phoneRegex);
  if (phones && phones.length > 0) {
    result.phone = phones[0];
  }

  // Website detection
  const websiteRegex = /(https?:\/\/)?(www\.)?[\w.-]+\.[a-zA-Z]{2,}/g;
  const websites = text.match(websiteRegex);
  if (websites && websites.length > 0) {
    result.website = websites[0];
  }

  // Heuristic: First line is usually the name
  if (lines.length > 0) {
    result.name = lines[0];
  }

  // Heuristic: Second line might be position or company
  if (lines.length > 1) {
    result.position = lines[1];
  }

  if (lines.length > 2) {
    result.company = lines[2];
  }

  // Address: Look for multi-word lines with numbers
  const addressLine = lines.find(line =>
    /\d+/.test(line) && line.split(' ').length > 3
  );
  if (addressLine) {
    result.address = addressLine;
  }

  return result;
};
```

---

## 🎨 UI Components

### ScanScreen
- Full-screen camera view
- Guide overlay (business card shape)
- Capture button (bottom center)
- Flash toggle (top right)
- Cancel button (top left)

### OCRResultScreen
- Show scanned card image (thumbnail)
- Editable form fields:
  - Name *
  - Company
  - Position
  - Phone
  - Email
  - Website
  - Address
  - Notes
- "Save to Wallet" button
- "Rescan" button

---

## 📱 Permissions Handling

```typescript
// /src/hooks/useCameraPermissions.ts
import { useState, useEffect } from 'react';
import { Camera } from 'expo-camera';

export const useCameraPermissions = () => {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [permissionError, setPermissionError] = useState<string | null>(null);

  const requestPermission = async () => {
    try {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');

      if (status !== 'granted') {
        setPermissionError('Camera permission is required to scan business cards');
      }
    } catch (error) {
      setPermissionError('Failed to request camera permission');
    }
  };

  useEffect(() => {
    requestPermission();
  }, []);

  return { hasPermission, permissionError, requestPermission };
};
```

---

## 🔧 Image Processing

### Pre-OCR Processing
1. **Edge Detection** (optional): Detect card boundaries
2. **Perspective Correction**: Correct skewed angles
3. **Contrast Enhancement**: Improve text readability
4. **Noise Reduction**: Remove background

**Library**: `expo-image-manipulator` or `react-native-image-crop-picker`

```typescript
import * as ImageManipulator from 'expo-image-manipulator';

const enhanceImage = async (uri: string) => {
  const manipResult = await ImageManipulator.manipulateAsync(
    uri,
    [
      { resize: { width: 1024 } }, // Reduce size for faster OCR
    ],
    { compress: 0.8, format: ImageManipulator.SaveFormat.JPEG }
  );

  return manipResult.uri;
};
```

---

## ✅ Completion Criteria

- [ ] Camera permissions work on iOS and Android
- [ ] Card image capture is high quality
- [ ] OCR extracts at least name, phone, email correctly
- [ ] User can edit OCR results before saving
- [ ] Scanned cards save to wallet successfully
- [ ] Error handling for OCR failures

---

## 🔗 Related Files

- Card Model: [04-data-management.md](./04-data-management.md)
- Wallet UI: [01-core-dev.md](./01-core-dev.md)

---

## 📝 Notes

### OCR Accuracy Tips
- Use high-resolution images (at least 1024px width)
- Ensure good lighting
- Minimize motion blur
- Provide manual fallback for poor scans

### Cost Optimization
- Cache OCR results
- Compress images before sending to API
- Consider offline Tesseract for free tier limits

### Future Enhancements
- Batch scanning (multiple cards at once)
- Auto-crop card boundaries
- ML model for field classification (name vs company)
- Support for non-English cards
