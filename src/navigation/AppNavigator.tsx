import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SplashScreen from '../screens/SplashScreen';
import HomeScreen from '../screens/HomeScreen';
import CommunitiesScreen from '../screens/CommunitiesScreen';
import CallScreen from '../screens/CallsScreen';
import HomeDrawerNavigator from './HomeDrawerNavigator';

import FingerprintLockScreen from '../screens/FingerprintLockScreen';
import HiddenChatScreen from '../screens/HiddenChatScreen';

import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>

            {/* SPLASH */}
            <Stack.Screen
                name="Splash"
                component={SplashScreen}
            />

            {/* HOME */}
            <Stack.Screen
                name="Home"
                component={HomeScreen}
            />

            {/* DRAWER (Chats / Updates / Calls / Communities) */}
            <Stack.Screen
                name="Updates"
                component={HomeDrawerNavigator}
            />

            <Stack.Screen
                name="Communities"
                component={CommunitiesScreen}

            />

            <Stack.Screen
                name="Calls"
                component={CallScreen}

            />

            {/* 🔐 LOCKED SCREENS (STACK LEVEL) */}
            <Stack.Screen
                name="FingerprintLock"
                component={FingerprintLockScreen}
            />

            <Stack.Screen
                name="HiddenChat"
                component={HiddenChatScreen}
            />

        </Stack.Navigator>
    );
};

export default AppNavigator;
