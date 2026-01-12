

// // // import React, { useState } from 'react';
// // // import {
// // //     View,
// // //     Image,
// // //     Modal,
// // //     TouchableOpacity,
// // //     Text,
// // // } from 'react-native';

// // // import { useNavigation } from '@react-navigation/native';
// // // import { NativeStackNavigationProp } from '@react-navigation/native-stack';
// // // import { RootStackParamList } from '../navigation/types';
// // // import { headerStyles } from '../styles/header.styles';

// // // const Header: React.FC = () => {
// // //     const [visible, setVisible] = useState(false);

// // //     const navigation =
// // //         useNavigation<NativeStackNavigationProp<RootStackParamList>>();

// // //     return (
// // //         <>
// // //             <View style={headerStyles.container}>
// // //                 {/* LEFT */}
// // //                 <View style={headerStyles.leftContainer}>
// // //                     <Image
// // //                         source={require('../assets/header/tittle.png')}
// // //                         style={headerStyles.logo}
// // //                     />
// // //                 </View>

// // //                 {/* RIGHT */}
// // //                 <View style={headerStyles.rightContainer}>
// // //                     {/* QR ICON */}
// // //                     <TouchableOpacity onPress={() => setVisible(true)}>
// // //                         <Image
// // //                             source={require('../assets/header/qr.png')}
// // //                             style={headerStyles.qrIcon}
// // //                         />
// // //                     </TouchableOpacity>

// // //                     {/* CAMERA ICON (UPDATED) */}

// // //                     <Image
// // //                         source={require('../assets/header/camera.png')}
// // //                         style={headerStyles.cameraIcon}
// // //                     />


// // //                     {/* THREE DOT ICON */}
// // //                     <Image
// // //                         source={require('../assets/header/kolan.png')}
// // //                         style={headerStyles.icon}
// // //                     />
// // //                 </View>
// // //             </View>

// // //             {/* QR MODAL */}
// // //             <Modal visible={visible} transparent animationType="fade">
// // //                 <View
// // //                     style={{
// // //                         flex: 1,
// // //                         backgroundColor: 'rgba(0,0,0,0.6)',
// // //                         justifyContent: 'center',
// // //                         alignItems: 'center',
// // //                     }}
// // //                 >
// // //                     <View
// // //                         style={{
// // //                             backgroundColor: '#fff',
// // //                             padding: 20,
// // //                             borderRadius: 10,
// // //                             alignItems: 'center',
// // //                         }}
// // //                     >
// // //                         <Text style={{ fontSize: 16, fontWeight: '600' }}>
// // //                             QR Code
// // //                         </Text>

// // //                         <Image
// // //                             source={require('../assets/header/qr4.jpeg')}
// // //                             style={{ width: 200, height: 200, marginVertical: 15 }}
// // //                         />

// // //                         <TouchableOpacity onPress={() => setVisible(false)}>
// // //                             <Text style={{ color: 'blue' }}>Close</Text>
// // //                         </TouchableOpacity>
// // //                     </View>
// // //                 </View>
// // //             </Modal>
// // //         </>
// // //     );
// // // };

// // // export default Header;


// // import React, { useState } from 'react';
// // import {
// //     View,
// //     Image,
// //     Modal,
// //     TouchableOpacity,
// //     Text,
// // } from 'react-native';

// // import { useNavigation, DrawerActions } from '@react-navigation/native';
// // import { NativeStackNavigationProp } from '@react-navigation/native-stack';
// // import { RootStackParamList } from '../navigation/types';
// // import { headerStyles } from '../styles/header.styles';

// // const Header: React.FC = () => {
// //     const [visible, setVisible] = useState(false);

// //     const navigation =
// //         useNavigation<NativeStackNavigationProp<RootStackParamList>>();

// //     return (
// //         <>
// //             <View style={headerStyles.container}>
// //                 {/* LEFT */}
// //                 <View style={headerStyles.leftContainer}>
// //                     <Image
// //                         source={require('../assets/header/tittle.png')}
// //                         style={headerStyles.logo}
// //                     />
// //                 </View>

// //                 {/* RIGHT */}
// //                 <View style={headerStyles.rightContainer}>
// //                     {/* QR ICON */}
// //                     <TouchableOpacity onPress={() => setVisible(true)}>
// //                         <Image
// //                             source={require('../assets/header/qr.png')}
// //                             style={headerStyles.qrIcon}
// //                         />
// //                     </TouchableOpacity>

