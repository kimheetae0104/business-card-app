import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { MyCard, BadgeType, CardTemplate } from '@/types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - 48;
const CARD_HEIGHT = CARD_WIDTH * 0.56; // Standard business card ratio

interface BusinessCardProps {
  card: MyCard;
  onPress?: () => void;
  onDoublePress?: () => void;
  showBadge?: boolean;
  size?: 'small' | 'medium' | 'large';
  style?: object;
}

const getGradientColors = (template: CardTemplate, customColor?: string): string[] => {
  if (template === 'minimalist') {
    return ['#FDFDFD', '#F5F5F5']; // Realistic paper white
  }
  if (template === 'creative') {
    return [customColor || '#3182f6', customColor || '#1b64da'];
  }
  // Professional
  return ['#191f28', '#2d333d'];
};

const getBadgeColor = (badge: BadgeType): string => {
  switch (badge) {
    case 'Work':
      return '#3B82F6';
    case 'Side Project':
      return '#8B5CF6';
    case 'Personal':
      return '#10B981';
    default:
      return '#6B7280';
  }
};

const getTextColor = (template: CardTemplate): { primary: string; secondary: string } => {
  if (template === 'minimalist') {
    return { primary: '#191f28', secondary: '#4e5968' };
  }
  return { primary: '#FFFFFF', secondary: 'rgba(255, 255, 255, 0.7)' };
};

