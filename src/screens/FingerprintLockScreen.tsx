import React, { useEffect } from 'react';
import { View, Text, Alert } from 'react-native';
import ReactNativeBiometrics from 'react-native-biometrics';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { RootStackParamList } from '../navigation/types';

type FingerprintNavProp = NativeStackNavigationProp<
    RootStackParamList,
    'FingerprintLock'
>;


const rnBiometrics = new ReactNativeBiometrics();

const FingerprintLockScreen: React.FC = () => {
    const navigation = useNavigation<FingerprintNavProp>();

    useEffect(() => {
        authenticate();
    }, []);

    const authenticate = async () => {
        try {
            const { available } = await rnBiometrics.isSensorAvailable();

            if (!available) {
                Alert.alert('Error', 'Biometric authentication not available');
                navigation.goBack();
                return;
            }

            const result = await rnBiometrics.simplePrompt({
                promptMessage: 'Unlock hidden chats',
                cancelButtonText: 'Cancel',
            });

            if (result.success) {
                navigation.replace('HiddenChat');
            } else {
                navigation.goBack();
            }
        } catch (error) {
            navigation.goBack();
        }
    };

    return (
        <View
            style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: '#000',
            }}
        >
            <Text style={{ color: '#fff', fontSize: 16 }}>
                Touch fingerprint sensor to unlock
            </Text>
        </View>
    );
};

export default FingerprintLockScreen;