// //                     {/* CAMERA ICON */}
// //                     <Image
// //                         source={require('../assets/header/camera.png')}
// //                         style={headerStyles.cameraIcon}
// //                     />

// //                     {/* THREE DOT ICON → OPEN DRAWER */}
// //                     <TouchableOpacity
// //                         onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
// //                     >
// //                         <Image
// //                             source={require('../assets/header/kolan.png')}
// //                             style={headerStyles.icon}
// //                         />
// //                     </TouchableOpacity>
// //                 </View>
// //             </View>

// //             {/* QR MODAL */}
// //             <Modal visible={visible} transparent animationType="fade">
// //                 <View
// //                     style={{
// //                         flex: 1,
// //                         backgroundColor: 'rgba(0,0,0,0.6)',
// //                         justifyContent: 'center',
// //                         alignItems: 'center',
// //                     }}
// //                 >
// //                     <View
// //                         style={{
// //                             backgroundColor: '#fff',
// //                             padding: 20,
// //                             borderRadius: 10,
// //                             alignItems: 'center',
// //                         }}
// //                     >
// //                         <Text style={{ fontSize: 16, fontWeight: '600' }}>
// //                             QR Code
// //                         </Text>

// //                         <Image
// //                             source={require('../assets/header/qr4.jpeg')}
// //                             style={{ width: 200, height: 200, marginVertical: 15 }}
// //                         />

// //                         <TouchableOpacity onPress={() => setVisible(false)}>
// //                             <Text style={{ color: 'blue' }}>Close</Text>
// //                         </TouchableOpacity>
// //                     </View>
// //                 </View>
// //             </Modal>
// //         </>
// //     );
// // };

// // export default Header;


// // import React, { useState } from 'react';
// // import {
// //     View,
// //     Image,
// //     Modal,
// //     TouchableOpacity,
// //     Text,
// // } from 'react-native';

// // import { useNavigation, DrawerActions } from '@react-navigation/native';
// // import { DrawerNavigationProp } from '@react-navigation/drawer';

// // import { headerStyles } from '../styles/header.styles';
// // import { HomeDrawerParamList } from '../navigation/HomeDrawerNavigator';

// // const Header: React.FC = () => {
// //     const [visible, setVisible] = useState(false);

// //     const navigation =
// //         useNavigation<DrawerNavigationProp<HomeDrawerParamList>>();

// //     return (
// //         <>
// //             <View style={headerStyles.container}>
// //                 {/* LEFT */}
// //                 <View style={headerStyles.leftContainer}>
// //                     <Image
// //                         source={require('../assets/header/tittle.png')}
// //                         style={headerStyles.logo}
// //                     />
// //                 </View>

// //                 {/* RIGHT */}
// //                 <View style={headerStyles.rightContainer}>
// //                     {/* QR ICON */}
// //                     <TouchableOpacity onPress={() => setVisible(true)}>
// //                         <Image
// //                             source={require('../assets/header/qr.png')}
// //                             style={headerStyles.qrIcon}
// //                         />
// //                     </TouchableOpacity>

// //                     {/* CAMERA ICON */}
// //                     <Image
// //                         source={require('../assets/header/camera.png')}
// //                         style={headerStyles.cameraIcon}
// //                     />

// //                     {/* THREE DOT ICON → OPEN DRAWER */}
// //                     <TouchableOpacity
// //                         onPress={() =>
// //                             navigation.dispatch(DrawerActions.openDrawer())
// //                         }
// //                     >
// //                         <Image
// //                             source={require('../assets/header/kolan.png')}
// //                             style={headerStyles.icon}
// //                         />
// //                     </TouchableOpacity>
// //                 </View>
// //             </View>

// //             {/* QR MODAL */}
// //             <Modal visible={visible} transparent animationType="fade">
// //                 <View
// //                     style={{
// //                         flex: 1,
// //                         backgroundColor: 'rgba(0,0,0,0.6)',
// //                         justifyContent: 'center',
// //                         alignItems: 'center',
// //                     }}
// //                 >
// //                     <View
// //                         style={{
// //                             backgroundColor: '#fff',
// //                             padding: 20,
// //                             borderRadius: 10,
// //                             alignItems: 'center',
// //                         }}
// //                     >
// //                         <Text style={{ fontSize: 16, fontWeight: '600' }}>
// //                             QR Code
// //                         </Text>

