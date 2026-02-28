/**
 * Navigation Type Definitions
 * Ensures type-safe navigation throughout the app
 */

import { NavigatorScreenParams } from '@react-navigation/native';
import { StackScreenProps } from '@react-navigation/stack';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { BusinessCard, CardShareData } from '@/types';

/**
 * Drawer Navigator
 */
export type DrawerParamList = {
  Home: NavigatorScreenParams<TabParamList>;
  ExchangeHistory: undefined;
  ExchangeStats: undefined;
  Settings: undefined;
};

/**
 * Root Stack Navigator
 */
export type RootStackParamList = {
  Drawer: NavigatorScreenParams<DrawerParamList>;
  CardDetail: { cardId: string };
  CardPreview: { cardData: CardShareData };
  OCRResult: { imageUri: string; ocrData: Partial<BusinessCard> };
  QRScanner: undefined;
  MyCardQR: { cardId: string };
  EditCard: { cardId?: string; isMyCard?: boolean };
  Settings: undefined;
  ExchangeHistory: undefined;
  ExchangeStats: undefined;
};

/**
 * Bottom Tab Navigator
 */
export type TabParamList = {
  WalletTab: NavigatorScreenParams<WalletStackParamList>;
  ScanTab: NavigatorScreenParams<ScanStackParamList>;
  ExchangeTab: NavigatorScreenParams<ExchangeStackParamList>;
  ProfileTab: NavigatorScreenParams<ProfileStackParamList>;
};

/**
 * Wallet Stack
 */
export type WalletStackParamList = {
  Wallet: undefined;
  CardDetail: { cardId: string };
};

/**
 * Scan Stack
 */
export type ScanStackParamList = {
  Scan: undefined;
  OCRResult: { imageUri: string; ocrData: Partial<BusinessCard> };
};

/**
 * Exchange Stack
 */
export type ExchangeStackParamList = {
  Exchange: undefined;
  QRScanner: undefined;
  MyCardQR: { cardId: string };
};

/**
 * Profile Stack
 */
export type ProfileStackParamList = {
  Profile: undefined;
  MyCards: undefined;
  EditCard: { cardId?: string; isMyCard?: boolean };
  Settings: undefined;
};

/**
 * Screen Props Types
 */

// Root Stack
export type RootStackScreenProps<T extends keyof RootStackParamList> =
  StackScreenProps<RootStackParamList, T>;

// Tab
export type TabScreenProps<T extends keyof TabParamList> =
  BottomTabScreenProps<TabParamList, T>;

// Wallet Stack
export type WalletStackScreenProps<T extends keyof WalletStackParamList> =
  StackScreenProps<WalletStackParamList, T>;

// Scan Stack
export type ScanStackScreenProps<T extends keyof ScanStackParamList> =
  StackScreenProps<ScanStackParamList, T>;

// Exchange Stack
export type ExchangeStackScreenProps<T extends keyof ExchangeStackParamList> =
  StackScreenProps<ExchangeStackParamList, T>;

// Profile Stack
export type ProfileStackScreenProps<T extends keyof ProfileStackParamList> =
  StackScreenProps<ProfileStackParamList, T>;

// Drawer
export type DrawerStackScreenProps<T extends keyof DrawerParamList> =
  DrawerScreenProps<DrawerParamList, T>;

/**
 * Type helpers for navigation
 */
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList { }
  }
}
