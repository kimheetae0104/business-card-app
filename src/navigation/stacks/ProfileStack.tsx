/**
 * Profile Stack Navigator
 * Handles user profile and settings screens
 */

import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { ProfileStackParamList } from '../types';

// Screens (placeholder imports)
import ProfileScreen from '@/screens/ProfileScreen';
import MyCardsScreen from '@/screens/MyCardsScreen';
import EditCardScreen from '@/screens/EditCardScreen';
import SettingsScreen from '@/screens/SettingsScreen';

const Stack = createStackNavigator<ProfileStackParamList>();

const ProfileStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
      }}
    >
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Profile' }}
      />

      <Stack.Screen
        name="MyCards"
        component={MyCardsScreen}
        options={{ title: 'My Business Cards' }}
      />

      <Stack.Screen
        name="EditCard"
        component={EditCardScreen}
        options={{ title: 'Edit Card' }}
      />

      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: 'Settings' }}
      />
    </Stack.Navigator>
  );
};

export default ProfileStack;