// //                         <Image
// //                             source={require('../assets/header/qr4.jpeg')}
// //                             style={{ width: 200, height: 200, marginVertical: 15 }}
// //                         />

// //                         <TouchableOpacity onPress={() => setVisible(false)}>
// //                             <Text style={{ color: 'blue' }}>Close</Text>
// //                         </TouchableOpacity>
// //                     </View>
// //                 </View>
// //             </Modal>
// //         </>
// //     );
// // };

// // export default Header;





// // import React, { useState } from 'react';
// // import {
// //     View,
// //     Image,
// //     Modal,
// //     TouchableOpacity,
// //     Text,
// //     Alert,
// // } from 'react-native';

// // import { useNavigation, DrawerActions } from '@react-navigation/native';
// // import { DrawerNavigationProp } from '@react-navigation/drawer';
// // import { launchCamera } from 'react-native-image-picker';

// // import { headerStyles } from '../styles/header.styles';
// // import { HomeDrawerParamList } from '../navigation/HomeDrawerNavigator';

// // const Header: React.FC = () => {
// //     const [visible, setVisible] = useState(false);

// //     const navigation =
// //         useNavigation<DrawerNavigationProp<HomeDrawerParamList>>();

// //     /* ================= CAMERA HANDLER ================= */
// //     const openCamera = () => {
// //         launchCamera(
// //             {
// //                 mediaType: 'photo',
// //                 cameraType: 'back',
// //                 saveToPhotos: true,
// //             },
// //             response => {
// //                 if (response.didCancel) return;

// //                 if (response.errorCode) {
// //                     Alert.alert(
// //                         'Camera Error',
// //                         response.errorMessage || 'Unable to open camera'
// //                     );
// //                     return;
// //                 }

// //                 if (response.assets && response.assets.length > 0) {
// //                     // You can navigate or store image here if needed
// //                     console.log('Captured Image URI:', response.assets[0].uri);
// //                 }
// //             }
// //         );
// //     };
// //     /* ================================================== */

// //     return (
// //         <>
// //             <View style={headerStyles.container}>
// //                 {/* LEFT */}
// //                 <View style={headerStyles.leftContainer}>
// //                     <Image
// //                         source={require('../assets/header/tittle.png')}
// //                         style={headerStyles.logo}
// //                     />
// //                 </View>

// //                 {/* RIGHT */}
// //                 <View style={headerStyles.rightContainer}>
// //                     {/* QR ICON */}
// //                     <TouchableOpacity onPress={() => setVisible(true)}>
// //                         <Image
// //                             source={require('../assets/header/qr.png')}
// //                             style={headerStyles.qrIcon}
// //                         />
// //                     </TouchableOpacity>

// //                     {/* CAMERA ICON → OPEN CAMERA */}
// //                     <TouchableOpacity
// //                         onPress={openCamera}
// //                         hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
// //                     >
// //                         <Image
// //                             source={require('../assets/header/camera.png')}
// //                             style={headerStyles.cameraIcon}
// //                         />
// //                     </TouchableOpacity>


// //                     {/* THREE DOT → DRAWER */}
// //                     <TouchableOpacity
// //                         onPress={() =>
// //                             navigation.dispatch(DrawerActions.openDrawer())
// //                         }
// //                     >
// //                         <Image
// //                             source={require('../assets/header/kolan.png')}
// //                             style={headerStyles.icon}
// //                         />
// //                     </TouchableOpacity>
// //                 </View>
// //             </View>

// //             {/* QR MODAL */}
// //             <Modal visible={visible} transparent animationType="fade">
// //                 <View
// //                     style={{
// //                         flex: 1,
// //                         backgroundColor: 'rgba(0,0,0,0.6)',
// //                         justifyContent: 'center',
// //                         alignItems: 'center',
// //                     }}
// //                 >
// //                     <View
// //                         style={{
// //                             backgroundColor: '#fff',
// //                             padding: 20,
// //                             borderRadius: 10,
// //                             alignItems: 'center',
// //                         }}
// //                     >
// //                         <Text style={{ fontSize: 16, fontWeight: '600' }}>
// //                             QR Code
// //                         </Text>

