import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, sizes } from '@/constants';

const CardPreviewScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>CardPreviewScreen</Text>
      <Text style={styles.subtitle}>TODO: Implement this screen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.default,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: sizes.fontSize.xxl,
    fontWeight: 'bold',
    color: colors.text.primary,
  },
  subtitle: {
    fontSize: sizes.fontSize.md,
    color: colors.text.secondary,
    marginTop: sizes.spacing.sm,
  },
});

export default CardPreviewScreen;
