import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BarCodeScanner } from 'expo-barcode-scanner';
import { Camera } from 'expo-camera';
import QRCode from 'react-native-qrcode-svg';
import { colors } from '@/constants';
import { MyCard } from '@/types';
import { getAllMyCards } from '@/services/myCardService';
import { MOCK_MY_CARDS } from '@/constants/mockData';
import Animated, {
  FadeIn,
  FadeOut,
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence
} from 'react-native-reanimated';

type ExchangeMode = 'my_qr' | 'scan' | 'namedrop';

const ExchangeScreen: React.FC = () => {
  const [mode, setMode] = useState<ExchangeMode>('my_qr');
  const [myCards, setMyCards] = useState<MyCard[]>([]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [privacyLevel, setPrivacyLevel] = useState<'basic' | 'full'>('full');
  const [loading, setLoading] = useState(true);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);
  const [flashMode, setFlashMode] = useState<'off' | 'on'>('off');

  // Animation for NameDrop simulation
  const pulse = useSharedValue(1);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
    loadMyCards();

    // Start pulse animation for NameDrop mode
    pulse.value = withRepeat(
      withSequence(
        withTiming(1.1, { duration: 1000 }),
        withTiming(1, { duration: 1000 })
      ),
      -1,
      true
    );
  }, []);

  const loadMyCards = async () => {
    try {
      const allCards = await getAllMyCards();
      const combined = allCards.length > 0 ? allCards : MOCK_MY_CARDS;
      setMyCards(combined);

      const defaultIdx = combined.findIndex(c => c.isDefault);
      setCurrentCardIndex(defaultIdx !== -1 ? defaultIdx : 0);
    } catch (error) {
      setMyCards(MOCK_MY_CARDS);
    } finally {
      setLoading(false);
    }
  };

  const handleBarCodeScanned = ({ data }: { data: string }) => {
    if (scanned) return;
    setScanned(true);
    Alert.alert(
      '명함 수신됨',
      `새로운 명함을 받았습니다: ${data.substring(0, 20)}...`,
      [{ text: '확인', onPress: () => setScanned(false) }]
    );
  };

  const animatedPulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
    opacity: 0.8 + (pulse.value - 1) * 2
  }));

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={colors.primary[500]} />
      </View>
    );
  }

  const requestPermission = async () => {
    const { status } = await Camera.requestCameraPermissionsAsync();
    setHasPermission(status === 'granted');
    if (status !== 'granted') {
      Alert.alert('알림', '명함 스캔을 위해 카메라 권한이 필요합니다. 설정에서 권한을 허용해 주세요.');
    }
  };

  const currentCard = myCards[currentCardIndex];

  const qrData = currentCard ? JSON.stringify({
    type: 'business-card-mycard',
    id: currentCard.id,
    name: currentCard.name,
    company: currentCard.company,
    position: currentCard.position,
    ...(privacyLevel === 'full' && {
      email: currentCard.email,
      phone: currentCard.phone,
    })
  }) : '';

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>명함 교환</Text>
      </View>

      <View style={styles.modeSelector}>
        <TouchableOpacity
          style={[styles.modeButton, mode === 'my_qr' && styles.modeButtonActive]}
          onPress={() => setMode('my_qr')}
        >
          <Text style={[styles.modeButtonText, mode === 'my_qr' && styles.modeButtonTextActive]}>내 QR</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.modeButton, mode === 'namedrop' && styles.modeButtonActive]}
          onPress={() => setMode('namedrop')}
        >
          <Text style={[styles.modeButtonText, mode === 'namedrop' && styles.modeButtonTextActive]}>마주대기</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.modeButton, mode === 'scan' && styles.modeButtonActive]}
          onPress={() => setMode('scan')}
        >
          <Text style={[styles.modeButtonText, mode === 'scan' && styles.modeButtonTextActive]}>스캔하기</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.contentContainer}>
        {mode === 'my_qr' && (
          <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.qrContainer}>
            <Text style={styles.instructionText}>상대방에게 이 QR코드를 보여주세요</Text>

            <View style={styles.cardPager}>
              <TouchableOpacity
                disabled={currentCardIndex === 0}
                onPress={() => setCurrentCardIndex(prev => prev - 1)}
                style={[styles.pagerButton, currentCardIndex === 0 && { opacity: 0.2 }]}
              >
                <Ionicons name="chevron-back" size={24} color={colors.text.primary} />
              </TouchableOpacity>

              <View style={styles.qrWrapper}>
                <QRCode
                  value={qrData}
                  size={200}
                  color={colors.text.primary}
                  backgroundColor="transparent"
                />
              </View>

              <TouchableOpacity
                disabled={currentCardIndex === myCards.length - 1}
                onPress={() => setCurrentCardIndex(prev => prev + 1)}
                style={[styles.pagerButton, currentCardIndex === myCards.length - 1 && { opacity: 0.2 }]}
              >
                <Ionicons name="chevron-forward" size={24} color={colors.text.primary} />
              </TouchableOpacity>
            </View>

            <View style={styles.privacySelector}>
              <TouchableOpacity
                style={[styles.privacyButton, privacyLevel === 'basic' && styles.privacyButtonActive]}
                onPress={() => setPrivacyLevel('basic')}
              >
                <Text style={[styles.privacyButtonText, privacyLevel === 'basic' && styles.privacyButtonTextActive]}>기본 정보</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.privacyButton, privacyLevel === 'full' && styles.privacyButtonActive]}
                onPress={() => setPrivacyLevel('full')}
              >
                <Text style={[styles.privacyButtonText, privacyLevel === 'full' && styles.privacyButtonTextActive]}>상세 정보</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.cardInfoMini}>
              <Text style={styles.miniCardName}>{currentCard?.name}</Text>
              <Text style={styles.miniCardCompany}>{currentCard?.company}</Text>
            </View>
          </Animated.View>
        )}

        {mode === 'namedrop' && (
          <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.nameDropContainer}>
            <Text style={styles.instructionText}>아이폰 상단을 서로 마주대어 보세요</Text>
            <View style={styles.animationWrapper}>
              <Animated.View style={[styles.pulseCircle, animatedPulseStyle]} />
              <View style={styles.phoneIconContainer}>
                <Ionicons name="phone-portrait-outline" size={80} color={colors.primary[500]} />
              </View>
            </View>
            <Text style={styles.subInstructionText}>근거리 무선 통신(NFC) 기술로 명함을 전송합니다</Text>
          </Animated.View>
        )}

        {mode === 'scan' && (
          <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.scanContainer}>
            {hasPermission === null ? (
              <View style={styles.permissionContainer}>
                <ActivityIndicator size="large" color={colors.primary[500]} />
              </View>
            ) : hasPermission === false ? (
              <View style={styles.permissionContainer}>
                <Ionicons name="camera-outline" size={64} color={colors.text.disabled} />
                <Text style={styles.permissionText}>명함 스캔을 위해 카메라 권한이 필요합니다</Text>
                <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
                  <Text style={styles.permissionButtonText}>권한 허용하기</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.cameraWrapper}>
                <Camera
                  style={styles.camera}
                  onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
                  barCodeScannerSettings={{
                    barCodeTypes: [BarCodeScanner.Constants.BarCodeType.qr],
                  }}
                  flashMode={(flashMode === 'on' ? 'torch' : 'off') as any}
                >
                  <View style={styles.overlay}>
                    <View style={styles.scannerHeader}>
                      <TouchableOpacity onPress={() => setMode('my_qr')} style={styles.scannerHeaderButton}>
                        <Ionicons name="qr-code-outline" size={24} color="#ffffff" />
                        <Text style={styles.scannerHeaderText}>내 QR</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => setFlashMode(flashMode === 'off' ? 'on' : 'off')}
                        style={styles.scannerHeaderButton}
                      >
                        <Ionicons name={flashMode === 'on' ? 'flash' : 'flash-off'} size={24} color="#ffffff" />
                      </TouchableOpacity>
                    </View>

                    <View style={styles.unfocusedContainer}></View>
                    <View style={styles.focusedContainer}>
                      <View style={styles.unfocusedContainer}></View>
                      <View style={styles.focusedSquare}>
                        <View style={[styles.corner, styles.topLeft]} />
                        <View style={[styles.corner, styles.topRight]} />
                        <View style={[styles.corner, styles.bottomLeft]} />
                        <View style={[styles.corner, styles.bottomRight]} />
                      </View>
                      <View style={styles.unfocusedContainer}></View>
                    </View>
                    <View style={styles.unfocusedContainer}>
                      <Text style={styles.scannerHintText}>사각형 안에 QR 코드를 맞춰주세요</Text>
                    </View>
                  </View>
                </Camera>
              </View>
            )}
          </Animated.View>
        )}
      </View>
    </SafeAreaView >
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.default,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text.primary,
  },
  modeSelector: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 10,
  },
  modeButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: colors.background.paper,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border.main,
  },
  modeButtonActive: {
    backgroundColor: colors.primary[500],
    borderColor: colors.primary[500],
  },
  modeButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text.secondary,
  },
  modeButtonTextActive: {
    color: '#ffffff',
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 40,
  },
  instructionText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: 30,
    textAlign: 'center',
  },
  qrContainer: {
    alignItems: 'center',
    width: '100%',
  },
  qrWrapper: {
    padding: 16,
    backgroundColor: '#ffffff',
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  cardPager: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  pagerButton: {
    padding: 10,
    backgroundColor: colors.background.paper,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border.main,
  },
  privacySelector: {
    flexDirection: 'row',
    backgroundColor: colors.background.paper,
    marginTop: 30,
    borderRadius: 12,
    padding: 4,
    borderWidth: 1,
    borderColor: colors.border.main,
  },
  privacyButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 8,
  },
  privacyButtonActive: {
    backgroundColor: colors.primary[500],
  },
  privacyButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text.secondary,
  },
  privacyButtonTextActive: {
    color: '#ffffff',
  },
  scannerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 20,
    width: '100%',
  },
  scannerHeaderButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    gap: 6,
  },
  scannerHeaderText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  scannerHintText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 20,
    opacity: 0.8,
  },
  cardInfoMini: {
    marginTop: 24,
    alignItems: 'center',
  },
  miniCardName: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text.primary,
  },
  miniCardCompany: {
    fontSize: 14,
    color: colors.text.secondary,
    marginTop: 4,
  },
  nameDropContainer: {
    alignItems: 'center',
    width: '100%',
  },
  animationWrapper: {
    width: 200,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  pulseCircle: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: colors.primary[100],
  },
  phoneIconContainer: {
    zIndex: 2,
  },
  subInstructionText: {
    fontSize: 14,
    color: colors.text.disabled,
    textAlign: 'center',
    paddingHorizontal: 40,
    lineHeight: 20,
  },
  scanContainer: {
    flex: 1,
    width: '100%',
  },
  cameraWrapper: {
    flex: 1,
    width: '100%',
    overflow: 'hidden',
  },
  camera: {
    flex: 1,
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  permissionText: {
    fontSize: 16,
    color: colors.text.secondary,
    marginTop: 20,
    marginBottom: 24,
    textAlign: 'center',
    lineHeight: 24,
  },
  permissionButton: {
    backgroundColor: colors.primary[500],
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 14,
  },
  permissionButtonText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  unfocusedContainer: {
    flex: 1,
  },
  focusedContainer: {
    flexDirection: 'row',
    height: 280,
  },
  focusedSquare: {
    width: 280,
    height: 280,
    backgroundColor: 'transparent',
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderColor: '#ffffff',
    borderWidth: 4,
  },
  topLeft: {
    top: 0,
    left: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    borderTopLeftRadius: 20,
  },
  topRight: {
    top: 0,
    right: 0,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
    borderTopRightRadius: 20,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderRightWidth: 0,
    borderTopWidth: 0,
    borderBottomLeftRadius: 20,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    borderBottomRightRadius: 20,
  },
});

export default ExchangeScreen;
