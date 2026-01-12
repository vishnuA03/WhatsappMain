// // src/screens/CommunitiesScreen.tsx
// import React, { useState } from 'react';
// import {
//     View,
//     Text,
//     FlatList,
//     TouchableOpacity,
//     ScrollView,
//     Image,
//     Modal,
//     TextInput,
// } from 'react-native';

// import { launchCamera, launchImageLibrary } from 'react-native-image-picker';

// import { styles } from '../styles/Communities.style';
// import { COMMUNITIES_DATA, Community, Group } from '../data/communities';
// import Footer from '../components/Footer/Footer';

// const icons = {
//     bullhorn: require('../assets/community/bullhorn.png'),
// };

// const CommunitiesScreen: React.FC = () => {
//     const [modalVisible, setModalVisible] = useState(false);
//     const [communityName, setCommunityName] = useState('');
//     const [communityImage, setCommunityImage] = useState<any>(null);

//     // 🔑 STATE for communities list
//     const [communities, setCommunities] =
//         useState<Community[]>(COMMUNITIES_DATA);

//     const openCamera = () => {
//         launchCamera({ mediaType: 'photo', quality: 0.8 }, (res) => {
//             if (res.didCancel || res.errorCode) return;
//             setCommunityImage(res.assets?.[0]);
//         });
//     };

//     const openGallery = () => {
//         launchImageLibrary({ mediaType: 'photo', quality: 0.8 }, (res) => {
//             if (res.didCancel || res.errorCode) return;
//             setCommunityImage(res.assets?.[0]);
//         });
//     };

//     const createCommunity = () => {
//         if (!communityName.trim()) return;

//         const newCommunity: Community = {
//             id: Date.now().toString(),
//             title: communityName,
//             image: communityImage
//                 ? { uri: communityImage.uri }
//                 : require('../assets/community/p1.jpg'),
//             groups: [
//                 {
//                     id: 'announcement',
//                     name: 'Announcements',
//                     lastMessage: 'Community created',
//                     date: new Date().toLocaleDateString(),
//                     isAnnouncement: true,
//                 },
//             ],
//         };

//         setCommunities((prev) => [newCommunity, ...prev]);

//         setCommunityName('');
//         setCommunityImage(null);
//         setModalVisible(false);
//     };

//     const renderGroup = (group: Group) => (
//         <TouchableOpacity key={group.id} style={styles.groupRow}>
//             <View style={styles.iconPlaceholder}>
//                 <Image source={icons.bullhorn} style={{ width: 24, height: 24 }} />
//             </View>

//             <View style={styles.groupTextContainer}>
//                 <View style={styles.groupNameRow}>
//                     <Text style={styles.groupName}>{group.name}</Text>
//                     <Text style={styles.dateText}>{group.date}</Text>
//                 </View>
//                 <Text style={styles.lastMessage}>{group.lastMessage}</Text>
//             </View>
//         </TouchableOpacity>
//     );

//     const renderCommunity = ({ item }: { item: Community }) => (
//         <View style={styles.communityContainer}>
//             <TouchableOpacity style={styles.communityHeader}>
//                 <Image
//                     source={item.image}
//                     style={styles.communityProfileImage}
//                 />
//                 <Text style={styles.communityTitle}>{item.title}</Text>
//             </TouchableOpacity>

//             {item.groups.map(renderGroup)}
//         </View>
//     );

//     return (
//         <View style={styles.container}>
//             {/* HEADER */}
//             <View style={styles.header}>
//                 <Text style={styles.headerTitle}>Communities</Text>
//             </View>

//             {/* CONTENT */}
//             <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
//                 {/* NEW COMMUNITY */}
//                 <TouchableOpacity
//                     style={styles.newCommunityRow}
//                     onPress={() => setModalVisible(true)}
//                 >
//                     <Image
//                         source={require('../assets/community/p1.jpg')}
//                         style={styles.communityProfileImage}
//                     />
//                     <Text style={[styles.communityTitle, { fontWeight: '500' }]}>
//                         New community
//                     </Text>
//                 </TouchableOpacity>

//                 <FlatList
//                     data={communities}
//                     renderItem={renderCommunity}
//                     keyExtractor={(item) => item.id}
//                     scrollEnabled={false}
//                 />
//             </ScrollView>

