import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Image,
    Modal,
    ActivityIndicator,
    Platform,
} from "react-native";
import { AnimatedCircularProgress } from "react-native-circular-progress";
import Icon from "react-native-vector-icons/Ionicons";
import { windowHeight, windowWidth } from "../../../Utils/Constants/Constants";
import CustomProgressPopup from "../../../Components/CustomProgressPopup/CustomProgressPopup";
import { Alert, Linking } from 'react-native';
import Share from 'react-native-share';
import RNFS from 'react-native-fs';


const addImageUrl = "https://edusuitepk.b-cdn.net/wp-content/uploads/2021/04/Suggestions-to-Boost-Education-System.jpg";
const title = "This is Title";
const description = "This is Lorem Espum Description.This is Lorem Espum Description.This is Lorem Espum Description."



export default function AddDetailsView({ navigation, route }) {

    const [progressPopup, setProgressPopup] = useState(false);
    const { item } = route.params;
    const [imageLoading, setImageLoading] = useState(true);


    const src = item?.generatedImageUrl || '';
    let imageUri = '';


    if (src.startsWith('http')) {
        imageUri = src;
    } else if (src.startsWith('data:image')) {
        imageUri = src;
    } else if (src) {
        imageUri = `data:image/png;base64,${src}`; // raw base64 -> add prefix
    }





    // Share Using Linking | If the app is installed it will redirect to the app otherwise it will open in browser.
    const handleAddPosting = () => {
        shareOnFacebook(imageUri)
    }




    const ensureDir = async (dir) => {
        const exists = await RNFS.exists(dir);
        if (!exists) await RNFS.mkdir(dir);
    };

    const getLocalPngInCache = async (src) => {
        if (!src) throw new Error('No image source');

        const dir = `${RNFS.CachesDirectoryPath}/images`;
        await ensureDir(dir);
        const out = `${dir}/techbloom_${Date.now()}.png`;

        if (src.startsWith('http')) {
            const { promise } = RNFS.downloadFile({ fromUrl: src, toFile: out });
            await promise;
            return out; // raw path for RNShare; will add file:// when passing to Share
        }

        // base64
        let b64 = src;
        if (src.startsWith('data:image')) b64 = src.split(',')[1] || '';
        await RNFS.writeFile(out, b64, 'base64');
        return out;
    };

    const shareOnFacebook = async (rawSrc) => {
        try {
            if (Platform.OS !== 'android') {
                Alert.alert('Note', 'This no-SDK approach is Android-only.');
                return;
            }

            const localPath = await getLocalPngInCache(rawSrc);
            const fileUrl = 'file://' + localPath;

            // 1) Try explicit Facebook single-share
            //    - useInternalStorage helps RNShare expose a content:// URI via its FileProvider
            //    - DO NOT pass quote/hashtag/message (FB ignores/blocks prefill for Feed)
            try {
                await Share.shareSingle({
                    social: Social.FACEBOOK_STORIE,
                    url: fileUrl,
                    type: 'image/png',
                    useInternalStorage: true,
                    filename: 'techbloom_ad', // hint for temp file name
                    failOnCancel: false,
                });
                return;
            } catch (e) {
                // If user cancels or FB doesn’t accept the intent, continue to fallback
            }

            // 2) Fallback: generic chooser (often shows Facebook with the image pre-attached)
            await Share.open({
                urls: [fileUrl],            // send as array (ACTION_SEND_MULTIPLE often behaves better)
                type: 'image/*',
                failOnCancel: false,
                // showAppsToView: true,     // optional; can help on some devices
                // excludedActivityTypes: [],// optional; exclude others if you want to nudge FB
            });
        } catch (err) {
            Alert.alert('Share failed', err?.message || 'Could not share image.');
        }
    };





    // const getLocalImagePath = async (src) => {
    //     if (!src) throw new Error('No image source');

    //     const cachePath = `${RNFS.CachesDirectoryPath}/techbloom_${Date.now()}.png`;

    //     if (src.startsWith('http')) {
    //         const { promise } = RNFS.downloadFile({ fromUrl: src, toFile: cachePath });
    //         await promise; // throws if fails
    //         return `file://${cachePath}`;
    //     }

    //     // base64: strip data URI prefix if present
    //     let b64 = src;
    //     if (src.startsWith('data:image')) {
    //         b64 = src.split(',')[1] || '';
    //     }
    //     await RNFS.writeFile(cachePath, b64, 'base64');
    //     return `file://${cachePath}`;
    // };

    // const shareOnFacebook = async (rawSrc) => {
    //     try {
    //         const localPath = await getLocalImagePath(rawSrc);

    //         // Open Facebook composer with image
    //         await Share.shareSingle({
    //             social: Share.Social.FACEBOOK,
    //             url: localPath,      // local file path
    //             type: 'image/png',
    //             failOnCancel: false,
    //             filename: 'techbloom_ad',
    //         });
    //     } catch (e) {
    //         // Fallback: generic Android share sheet (user can pick Facebook manually)
    //         try {
    //             await Share.open({
    //                 url: rawSrc?.startsWith('http') ? rawSrc : (await getLocalImagePath(rawSrc)),
    //                 type: 'image/png',
    //                 failOnCancel: false,
    //             });
    //         } catch (err) {
    //             Alert.alert('Share failed', err?.message || 'Could not share image.');
    //         }
    //     }
    // };


    return (
        <View style={styles.container}>

            {imageLoading && (
                <View style={{ width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center', position: 'absolute', zIndex: 99, borderWidth: 1 }}>

                    <CustomProgressPopup
                        title={"Please Wait, Image is loading..."}
                    />
                </View>


            )}


            <View style={[styles.dailyScoreCard, { marginTop: 50 }]}>
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={styles.cardTitle}>Details View</Text>
                    <Text style={styles.cardSubtitle}>Please review the Add Details</Text>
                </View>
            </View>

            <View style={{ padding: 10, marginTop: 5 }}>



                <View style={{ marginTop: 10 }}>
                    <View style={[styles.card, { justifyContent: 'center' }]}>

                        <Image
                            style={{ width: '100%', alignSelf: 'center', height: 300 }}
                            resizeMode="contain"
                            source={imageUri ? { uri: imageUri } : require("../../../Assets/images/dummyAdd.jpg")}
                            onLoadStart={() => setImageLoading(true)}
                            onLoadEnd={() => setImageLoading(false)}
                        />


                        {/* Channel Name */}
                        <Text style={[styles.channelName, { marginTop: 20 }]}>Title : {item.title}</Text>
                        <Text style={[styles.channelName, { marginTop: 0 }]}>Domain : {item.domain} </Text>
                        <Text style={[styles.channelCategory, { textAlign: 'justify', marginTop: 0, lineHeight: 20 }]}>Description : {item.description}</Text>

                        {/* Watch Now Button */}
                        <TouchableOpacity
                            onPress={handleAddPosting}
                            style={styles.watchButton}>
                            <Text style={styles.watchText}>Share your add to facebook</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>



            <Modal visible={progressPopup} animationType="slide" transparent>
                <CustomProgressPopup
                    title={"Please wait your add is posting"}
                />
            </Modal>

        </View>


    );
}


// Design Handling
const styles = StyleSheet.create({
    /** ✅ PAGE BACKGROUND */
    container: {
        flex: 1,
        backgroundColor: '#1C1C1E',
        paddingHorizontal: 10,
        paddingTop: 10,
    },

    /** ✅ CATEGORY FILTER COMPACT */
    categoriesRow: {
        paddingVertical: 4, // Less height
    },
    categoryChip: {
        height: 32, // fixed like web
        minWidth: 70,
        backgroundColor: '#2C2C2E',
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 12,
        borderRadius: 16,
        marginRight: 8,
    },
    categoryChipActive: {
        backgroundColor: "gray",
    },
    categoryText: {
        fontSize: 13,
        color: "white",
    },
    categoryTextActive: {
        color: "#fff",
        fontWeight: "bold",
    },

    /** ✅ CHANNEL CARD CLEAN UI */
    card: {
        width: "100%",
        // solid blue
        borderRadius: 10,
        padding: 10,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: 'gray'
    },

    /** ✅ LIVE Badge */
    liveBadge: {
        position: "absolute",
        top: 8,
        right: 8,
        backgroundColor: "red",
        paddingHorizontal: 6,
        paddingVertical: 3,
        borderRadius: 8,
    },

    /** ✅ Channel info text */
    channelName: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#fff",
        marginBottom: 4,
    },
    channelCategory: {
        fontSize: 12,
        color: "#e0e0e0",
        marginBottom: 10,
    },

    /** ✅ Viewers + Rating Row */
    infoRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 10,
    },
    infoItem: {
        flexDirection: "row",
        alignItems: "center",
    },
    infoText: {
        fontSize: 11,
        color: "#fff",
        marginLeft: 4,
    },

    /** ✅ Watch Now Button */
    watchButton: {
        marginTop: 6,
        backgroundColor: "#0056b3",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 6,
        borderRadius: 6,
    },
    watchText: {
        color: "#fff",
        fontSize: 13,
        marginLeft: 4,
        fontWeight: "500",
    },
    dailyScoreCard: {
        backgroundColor: '#2C2C2E',
        borderRadius: 15,
        borderWidth: 1,
        borderColor: 'gray',
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        marginTop: 25,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'white',

    },
    cardSubtitle: {
        fontSize: 14,
        color: 'white',
        marginTop: 5,
    },
    progressText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'white',
    },
    sectionTitle: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '500',
        marginTop: 30,
        marginBottom: 10,
    },
    popupContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    popup: {
        backgroundColor: '#2C2C2E',
        width: '80%',
        maxHeight: '80%',
        borderRadius: 15,
        padding: 40,
        elevation: 50,
        borderColor: 'gray',
        borderWidth: 1
    },

    closeButton: {
        marginTop: 10,
        alignItems: 'center',
    },

    countryItem: {
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },

});
