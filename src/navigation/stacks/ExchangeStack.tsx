/**
 * Exchange Stack Navigator
 * Handles QR code exchange screens
 */

import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { ExchangeStackParamList } from '../types';

// Screens (placeholder imports)
import ExchangeScreen from '@/screens/ExchangeScreen';

const Stack = createStackNavigator<ExchangeStackParamList>();

const ExchangeStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="Exchange"
        component={ExchangeScreen}
        options={{ title: '명함 교환' }}
      />
    </Stack.Navigator>
  );
};

export default ExchangeStack;
