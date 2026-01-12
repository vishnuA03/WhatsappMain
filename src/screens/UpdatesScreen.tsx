import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    Image,
    TouchableOpacity,
    SafeAreaView,
    TextInput,
    Alert,
    PermissionsAndroid,
    Platform,
    StyleSheet,
} from 'react-native';

import { launchImageLibrary } from 'react-native-image-picker';
import {
    useNavigation,
    DrawerActions,
    NavigationProp,
} from '@react-navigation/native';

import { styles } from '../styles/update.style';
import Footer from '../components/Footer/Footer';
import { UPDATES_DATA, StatusData } from '../data/update';


type RootNav = NavigationProp<any>;
const UpdatesScreen: React.FC = () => {
const navigation = useNavigation<RootNav>();
    const [searchText, setSearchText] = useState('');
    const [showSearch, setShowSearch] = useState(false);
    const [myStatusImage, setMyStatusImage] = useState<string | null>(null);

    const updates: StatusData[] = UPDATES_DATA ?? [];
    const filteredUpdates = updates.filter(item =>
        item.name.toLowerCase().includes(searchText.toLowerCase())
    );

    const requestGalleryPermission = async () => {
        if (Platform.OS !== 'android') return true;

        try {
            if (Platform.Version >= 33) {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES
                );
                return granted === PermissionsAndroid.RESULTS.GRANTED;
            } else {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE
                );
                return granted === PermissionsAndroid.RESULTS.GRANTED;
            }
        } catch (err) {
            return false;
        }
    };

    /* ===============================
       HANDLERS
    =============================== */
    const toggleSearch = () => {
        setShowSearch(prev => !prev);
        setSearchText('');
    };

    const openDrawer = () => {
        navigation.dispatch(DrawerActions.openDrawer());
    };

    const openGallery = async () => {
        const hasPermission = await requestGalleryPermission();

        if (!hasPermission) {
            Alert.alert(
                'Permission required',
                'Allow gallery access to set your status'
            );
            return;
        }

        launchImageLibrary(
            {
                mediaType: 'photo',
                selectionLimit: 1,
                quality: 0.8,
            },
            response => {
                if (response.didCancel) return;

                if (response.errorCode) {
                    Alert.alert(
                        'Error',
                        response.errorMessage || 'Gallery error'
                    );
                    return;
                }

                if (response.assets?.length) {
                    setMyStatusImage(response.assets[0].uri ?? null);
                }
            }
        );
    };

    /* ===============================
       UI
    =============================== */
    return (
        <SafeAreaView style={styles.container}>
            {/* ================= HEADER ================= */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Updates</Text>

                <View style={styles.headerIcons}>
                    {/* SEARCH */}
                    <TouchableOpacity onPress={toggleSearch}>
                        <Image
                            source={require('../assets/header/s1.png')}
                            style={localStyles.icon}
                            resizeMode="contain"
                        />
                    </TouchableOpacity>

                    {/* DRAWER */}
                    <TouchableOpacity onPress={openDrawer}>
                        <Image
                            source={require('../assets/header/kolan.png')}
                            style={localStyles.icon}
                            resizeMode="contain"
                        />
                    </TouchableOpacity>
                </View>
            </View>

            {/* ================= SEARCH BAR ================= */}
            {showSearch && (
                <View style={localStyles.searchBox}>
                    <TextInput
                        placeholder="Search status"
                        value={searchText}
                        onChangeText={setSearchText}
                        autoFocus
                        style={localStyles.searchInput}
                    />
                </View>
            )}

            {/* ================= BODY ================= */}
            <ScrollView showsVerticalScrollIndicator={false}>
                <Text style={styles.sectionTitle}>Status</Text>

                {/* ================= ADD STATUS ================= */}
                <TouchableOpacity
                    style={styles.statusItem}
                    onPress={openGallery}
                >
                    <View style={styles.avatarContainer}>
                        <Image
                            source={
                                myStatusImage
                                    ? { uri: myStatusImage }
                                    : require('../assets/status/s6.jpg')
                            }
                            style={styles.avatar}
                            resizeMode="cover"
                        />

                        <View style={styles.plusIconContainer}>
                            <Image
                                source={require('../assets/status/plus.png')}
                                style={localStyles.plus}
                            />
                        </View>
                    </View>

                    <View style={styles.textContainer}>
                        <Text style={styles.nameText}>Add status</Text>
                        <Text style={styles.subText}>
                            Disappears after 24 hours
                        </Text>
                    </View>
                </TouchableOpacity>

                <Text style={styles.recentTitle}>Recent updates</Text>

                {/* ================= STATUS LIST ================= */}
                {filteredUpdates.map(item => (
                    <TouchableOpacity
                        key={item.id}
                        style={styles.statusItem}
                    >
                        <View style={styles.avatarContainer}>
                            <Image
                                source={item.image}
                                style={[
                                    styles.avatar,
                                    item.isUnread && styles.statusRing,
                                ]}
                                resizeMode="cover"
                            />
                        </View>

                        <View style={styles.textContainer}>
                            <Text style={styles.nameText}>{item.name}</Text>
                            <Text style={styles.subText}>{item.time}</Text>
                        </View>
                    </TouchableOpacity>
                ))}

                {/* ================= EMPTY STATE ================= */}
                {showSearch && filteredUpdates.length === 0 && (
                    <Text style={localStyles.emptyText}>
                        No results found
                    </Text>
                )}

                <View style={{ height: 120 }} />
            </ScrollView>

            {/* ================= FOOTER ================= */}
            <Footer />
        </SafeAreaView>
    );
};

export default UpdatesScreen;

/* ============================================================
   LOCAL STYLES
============================================================ */
const localStyles = StyleSheet.create({
    icon: {
        width: 24,
        height: 24,
        marginLeft: 15,
    },
    plus: {
        width: 14,
        height: 14,
    },
    searchBox: {
        paddingHorizontal: 16,
        paddingTop: 10,
    },
    searchInput: {
        height: 40,
        borderRadius: 8,
        backgroundColor: '#F0F0F0',
        paddingHorizontal: 12,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 20,
        color: '#999',
    },
});
