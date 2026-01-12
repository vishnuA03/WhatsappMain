import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { DrawerContentComponentProps } from '@react-navigation/drawer';

import UpdatesScreen from '../screens/UpdatesScreen';
import SettingsScreen from '../screens/SettingsScreen';
import StatusPrivacyScreen from '../screens/StatusPrivacyScreen';

export type HomeDrawerParamList = {
  UpdatesMain: undefined;
  Settings: undefined;
  StatusPrivacy: undefined;
};

const Drawer = createDrawerNavigator<HomeDrawerParamList>();

/* ---------------- CUSTOM DRAWER UI ---------------- */
const CustomDrawer = ({ navigation }: DrawerContentComponentProps) => {
  return (
    <View style={styles.drawerWrapper}>
      <TouchableOpacity
        style={styles.drawerItem}
        onPress={() => navigation.navigate('Settings')}
      >
        <Text style={styles.drawerText}>Settings</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.drawerItem}
        onPress={() => navigation.navigate('StatusPrivacy')}
      >
        <Text style={styles.drawerText}>Status Privacy</Text>
      </TouchableOpacity>
    </View>
  );
};
/* -------------------------------------------------- */

const HomeDrawerNavigator: React.FC = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerPosition: 'right',
        drawerType: 'front',
        overlayColor: 'transparent',
        drawerStyle: {
          backgroundColor: 'transparent',
          width: '100%',
        },
      }}
      drawerContent={(props) => <CustomDrawer {...props} />}
    >
      {/* MAIN SCREEN */}
      <Drawer.Screen name="UpdatesMain" component={UpdatesScreen} />

      {/* HIDDEN ROUTES (for navigation only) */}
      <Drawer.Screen name="Settings" component={SettingsScreen} />
      <Drawer.Screen
        name="StatusPrivacy"
        component={StatusPrivacyScreen}
      />
    </Drawer.Navigator>
  );
};

export default HomeDrawerNavigator;

/* ---------------- STYLES ---------------- */
const styles = StyleSheet.create({
  drawerWrapper: {
    position: 'absolute',
    top: 60, // below header
    right: 12,
    width: 180,
    backgroundColor: '#FFF',
    borderRadius: 10,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  drawerItem: {
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  drawerText: {
    fontSize: 16,
    color: '#000',
  },
});
