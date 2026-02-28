/**
 * Drawer Navigator
 * Sidebar navigation for the app
 */

import React from 'react';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { View, Text, StyleSheet } from 'react-native';
import { DrawerParamList } from './types';
import TabNavigator from './TabNavigator';
import { colors } from '@/constants';
import ExchangeHistoryScreen from '@/screens/ExchangeHistoryScreen';
import ExchangeStatsScreen from '@/screens/ExchangeStatsScreen';
import SettingsScreen from '@/screens/SettingsScreen';

const Drawer = createDrawerNavigator<DrawerParamList>();

const CustomDrawerContent = (props: any) => {
    return (
        <DrawerContentScrollView {...props} contentContainerStyle={styles.drawerContent}>
            <View style={styles.header}>
                <View style={styles.profileContainer}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>K</Text>
                    </View>
                    <View style={styles.userInfo}>
                        <Text style={styles.userName}>김토스</Text>
                        <Text style={styles.userEmail}>toss.kim@toss.im</Text>
                    </View>
                </View>
            </View>

            <View style={styles.drawerItemsContainer}>
                <DrawerItemList {...props} />
            </View>

            <View style={styles.footer}>
                <Text style={styles.versionText}>버전 1.0.0</Text>
            </View>
        </DrawerContentScrollView>
    );
};

const DrawerNavigator = () => {
    return (
        <Drawer.Navigator
            drawerContent={(props) => <CustomDrawerContent {...props} />}
            screenOptions={{
                headerShown: false,
                drawerActiveTintColor: colors.primary[500],
                drawerInactiveTintColor: colors.secondary[500],
                drawerLabelStyle: {
                    fontSize: 15,
                    fontWeight: '600',
                    marginLeft: -10,
                },
                drawerItemStyle: {
                    borderRadius: 12,
                    paddingHorizontal: 8,
                    marginVertical: 4,
                },
                drawerStyle: {
                    width: 280,
                    backgroundColor: '#ffffff',
                },
            }}
        >
            <Drawer.Screen
                name="Home"
                component={TabNavigator}
                options={{
                    drawerLabel: '홈',
                    drawerIcon: ({ color, size }) => (
                        <Ionicons name="home" size={size} color={color} />
                    ),
                }}
            />
            <Drawer.Screen
                name="ExchangeHistory"
                component={ExchangeHistoryScreen}
                options={{
                    drawerLabel: '교환 기록',
                    drawerIcon: ({ color, size }) => (
                        <Ionicons name="time" size={size} color={color} />
                    ),
                }}
            />
            <Drawer.Screen
                name="ExchangeStats"
                component={ExchangeStatsScreen}
                options={{
                    drawerLabel: '내 통계',
                    drawerIcon: ({ color, size }) => (
                        <Ionicons name="stats-chart" size={size} color={color} />
                    ),
                }}
            />
            <Drawer.Screen
                name="Settings"
                component={SettingsScreen}
                options={{
                    drawerLabel: '설정',
                    drawerIcon: ({ color, size }) => (
                        <Ionicons name="settings" size={size} color={color} />
                    ),
                }}
            />
        </Drawer.Navigator>
    );
};

const styles = StyleSheet.create({
    drawerContent: {
        flex: 1,
    },
    header: {
        padding: 24,
        paddingTop: 40,
        backgroundColor: colors.background.paper,
        borderBottomWidth: 1,
        borderBottomColor: colors.border.light,
    },
    profileContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: colors.primary[500],
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    avatarText: {
        color: '#ffffff',
        fontSize: 20,
        fontWeight: 'bold',
    },
    userInfo: {
        flex: 1,
    },
    userName: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.text.primary,
    },
    userEmail: {
        fontSize: 13,
        color: colors.text.secondary,
        marginTop: 2,
    },
    drawerItemsContainer: {
        flex: 1,
        paddingTop: 12,
        paddingHorizontal: 12,
    },
    footer: {
        padding: 24,
        borderTopWidth: 1,
        borderTopColor: colors.border.light,
        alignItems: 'center',
    },
    versionText: {
        fontSize: 12,
        color: colors.text.disabled,
    },
});

export default DrawerNavigator;