// //                         <Image
// //                             source={require('../assets/header/qr4.jpeg')}
// //                             style={{
// //                                 width: 200,
// //                                 height: 200,
// //                                 marginVertical: 15,
// //                             }}
// //                         />

// //                         <TouchableOpacity onPress={() => setVisible(false)}>
// //                             <Text style={{ color: 'blue' }}>Close</Text>
// //                         </TouchableOpacity>
// //                     </View>
// //                 </View>
// //             </Modal>
// //         </>
// //     );
// // };

// // export default Header;

// import React, { useState } from 'react';
// import {
//     View,
//     Image,
//     Modal,
//     TouchableOpacity,
//     Text,
//     Alert,
// } from 'react-native';

// import {
//     useNavigation,
//     DrawerActions,
//     CompositeNavigationProp,
// } from '@react-navigation/native';

// import { DrawerNavigationProp } from '@react-navigation/drawer';
// import { NativeStackNavigationProp } from '@react-navigation/native-stack';


// import { launchCamera } from 'react-native-image-picker';

// import { headerStyles } from '../styles/header.styles';
// import { HomeDrawerParamList } from '../navigation/HomeDrawerNavigator';
// import { RootStackParamList } from '../navigation/types';

// /* 🔑 COMPOSITE NAVIGATION TYPE */
// type HeaderNavigationProp = CompositeNavigationProp<
//     DrawerNavigationProp<HomeDrawerParamList>,
//     NativeStackNavigationProp<RootStackParamList>
// >;


// const Header: React.FC = () => {
//     const [visible, setVisible] = useState(false);

//     const navigation = useNavigation<HeaderNavigationProp>();

//     const openCamera = () => {
//         launchCamera(
//             {
//                 mediaType: 'photo',
//                 cameraType: 'back',
//                 saveToPhotos: true,
//             },
//             response => {
//                 if (response.didCancel) return;

//                 if (response.errorCode) {
//                     Alert.alert(
//                         'Camera Error',
//                         response.errorMessage || 'Unable to open camera'
//                     );
//                     return;
//                 }

//                 if (response.assets?.length) {
//                     console.log(response.assets[0].uri);
//                 }
//             }
//         );
//     };

//     return (
//         <>
//             <View style={headerStyles.container}>
//                 {/* LEFT → TITLE CLICK (FINGERPRINT) */}
//                 <TouchableOpacity
//                     style={headerStyles.leftContainer}
//                     onPress={() => navigation.navigate('FingerprintLock')}
//                 >
//                     <Image
//                         source={require('../assets/header/tittle.png')}
//                         style={headerStyles.logo}
//                     />
//                 </TouchableOpacity>

//                 {/* RIGHT */}
//                 <View style={headerStyles.rightContainer}>
//                     <TouchableOpacity onPress={() => setVisible(true)}>
//                         <Image
//                             source={require('../assets/header/qr.png')}
//                             style={headerStyles.qrIcon}
//                         />
//                     </TouchableOpacity>

//                     <TouchableOpacity onPress={openCamera}>
//                         <Image
//                             source={require('../assets/header/camera.png')}
//                             style={headerStyles.cameraIcon}
//                         />
//                     </TouchableOpacity>

//                     <TouchableOpacity
//                         onPress={() =>
//                             navigation.dispatch(DrawerActions.openDrawer())
//                         }
//                     >
//                         <Image
//                             source={require('../assets/header/kolan.png')}
//                             style={headerStyles.icon}
//                         />
//                     </TouchableOpacity>
//                 </View>
//             </View>

//             {/* QR MODAL */}
//             <Modal visible={visible} transparent animationType="fade">
//                 <View
//                     style={{
//                         flex: 1,
//                         backgroundColor: 'rgba(0,0,0,0.6)',
//                         justifyContent: 'center',
//                         alignItems: 'center',
//                     }}
//                 >
//                     <View
//                         style={{
//                             backgroundColor: '#fff',
//                             padding: 20,
//                             borderRadius: 10,
//                             alignItems: 'center',
//                         }}
//                     >
//                         <Text style={{ fontSize: 16, fontWeight: '600' }}>
//                             QR Code
//                         </Text>

//                         <Image
//                             source={require('../assets/header/qr4.jpeg')}
//                             style={{
//                                 width: 200,
//                                 height: 200,
//                                 marginVertical: 15,
//                             }}
//                         />

