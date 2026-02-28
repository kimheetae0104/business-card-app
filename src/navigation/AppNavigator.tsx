/**
 * Root App Navigator
 * Main navigation container
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { RootStackParamList } from './types';

// Import Drawer Navigator
import DrawerNavigator from './DrawerNavigator';

// Import modal/overlay screens
import CardDetailScreen from '@/screens/CardDetailScreen';
import CardPreviewScreen from '@/screens/CardPreviewScreen';
import OCRResultScreen from '@/screens/OCRResultScreen';
import QRScannerScreen from '@/screens/QRScannerScreen';
import MyCardQRScreen from '@/screens/MyCardQRScreen';
import EditCardScreen from '@/screens/EditCardScreen';
import SettingsScreen from '@/screens/SettingsScreen';
import ExchangeHistoryScreen from '@/screens/ExchangeHistoryScreen';
import ExchangeStatsScreen from '@/screens/ExchangeStatsScreen';

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        {/* Main App with Drawer */}
        <Stack.Screen name="Drawer" component={DrawerNavigator} />

        {/* Modal Screens */}
        <Stack.Group screenOptions={{ presentation: 'modal' }}>
          <Stack.Screen
            name="CardDetail"
            component={CardDetailScreen}
            options={{ headerShown: true, title: 'Card Details' }}
          />

          <Stack.Screen
            name="CardPreview"
            component={CardPreviewScreen}
            options={{ headerShown: true, title: 'New Card' }}
          />

          <Stack.Screen
            name="OCRResult"
            component={OCRResultScreen}
            options={{ headerShown: true, title: 'Edit Details' }}
          />

          <Stack.Screen
            name="QRScanner"
            component={QRScannerScreen}
            options={{ headerShown: true, title: 'Scan QR Code' }}
          />

          <Stack.Screen
            name="MyCardQR"
            component={MyCardQRScreen}
            options={{ headerShown: true, title: 'My QR Code' }}
          />

          <Stack.Screen
            name="EditCard"
            component={EditCardScreen}
            options={{ headerShown: true, title: 'Edit Card' }}
          />

          <Stack.Screen
            name="Settings"
            component={SettingsScreen}
            options={{ headerShown: true, title: 'Settings' }}
          />

          <Stack.Screen
            name="ExchangeHistory"
            component={ExchangeHistoryScreen}
            options={{ headerShown: false, presentation: 'modal' }}
          />

          <Stack.Screen
            name="ExchangeStats"
            component={ExchangeStatsScreen}
            options={{ headerShown: false, presentation: 'modal' }}
          />
        </Stack.Group>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
