import React from 'react';
import { SafeAreaView, Text } from 'react-native';

const StatusPrivacyScreen: React.FC = () => {
    return (
        <SafeAreaView style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: 20 }}>Status Privacy</Text>
        </SafeAreaView>
    );
};

export default StatusPrivacyScreen; // ✅ MUST be default
