import React from 'react';
import { SafeAreaView, Text } from 'react-native';

const SettingsScreen: React.FC = () => {
    return (
        <SafeAreaView style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: 20 }}>Settings</Text>
        </SafeAreaView>
    );
};

export default SettingsScreen; // ✅ MUST be default
