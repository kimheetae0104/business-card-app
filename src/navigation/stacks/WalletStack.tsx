/**
 * Wallet Stack Navigator
 * Handles wallet-related screens
 */

import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { WalletStackParamList } from '../types';

// Screens (placeholder imports - will be created)
import WalletScreen from '@/screens/WalletScreen';
import CardDetailScreen from '@/screens/CardDetailScreen';

const Stack = createStackNavigator<WalletStackParamList>();

const WalletStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="Wallet"
        component={WalletScreen}
        options={{ title: 'My Cards' }}
      />

      <Stack.Screen
        name="CardDetail"
        component={CardDetailScreen}
        options={{ title: 'Card Details' }}
      />
    </Stack.Navigator>
  );
};

export default WalletStack;