const BusinessCard: React.FC<BusinessCardProps> = ({
  card,
  onPress,
  onDoublePress,
  showBadge = true,
  size = 'large',
  style,
}) => {
  const flipRotation = useSharedValue(0);
  const [isFlipped, setIsFlipped] = React.useState(false);
  const lastPress = React.useRef(0);

  const template = card.template || 'professional';
  const gradientColors = getGradientColors(template, card.backgroundColor);
  const textColor = getTextColor(template);
  const badgeColor = getBadgeColor(card.badge);

  const sizeMultiplier = size === 'small' ? 0.6 : size === 'medium' ? 0.8 : 1;
  const cardWidth = CARD_WIDTH * sizeMultiplier;
  const cardHeight = CARD_HEIGHT * sizeMultiplier;

  const [isRevealedFront, setIsRevealedFront] = React.useState(false);
  const [isRevealedBack, setIsRevealedBack] = React.useState(false);

  const handlePress = () => {
    const time = new Date().getTime();
    if (time - lastPress.current < 300) {
      // Double tap: Always toggle flip
      const targetRotation = isFlipped ? 0 : 180;
      flipRotation.value = withTiming(targetRotation, { duration: 500 });
      setIsFlipped(!isFlipped);
    } else {
      // Single tap
      if (!isFlipped) {
        // Front interactions
        if (!isRevealedFront) {
          setIsRevealedFront(true);
        } else {
          // Flip to back
          flipRotation.value = withTiming(180, { duration: 500 });
          setIsFlipped(true);
        }
      } else {
        if (!isRevealedBack) {
          setIsRevealedBack(true);
        } else {
          // If already revealed on back, single tap flips back to front
          flipRotation.value = withTiming(0, { duration: 500 });
          setIsFlipped(false);
        }
      }
    }
    if (onPress) onPress();
    lastPress.current = time;
  };

  const frontAnimatedStyle = useAnimatedStyle(() => {
    const spin = interpolate(flipRotation.value, [0, 180], [0, 180]);
    return {
      transform: [
        { perspective: 1000 },
        { rotateY: `${spin}deg` },
      ],
    };
  });

  const backAnimatedStyle = useAnimatedStyle(() => {
    const spin = interpolate(flipRotation.value, [0, 180], [180, 360]);
    return {
      transform: [
        { perspective: 1000 },
        { rotateY: `${spin}deg` },
      ],
    };
  });

  const CardFront = () => (
    <LinearGradient
      colors={gradientColors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[
        styles.card,
        {
          width: cardWidth,
          height: cardHeight,
        },
        template === 'minimalist' && styles.cardMinimalist,
      ]}
    >
      <LinearGradient
        colors={['rgba(255,255,255,0.05)', 'rgba(255,255,255,0)', 'rgba(0,0,0,0.02)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.cardEdge} />
      {showBadge && (
        <View style={[styles.badge, { backgroundColor: badgeColor }]}>
          <Text style={styles.badgeText}>{card.badge}</Text>
        </View>
      )}

      <View style={styles.content}>
        <View style={styles.topSection}>
          <View style={styles.brandRow}>
            {card.frontImage ? (
              <Image source={{ uri: card.frontImage }} style={styles.avatar} />
            ) : (
              <View style={[styles.avatarPlaceholder, { backgroundColor: badgeColor }]}>
                <Text style={styles.avatarText}>
                  {card.name.charAt(0).toUpperCase()}
                </Text>
              </View>
            )}
            <View style={styles.brandInfo}>
              <Text style={[styles.company, { color: textColor.primary }]} numberOfLines={1}>
                {card.company}
              </Text>
              {template === 'professional' && <View style={[styles.accentLine, { backgroundColor: textColor.secondary }]} />}
            </View>
          </View>
        </View>

        <View style={styles.middleSection}>
          <View style={styles.nameContainer}>
            <Text
              style={[
                styles.name,
                { color: textColor.primary },
                size === 'small' && styles.nameSmall,
              ]}
            >
              {card.name}
            </Text>
            <Text
              style={[
                styles.position,
                { color: textColor.secondary },
                size === 'small' && styles.positionSmall,
              ]}
            >
              {card.position}
            </Text>

            {!isRevealedFront && (
              <BlurView
                intensity={80}
                tint={template === 'minimalist' ? 'light' : 'dark'}
                style={styles.blurOverlayHalf}
              />
            )}
          </View>
        </View>

        <View style={styles.bottomSection}>
          <View style={styles.contactContainer}>
            {!isRevealedFront && (
              <BlurView
                intensity={80}
                tint={template === 'minimalist' ? 'light' : 'dark'}
                style={styles.blurOverlay}
              >
                <View style={styles.unlockButton}>
                  <Ionicons name="lock-closed" size={14} color={textColor.primary} />
                  <Text style={[styles.unlockText, { color: textColor.primary }]}>터치해서 확인</Text>
                </View>
              </BlurView>
            )}

            <View style={styles.contactRow}>
              {card.email && (
                <View style={styles.contactItem}>
                  <Text style={[styles.contactLabel, { color: textColor.secondary }]}>E.</Text>
                  <Text style={[styles.contactText, { color: textColor.secondary }]} numberOfLines={1}>
                    {card.email}
                  </Text>
                </View>
              )}
              {card.phone && (
                <View style={styles.contactItem}>
                  <Text style={[styles.contactLabel, { color: textColor.secondary }]}>M.</Text>
                  <Text style={[styles.contactText, { color: textColor.secondary }]} numberOfLines={1}>
                    {card.phone}
                  </Text>
                </View>
              )}
            </View>
          </View>

          <View style={styles.footerBrand}>
            <Ionicons
              name="qr-code-outline"
              size={16}
              color={template === 'minimalist' ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)'}
            />
          </View>
        </View>
      </View>
    </LinearGradient>
  );

  const CardBack = () => (
    <LinearGradient
      colors={gradientColors}
      start={{ x: 1, y: 1 }}
      end={{ x: 0, y: 0 }}
      style={[
        styles.card,
        styles.cardBack,
        {
          width: cardWidth,
          height: cardHeight,
        },
        template === 'minimalist' && styles.cardMinimalist,
      ]}
    >
      <View style={styles.content}>
        <View style={styles.backCenter}>
          <View style={[styles.backLogoCircle, { backgroundColor: 'rgba(255,255,255,0.15)' }]}>
            <Text style={[styles.backLogoText, { color: textColor.primary }]}>
              {card.company.charAt(0).toUpperCase()}
            </Text>
          </View>
          <Text style={[styles.backCompanyName, { color: textColor.primary }]}>
            {card.company}
          </Text>
          <View style={styles.backDivider} />
          <Text style={[styles.backSlogan, { color: textColor.secondary }]}>
            Professional Networking Solution
          </Text>

          {!isRevealedBack && (
            <BlurView
              intensity={90}
              tint={template === 'minimalist' ? 'light' : 'dark'}
              style={styles.blurOverlay}
            >
              <View style={styles.unlockButton}>
                <Ionicons name="lock-closed" size={14} color={textColor.primary} />
                <Text style={[styles.unlockText, { color: textColor.primary }]}>터치해서 확인</Text>
              </View>
            </BlurView>
          )}
        </View>

        <View style={styles.backFooterRow}>
          <Ionicons name="qr-code-outline" size={24} color={textColor.secondary} />
          <TouchableOpacity
            style={styles.memoTag}
            onPress={() => {
              if (isRevealedBack && onDoublePress) {
                onDoublePress();
              }
            }}
          >
            <Ionicons name="create-outline" size={12} color={textColor.secondary} />
            <Text style={[styles.memoTagText, { color: textColor.secondary }]}>메모</Text>
          </TouchableOpacity>
        </View>
      </View>
    </LinearGradient>
  );

  return (
    <View style={[styles.cardContainer, { width: cardWidth, height: cardHeight }, style]}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={handlePress}
        style={StyleSheet.absoluteFill}
      >
        <Animated.View style={[StyleSheet.absoluteFill, frontAnimatedStyle, { backfaceVisibility: 'hidden' }]}>
          <CardFront />
        </Animated.View>
        <Animated.View style={[StyleSheet.absoluteFill, backAnimatedStyle, { backfaceVisibility: 'hidden' }]}>
          <CardBack />
        </Animated.View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.14,
    shadowRadius: 32,
    elevation: 10,
  },
  card: {
    borderRadius: 24,
    padding: 24,
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'center',
  },
  cardBack: {
    backgroundColor: '#000',
  },
  cardMinimalist: {
    backgroundColor: '#FFFFFF',
    borderWidth: 0.5,
    borderColor: 'rgba(0,0,0,0.08)',
  },
  cardEdge: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.12)',
    borderRightWidth: 0,
    borderBottomWidth: 0,
  },
  badge: {
    position: 'absolute',
    top: 24,
    right: 24,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
    zIndex: 10,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  brandInfo: {
    gap: 4,
  },
  accentLine: {
    width: 24,
    height: 2,
    marginTop: 2,
    opacity: 0.3,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  avatarPlaceholder: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },
  company: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: -0.2,
    opacity: 0.9,
  },
  middleSection: {
    marginTop: 10,
    marginBottom: 20,
  },
  name: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.8,
  },
  nameSmall: {
    fontSize: 18,
  },
  position: {
    fontSize: 13,
    fontWeight: '500',
    marginTop: 4,
    opacity: 0.7,
    letterSpacing: 0.2,
  },
  positionSmall: {
    fontSize: 10,
  },
  bottomSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  contactContainer: {
    flex: 1,
    position: 'relative',
    minHeight: 40,
    justifyContent: 'flex-end',
  },
  contactRow: {
    gap: 2,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  contactLabel: {
    fontSize: 10,
    fontWeight: '800',
    width: 14,
    opacity: 0.5,
  },
  contactText: {
    fontSize: 11,
    fontWeight: '500',
    flex: 1,
    opacity: 0.8,
  },
  footerBrand: {
    opacity: 0.5,
    paddingBottom: 2,
  },
  blurOverlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
  },
  unlockButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: 'rgba(0,0,0,0.05)',
    borderRadius: 20,
  },
  unlockText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  backHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  backTitle: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  memoContainer: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
    padding: 12,
  },
  memoText: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
  },
  backFooter: {
    marginTop: 12,
    alignItems: 'flex-end',
  },
  backFooterText: {
    fontSize: 10,
    fontWeight: '600',
    opacity: 0.6,
  },
  nameContainer: {
    position: 'relative',
    padding: 2,
    borderRadius: 8,
    overflow: 'hidden',
  },
  blurOverlayHalf: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 20,
    borderRadius: 8,
  },
  backCenter: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  backLogoCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  backLogoText: {
    fontSize: 28,
    fontWeight: '900',
  },
  backCompanyName: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  backDivider: {
    width: 30,
    height: 2,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginVertical: 10,
  },
  backSlogan: {
    fontSize: 10,
    fontWeight: '600',
    opacity: 0.7,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  backFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    opacity: 0.5,
  },
  memoTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  memoTagText: {
    fontSize: 10,
    fontWeight: '700',
  },
});

export default BusinessCard;