//             {/* MODAL */}
//             <Modal transparent visible={modalVisible} animationType="slide">
//                 <View
//                     style={{
//                         flex: 1,
//                         backgroundColor: 'rgba(0,0,0,0.5)',
//                         justifyContent: 'center',
//                     }}
//                 >
//                     <View
//                         style={{
//                             backgroundColor: '#fff',
//                             margin: 20,
//                             borderRadius: 12,
//                             padding: 20,
//                         }}
//                     >
//                         <Text
//                             style={{
//                                 fontSize: 18,
//                                 fontWeight: '600',
//                                 marginBottom: 16,
//                             }}
//                         >
//                             Create Community
//                         </Text>

//                         {/* IMAGE */}
//                         <View style={{ alignItems: 'center', marginBottom: 20 }}>
//                             <Image
//                                 source={
//                                     communityImage
//                                         ? { uri: communityImage.uri }
//                                         : require('../assets/community/p1.jpg')
//                                 }
//                                 style={{
//                                     width: 90,
//                                     height: 90,
//                                     borderRadius: 45,
//                                 }}
//                             />

//                             <View style={{ flexDirection: 'row', marginTop: 10 }}>
//                                 <TouchableOpacity onPress={openCamera}>
//                                     <Text style={{ marginRight: 20, color: '#0a7cff' }}>
//                                         Camera
//                                     </Text>
//                                 </TouchableOpacity>
//                                 <TouchableOpacity onPress={openGallery}>
//                                     <Text style={{ color: '#0a7cff' }}>
//                                         Gallery
//                                     </Text>
//                                 </TouchableOpacity>
//                             </View>
//                         </View>

//                         {/* NAME */}
//                         <TextInput
//                             placeholder="Community name"
//                             value={communityName}
//                             onChangeText={setCommunityName}
//                             style={{
//                                 borderBottomWidth: 1,
//                                 borderColor: '#ccc',
//                                 paddingVertical: 8,
//                                 marginBottom: 24,
//                             }}
//                         />

//                         {/* ACTIONS */}
//                         <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
//                             <TouchableOpacity
//                                 onPress={() => setModalVisible(false)}
//                             >
//                                 <Text style={{ marginRight: 20, color: '#667781' }}>
//                                     Cancel
//                                 </Text>
//                             </TouchableOpacity>

//                             <TouchableOpacity onPress={createCommunity}>
//                                 <Text style={{ color: '#0a7cff', fontWeight: '600' }}>
//                                     Create
//                                 </Text>
//                             </TouchableOpacity>
//                         </View>
//                     </View>
//                 </View>
//             </Modal>

//             <Footer />
//         </View>
//     );
// };

// export default CommunitiesScreen;
// src/screens/CommunitiesScreen.tsx
import React, { useState } from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    ScrollView,
    Image,
    Modal,
    TextInput,
} from 'react-native';

import { launchCamera, launchImageLibrary } from 'react-native-image-picker';

import { styles } from '../styles/Communities.style';
import { COMMUNITIES_DATA, Community, Group } from '../data/communities';
import Footer from '../components/Footer/Footer';

const icons = {
    bullhorn: require('../assets/community/bullhorn.png'),
};

const formatDate = () => {
    const d = new Date();
    return `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1)
        .toString()
        .padStart(2, '0')}/${d.getFullYear().toString().slice(-2)}`;
};

