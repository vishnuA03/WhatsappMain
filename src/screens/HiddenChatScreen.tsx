import React from 'react';
import { View, Text } from 'react-native';

const HiddenChatScreen = () => {
    return (
        <View
            style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
            }}
        >
            <Text style={{ fontSize: 22 }}>Hello World</Text>
        </View>
    );
};

export default HiddenChatScreen;
