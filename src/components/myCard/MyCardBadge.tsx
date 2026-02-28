/**
 * MyCard Badge Component
 * Floating badge that appears on My Card to distinguish it from regular cards
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BadgeType, BADGE_COLORS } from '@/types';

interface MyCardBadgeProps {
  badgeType: BadgeType;
  customText?: string;
}

const MyCardBadge: React.FC<MyCardBadgeProps> = ({ badgeType, customText }) => {
  const colors = BADGE_COLORS[badgeType];
  const displayText = customText || badgeType;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.text, { color: colors.text }]}>
        {displayText.toUpperCase()}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  text: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});

export default MyCardBadge;
