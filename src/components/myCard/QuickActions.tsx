/**
 * Quick Actions Component
 * Floating action buttons for My Card (Share, Edit, Preview, Stats)
 */

import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, sizes } from '@/constants';

interface QuickActionsProps {
  onShare: () => void;
  onEdit: () => void;
  onPreview: () => void;
  onStats: () => void;
}

const QuickActions: React.FC<QuickActionsProps> = ({
  onShare,
  onEdit,
  onPreview,
  onStats,
}) => {
  return (
    <View style={styles.container}>
      <ActionButton
        icon="share-social-outline"
        label="Share"
        onPress={onShare}
        color={colors.primary[600]}
      />
      <ActionButton
        icon="create-outline"
        label="Edit"
        onPress={onEdit}
        color={colors.slate[600]}
      />
      <ActionButton
        icon="eye-outline"
        label="Preview"
        onPress={onPreview}
        color={colors.slate[600]}
      />
      <ActionButton
        icon="stats-chart-outline"
        label="Stats"
        onPress={onStats}
        color={colors.secondary[600]}
      />
    </View>
  );
};

interface ActionButtonProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
  color: string;
}

const ActionButton: React.FC<ActionButtonProps> = ({
  icon,
  label,
  onPress,
  color,
}) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <View style={[styles.iconContainer, { backgroundColor: color }]}>
        <Ionicons name={icon} size={20} color="#ffffff" />
      </View>
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: sizes.spacing.md,
    paddingHorizontal: sizes.spacing.sm,
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: sizes.spacing.xs,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  label: {
    fontSize: sizes.fontSize.xs,
    color: colors.text.secondary,
    fontWeight: '500',
  },
});

export default QuickActions;
