/**
 * My Card Section Component
 * Premium 3D Carousel (Rolling) Animation for Business Cards
 */

import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Animated,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { MyCard } from '@/types';
import { colors } from '@/constants';
import BusinessCard from '../cards/BusinessCard';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const ITEM_WIDTH = SCREEN_WIDTH * 0.76;
const ITEM_SPACING = (SCREEN_WIDTH - ITEM_WIDTH) / 2;

interface MyCardSectionProps {
  myCards: MyCard[];
  scrollY: Animated.Value;
  onPreview: (card: MyCard) => void;
  onDoublePress?: (card: MyCard) => void;
  onCreateNew?: () => void;
}

const MyCardSection: React.FC<MyCardSectionProps> = ({
  myCards,
  scrollY,
  onPreview,
  onDoublePress,
  onCreateNew,
}) => {
  const scrollX = useRef(new Animated.Value(0)).current;

  // Sync scrollY logic if needed, or just acknowledge it
  React.useEffect(() => {
    // Component is now active in the rolling layout
  }, [scrollY]);

  if (myCards.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <LinearGradient
          colors={['#667EEA', '#764BA2']}
          style={styles.emptyCard}
        >
          <Text style={styles.emptyTitle}>첫 명함을 만들어보세요</Text>
          <TouchableOpacity style={styles.createButton} onPress={onCreateNew}>
            <Text style={styles.createButtonText}>명함 만들기</Text>
          </TouchableOpacity>
        </LinearGradient>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>내 명함</Text>
          <Text style={styles.headerSubtitle}>옆으로 밀어서 교체하기</Text>
        </View>
        <TouchableOpacity onPress={onCreateNew}>
          <Ionicons name="add-circle" size={32} color={colors.primary[500]} />
        </TouchableOpacity>
      </View>

      {/* Rolling Carousel Area */}
      <Animated.FlatList
        data={myCards}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={ITEM_WIDTH}
        decelerationRate="fast"
        contentContainerStyle={{
          paddingHorizontal: ITEM_SPACING,
          paddingVertical: 20,
        }}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: true }
        )}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => {
          const inputRange = [
            (index - 1) * ITEM_WIDTH,
            index * ITEM_WIDTH,
            (index + 1) * ITEM_WIDTH,
          ];

          const scale = scrollX.interpolate({
            inputRange,
            outputRange: [0.88, 1, 0.88],
            extrapolate: 'clamp',
          });

          const opacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.6, 1, 0.6],
            extrapolate: 'clamp',
          });

          const rotate = scrollX.interpolate({
            inputRange,
            outputRange: ['-4deg', '0deg', '4deg'],
            extrapolate: 'clamp',
          });

          return (
            <Animated.View
              style={[
                styles.itemWrapper,
                {
                  opacity,
                  transform: [{ scale }, { rotateY: rotate }],
                },
              ]}
            >
              <BusinessCard
                card={item}
                onDoublePress={() => onDoublePress?.(item)}
                size="large"
                style={styles.cardShadow}
              />
            </Animated.View>
          );
        }}
      />

      {/* Scroll Indicator */}
      <View style={styles.indicatorRow}>
        {myCards.map((_, i) => {
          const inputRange = [
            (i - 1) * ITEM_WIDTH,
            i * ITEM_WIDTH,
            (i + 1) * ITEM_WIDTH,
          ];
          const dotWidth = scrollX.interpolate({
            inputRange,
            outputRange: [6, 18, 6],
            extrapolate: 'clamp',
          });
          const dotOpacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.3, 1, 0.3],
            extrapolate: 'clamp',
          });

          return (
            <Animated.View
              key={i}
              style={[
                styles.dot,
                { width: dotWidth, opacity: dotOpacity }
              ]}
            />
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    backgroundColor: colors.background.default,
  },
  header: {
    paddingHorizontal: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: colors.text.primary,
    letterSpacing: -1,
  },
  headerSubtitle: {
    fontSize: 14,
    color: colors.text.secondary,
    fontWeight: '500',
  },
  itemWrapper: {
    width: ITEM_WIDTH,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardShadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  indicatorRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
  },
  dot: {
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary[500],
  },
  emptyContainer: {
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  emptyCard: {
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 20,
  },
  createButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  createButtonText: {
    color: colors.primary[500],
    fontWeight: '700',
  },
});

export default MyCardSection;