//                         <TouchableOpacity onPress={() => setVisible(false)}>
//                             <Text style={{ color: 'blue' }}>Close</Text>
//                         </TouchableOpacity>
//                     </View>
//                 </View>
//             </Modal>
//         </>
//     );
// };

// export default Header;


import React, { useState } from 'react';
import {
    View,
    Image,
    Modal,
    TouchableOpacity,
    Text,
    Alert,
    PermissionsAndroid,
    Platform,
} from 'react-native';

import {
    useNavigation,
    DrawerActions,
    CompositeNavigationProp,
} from '@react-navigation/native';

import { DrawerNavigationProp } from '@react-navigation/drawer';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { launchCamera } from 'react-native-image-picker';

import { headerStyles } from '../styles/header.styles';
import { HomeDrawerParamList } from '../navigation/HomeDrawerNavigator';
import { RootStackParamList } from '../navigation/types';

/* Navigation Type */
type HeaderNavigationProp = CompositeNavigationProp<
    DrawerNavigationProp<HomeDrawerParamList>,
    NativeStackNavigationProp<RootStackParamList>
>;

const Header: React.FC = () => {
    const [visible, setVisible] = useState(false);
    const navigation = useNavigation<HeaderNavigationProp>();

    /* Ask Camera Permission */
    const requestCameraPermission = async () => {
        if (Platform.OS !== 'android') return true;

        const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.CAMERA,
            {
                title: 'Camera Permission',
                message: 'App needs access to your camera',
                buttonPositive: 'OK',
                buttonNegative: 'Cancel',
            }
        );

        return granted === PermissionsAndroid.RESULTS.GRANTED;
    };

    /* Open Camera */
    const openCamera = async () => {
        const hasPermission = await requestCameraPermission();

        if (!hasPermission) {
            Alert.alert('Permission Denied', 'Camera permission is required');
            return;
        }

        launchCamera(
            {
                mediaType: 'photo',
                cameraType: 'back',
                saveToPhotos: true,
            },
            response => {
                if (response.didCancel) return;

                if (response.errorCode) {
                    Alert.alert(
                        'Camera Error',
                        response.errorMessage || 'Unable to open camera'
                    );
                    return;
                }

                if (response.assets?.length) {
                    console.log('Photo URI:', response.assets[0].uri);
                }
            }
        );
    };

    return (
        <>
            <View style={headerStyles.container}>
                {/* LEFT */}
                <TouchableOpacity
                    style={headerStyles.leftContainer}
                    onPress={() => navigation.navigate('FingerprintLock')}
                >
                    <Image
                        source={require('../assets/header/tittle.png')}
                        style={headerStyles.logo}
                    />
                </TouchableOpacity>

                {/* RIGHT */}
                <View style={headerStyles.rightContainer}>
                    <TouchableOpacity onPress={() => setVisible(true)}>
                        <Image
                            source={require('../assets/header/qr.png')}
                            style={headerStyles.qrIcon}
                        />
                    </TouchableOpacity>

                    <TouchableOpacity onPress={openCamera}>
                        <Image
                            source={require('../assets/header/camera.png')}
                            style={headerStyles.cameraIcon}
                        />
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() =>
                            navigation.dispatch(DrawerActions.openDrawer())
                        }
                    >
                        <Image
                            source={require('../assets/header/kolan.png')}
                            style={headerStyles.icon}
                        />
                    </TouchableOpacity>
                </View>
            </View>

            {/* QR MODAL */}
            <Modal visible={visible} transparent animationType="fade">
                <View
                    style={{
                        flex: 1,
                        backgroundColor: 'rgba(0,0,0,0.6)',
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}
                >
                    <View
                        style={{
                            backgroundColor: '#fff',
                            padding: 20,
                            borderRadius: 10,
                            alignItems: 'center',
                        }}
                    >
                        <Text style={{ fontSize: 16, fontWeight: '600' }}>
                            QR Code
                        </Text>

                        <Image
                            source={require('../assets/header/qr4.jpeg')}
                            style={{ width: 200, height: 200, marginVertical: 15 }}
                        />

                        <TouchableOpacity onPress={() => setVisible(false)}>
                            <Text style={{ color: 'blue' }}>Close</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </>
    );
};

export default Header;
