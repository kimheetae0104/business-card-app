/**
 * Scan Stack Navigator
 * Handles card scanning screens
 */

import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { ScanStackParamList } from '../types';

// Screens (placeholder imports)
import ScanScreen from '@/screens/ScanScreen';
import OCRResultScreen from '@/screens/OCRResultScreen';

const Stack = createStackNavigator<ScanStackParamList>();

const ScanStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
      }}
    >
      <Stack.Screen
        name="Scan"
        component={ScanScreen}
        options={{ title: 'Scan Business Card' }}
      />

      <Stack.Screen
        name="OCRResult"
        component={OCRResultScreen}
        options={{ title: 'Edit Card Details' }}
      />
    </Stack.Navigator>
  );
};

export default ScanStack;