const CommunitiesScreen: React.FC = () => {
    const [modalVisible, setModalVisible] = useState(false);
    const [communityName, setCommunityName] = useState('');
    const [communityImage, setCommunityImage] = useState<any>(null);
    const [communities, setCommunities] =
        useState<Community[]>(COMMUNITIES_DATA);

    const openCamera = () => {
        launchCamera({ mediaType: 'photo', quality: 0.8 }, (res) => {
            if (res.didCancel || res.errorCode) return;
            setCommunityImage(res.assets?.[0]);
        });
    };

    const openGallery = () => {
        launchImageLibrary({ mediaType: 'photo', quality: 0.8 }, (res) => {
            if (res.didCancel || res.errorCode) return;
            setCommunityImage(res.assets?.[0]);
        });
    };

    const createCommunity = () => {
        if (!communityName.trim()) return;

        const today = formatDate();

        const newCommunity: Community = {
            id: Date.now().toString(),
            title: communityName.trim(),
            image: communityImage
                ? { uri: communityImage.uri }
                : require('../assets/community/p1.jpg'),
            groups: [
                {
                    id: 'announcement',
                    name: 'Announcements',
                    lastMessage: 'Community created',
                    date: today,
                    isAnnouncement: true,
                },
            ],
        };

        setCommunities((prev) => [newCommunity, ...prev]);

        setCommunityName('');
        setCommunityImage(null);
        setModalVisible(false);
    };

    const renderGroup = (group: Group) => (
        <TouchableOpacity key={group.id} style={styles.groupRow}>
            <View style={styles.iconPlaceholder}>
                <Image source={icons.bullhorn} style={{ width: 24, height: 24 }} />
            </View>

            <View style={styles.groupTextContainer}>
                <View style={styles.groupNameRow}>
                    <Text style={styles.groupName}>{group.name}</Text>
                    <Text style={styles.dateText}>{group.date}</Text>
                </View>
                <Text style={styles.lastMessage}>{group.lastMessage}</Text>
            </View>
        </TouchableOpacity>
    );

    const renderCommunity = ({ item }: { item: Community }) => (
        <View style={styles.communityContainer}>
            <TouchableOpacity style={styles.communityHeader}>
                <Image
                    source={item.image}
                    style={styles.communityProfileImage}
                />
                <View>
                    <Text style={styles.communityTitle}>{item.title}</Text>
                    <Text style={{ fontSize: 12, color: '#8696a0', marginTop: 2 }}>
                        Created on {item.groups[0]?.date}
                    </Text>
                </View>
            </TouchableOpacity>

            {item.groups.map(renderGroup)}
        </View>
    );

    return (
        <View style={styles.container}>
            {/* HEADER */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Communities</Text>
            </View>

            {/* CONTENT */}
            <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
                {/* NEW COMMUNITY */}
                <TouchableOpacity
                    style={styles.newCommunityRow}
                    onPress={() => setModalVisible(true)}
                >
                    <Image
                        source={require('../assets/community/p1.jpg')}
                        style={styles.communityProfileImage}
                    />
                    <Text style={[styles.communityTitle, { fontWeight: '500' }]}>
                        New community
                    </Text>
                </TouchableOpacity>

                <FlatList
                    data={communities}
                    renderItem={renderCommunity}
                    keyExtractor={(item) => item.id}
                    scrollEnabled={false}
                />
            </ScrollView>

            {/* CREATE COMMUNITY MODAL */}
            <Modal transparent visible={modalVisible} animationType="slide">
                <View
                    style={{
                        flex: 1,
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        justifyContent: 'center',
                    }}
                >
                    <View
                        style={{
                            backgroundColor: '#fff',
                            margin: 20,
                            borderRadius: 12,
                            padding: 20,
                        }}
                    >
                        <Text style={{ fontSize: 20, fontWeight: '600' }}>
                            Create community
                        </Text>

                        <Text
                            style={{
                                fontSize: 13,
                                color: '#667781',
                                marginVertical: 10,
                            }}
                        >
                            Bring people together with shared interests.
                        </Text>

                        {/* IMAGE */}
                        <View style={{ alignItems: 'center', marginVertical: 20 }}>
                            <Image
                                source={
                                    communityImage
                                        ? { uri: communityImage.uri }
                                        : require('../assets/community/p1.jpg')
                                }
                                style={{
                                    width: 90,
                                    height: 90,
                                    borderRadius: 45,
                                }}
                            />

                            <View style={{ flexDirection: 'row', marginTop: 10 }}>
                                <TouchableOpacity onPress={openCamera}>
                                    <Text style={{ marginRight: 20, color: '#0a7cff' }}>
                                        Camera
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={openGallery}>
                                    <Text style={{ color: '#0a7cff' }}>
                                        Gallery
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* NAME INPUT */}
                        <TextInput
                            placeholder="Community name"
                            value={communityName}
                            onChangeText={setCommunityName}
                            maxLength={50}
                            style={{
                                borderBottomWidth: 1,
                                borderColor: '#ccc',
                                paddingVertical: 8,
                                marginBottom: 24,
                            }}
                        />

                        {/* ACTIONS */}
                        <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
                            <TouchableOpacity onPress={() => setModalVisible(false)}>
                                <Text style={{ marginRight: 20, color: '#667781' }}>
                                    Cancel
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={createCommunity}
                                disabled={!communityName.trim()}
                            >
                                <Text
                                    style={{
                                        color: communityName.trim()
                                            ? '#0a7cff'
                                            : '#aaa',
                                        fontWeight: '600',
                                    }}
                                >
                                    Create
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            <Footer />
        </View>
    );
};

export default CommunitiesScreen;
