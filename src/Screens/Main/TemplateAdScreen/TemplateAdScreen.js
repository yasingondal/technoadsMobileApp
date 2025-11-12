import React, { useRef, useState } from "react";
import { View, TextInput, StyleSheet, Text, Image, TouchableOpacity, ImageBackground } from "react-native";
import { BASE_URL, windowHeight, windowWidth } from "../../../Utils/Constants/Constants";
import CustomTextInput from "../../../Components/CustomTextInput/CustomTextInput";
import CustomButton from "../../../Components/CustomButton";
import { SafeAreaView } from "react-native-safe-area-context";
import ViewShot from "react-native-view-shot";
import axios from "axios";
import RNFS from 'react-native-fs';
import CustomProgressPopup from "../../../Components/CustomProgressPopup/CustomProgressPopup";
import { Toaster } from "../../../Components/Toaster";

const TemplateAdScreen = ({ navigation, route }) => {


    const { type, title, phone, email, Description, imageUri } = route.params;


    const viewShotRef = useRef(null);
    const [isViewReady, setIsViewReady] = useState(false);

    const [genTemImage,setGenImage] = useState()

    const [loading, setLoading] = useState(false)





    const convertImageToBase64 = async (uri) => {
        try {
            const base64 = await RNFS.readFile(uri, 'base64');
            return `data:image/jpeg;base64,${base64}`; // or png based on your image type
        } catch (err) {
            console.log("Base64 conversion error:", err);
            return null;
        }
    };


    const handleSaveAIGeneratedAd = async (uri) => {

        try {

            setLoading(true)

            const base64Image = await convertImageToBase64(imageUri);
            const tempGenImage = await convertImageToBase64(uri);



            const payload = {
                domain: type,
                title: title,
                description: Description,
                email: email,
                phone: phone,
                logoBase64: base64Image,
                generatedImageUrl: tempGenImage
            }


            
            console.log("Payload => ", payload)

            const response = await axios.post(
                BASE_URL + 'api/Ads',
                payload,
                {
                    headers: {
                        Accept: 'application/json, text/plain, */*',
                        'Content-Type': 'application/json',
                        apikey: 'VGVjaEFkQFBJLnZAMS5WMSVlYMswfG0iXUqy6MZ8PQM=',
                        Authorization: 'Bearer',
                    }
                }
            );

            console.log("response =>",response.data)


            if (response.status == 201) {
                setLoading(false)
                Toaster({
                    Title: 'Success',
                    description: 'Ad Saved Successfully.',
                    type: 'success',
                });
                navigation.goBack()
            } else {
                Toaster({
                    Title: 'Error',
                    description: 'Oops, there might be some error in saving ad.',
                    type: 'danger',
                });
                setLoading(false)
            }

        } catch (error) {
            setLoading(false)
            console.log("Error =>", error)
        }

    }

    const handleSaveAd = () => {
        setTimeout(async () => {
            if (viewShotRef.current) {
                try {

                    const uri = await viewShotRef.current.capture();
                    console.log("✅ Screenshot saved at:", uri);
                    //setGenImage(uri)

                    handleSaveAIGeneratedAd(uri)
                    

                    // await axios.post("https://dummyapi.com/upload", {
                    //     imageUri: uri,
                    // });



                } catch (error) {
                    console.error("❌ Error taking screenshot:", error);
                }
            } else {
                console.warn("⚠️ ViewShot ref is null");
            }
        }, 100);
    };


    return (
        <View style={styles.container}>

            <SafeAreaView>


                {loading && (
                    <View style={{ width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center', position: 'absolute', zIndex: 99, borderWidth: 1 }}>

                        <CustomProgressPopup
                            title={"Please Wait, Saving Generated Ad"}
                        />

                    </View>

                )}

                <ViewShot
                    ref={viewShotRef}
                    onLayout={() => setIsViewReady(true)} // Marks as ready when layout finishes
                    options={{
                        format: "jpg",
                        quality: 0.9,
                        result: "tmpfile",
                    }}
                    style={styles.captureView}
                >

                    {type === "Education" && (
                        <ImageBackground
                            source={require('../../../Assets/images/EduTemp.jpg')}
                            style={{ height: windowHeight / 2 }}
                            resizeMode='cover'
                        >
                            <View style={{ flex: 1, padding: 20 }}>

                                <Image
                                    style={{ width: 100, height: 100, marginTop: 10 }}
                                    resizeMode="contain"
                                    source={{ uri: imageUri }}
                                />


                                <Text style={{ color: 'black', fontSize: 20, marginTop: windowHeight / 30, width: '50%', fontWeight: 'bold', marginBottom: 8 }}>{title}</Text>
                                <View style={{ width: '55%', borderWidth: 2, borderColor: '#000' }}>
                                </View>

                                <View style={{ width: '55%', marginTop: 10 }}>
                                    <Text style={{ color: '#000', fontSize: 15, textAlign: 'justify', lineHeight: 20 }}>
                                        {Description}
                                    </Text>
                                </View>

                                <View style={{ position: 'absolute', bottom: 1, backgroundColor: 'gray', padding: 10, borderTopEndRadius: 20 }}>

                                    <View style={{ flexDirection: 'row' }}>

                                        <Image
                                            style={{ width: 20, height: 20 }}
                                            resizeMode="contain"
                                            source={require("../../../Assets/images/ic_phone.png")}
                                        />
                                        <Text style={{ marginLeft: 10 }}>{phone}</Text>

                                    </View>

                                    <View style={{ flexDirection: 'row', marginTop: 10 }}>

                                        <Image
                                            style={{ width: 20, height: 20 }}
                                            resizeMode="contain"
                                            source={require("../../../Assets/images/ic_email.png")}

                                        />
                                        <Text style={{ marginLeft: 10 }}>{email}</Text>

                                    </View>

                                </View>


                            </View>
                        </ImageBackground>
                    )}


                    {type === "Health" && (

                        <ImageBackground
                            source={require('../../../Assets/images/HealthTemp.jpeg')}
                            style={{ height: windowHeight / 2 }}
                            resizeMode='cover'
                        >
                            <View style={{ flex: 1, padding: 10 }}>

                                <Image
                                    style={{ width: 100, height: 100, marginTop: 10 }}
                                    resizeMode="contain"
                                    source={{ uri: imageUri }}
                                />


                                <Text style={{ color: 'white', fontSize: 18, marginTop: windowHeight / 20, width: '50%', fontWeight: 'bold', marginBottom: 8 }}>{title}</Text>
                                <View style={{ width: '45%', borderWidth: 2, borderColor: 'white' }}>
                                </View>

                                <View style={{ width: '45%', marginTop: 10 }}>
                                    <Text style={{ color: 'white', fontSize: 15, textAlign: 'justify', lineHeight: 20 }}>
                                        {Description}
                                    </Text>
                                </View>

                                <View style={{ position: 'absolute', bottom: 1, backgroundColor: 'gray', padding: 10, borderTopEndRadius: 20 }}>

                                    <View style={{ flexDirection: 'row' }}>

                                        <Image
                                            style={{ width: 20, height: 20 }}
                                            resizeMode="contain"
                                            source={require("../../../Assets/images/ic_phone.png")}
                                        />
                                        <Text style={{ marginLeft: 10 }}>{phone}</Text>

                                    </View>

                                    <View style={{ flexDirection: 'row', marginTop: 10 }}>

                                        <Image
                                            style={{ width: 20, height: 20 }}
                                            resizeMode="contain"
                                            source={require("../../../Assets/images/ic_email.png")}
                                        />
                                        <Text style={{ marginLeft: 10 }}>{email}</Text>

                                    </View>

                                </View>


                            </View>
                        </ImageBackground>
                    )}

                    {type === "Social Media" && (
                        <ImageBackground
                            source={require('../../../Assets/images/SocialMediaTemp.jpeg')}
                            style={{ height: windowHeight / 1.6 }}
                            resizeMode='cover'
                        >
                            <View style={{ flex: 1, padding: 10 }}>

                                <View style={{ flexDirection: 'row' }}>
                                    <Image
                                        style={{ width: 60, height: 60, marginTop: windowHeight / 10 }}
                                        resizeMode="contain"
                                        source={{ uri: imageUri }}
                                    />

                                    <View style={{ marginTop: windowHeight / 15, position: 'absolute', right: 1, width: '80%', paddingStart: 20 }}>

                                        <Text style={{ color: 'black', fontSize: 20, marginTop: windowHeight / 30, width: '100%', fontWeight: 'bold', marginBottom: 4 }}>{title}</Text>
                                        <View style={{ width: '80%', borderWidth: 2, borderColor: '#000' }}>
                                        </View>

                                        <View style={{ width: '80%', marginTop: 4 }}>
                                            <Text style={{ color: '#000', fontSize: 15, textAlign: 'justify', lineHeight: 20 }}>
                                                {Description}
                                            </Text>
                                        </View>
                                    </View>
                                </View>

                                <View style={{ position: 'absolute', bottom: 1, backgroundColor: 'gray', padding: 10, borderTopEndRadius: 20 }}>

                                    <View style={{ flexDirection: 'row' }}>
                                        <Image
                                            style={{ width: 20, height: 20 }}
                                            resizeMode="contain"
                                            source={require("../../../Assets/images/ic_phone.png")}
                                        />
                                        <Text style={{ marginLeft: 10 }}>{phone}</Text>
                                    </View>


                                    <View style={{ flexDirection: 'row', marginTop: 10 }}>
                                        <Image
                                            style={{ width: 20, height: 20 }}
                                            resizeMode="contain"
                                            source={require("../../../Assets/images/ic_email.png")}
                                        />
                                        <Text style={{ marginLeft: 10 }}>{email}</Text>
                                    </View>

                                </View>

                            </View>
                        </ImageBackground>
                    )}

                </ViewShot>
            </SafeAreaView>




            <View style={{ marginTop: 10 }}>
                <CustomButton onPress={() => {
                    handleSaveAd()
                }} title="Save Ad" />
            </View>

        </View>
    )


};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1C1C1E',
        padding: 20,

    },
});

export default TemplateAdScreen;

