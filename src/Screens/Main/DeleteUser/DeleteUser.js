import React, { useState } from "react";
import { View, TextInput, StyleSheet, Text, Image, TouchableOpacity } from "react-native";
import { BASE_URL, windowHeight, windowWidth } from "../../../Utils/Constants/Constants";
import CustomTextInput from "../../../Components/CustomTextInput/CustomTextInput";
import CustomButton from "../../../Components/CustomButton";
import { Toaster } from "../../../Components/Toaster";
import axios from "axios";
import AsyncStorage from '@react-native-async-storage/async-storage';
import CustomProgressPopup from "../../../Components/CustomProgressPopup/CustomProgressPopup";


const DeleteUserScreen = ({ navigation }) => {

    const leftIconEmailPath = require('../../../Assets/images/ic_email.png');
    const leftIconPasswordPath = require('../../../Assets/images/ic_password.png');
    const rightIconEyePath = require('../../../Assets/images/ic_eye.png');
    const rightIconEyeOffPath = require('../../../Assets/images/eyeOff.png');

    const [visiblePass, setVisiblePassword] = useState(false)
    const [userEmail, setUserEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)

    // Login Function
    const handleDeleteAccount = async () => {

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (userEmail == "") {
            Toaster({
                Title: 'Error',
                description: 'Please enter Email.',
                type: 'danger',
            });
        } else if (!emailRegex.test(userEmail)) {
            Toaster({
                Title: 'Error',
                description: 'Please enter a valid Email address.',
                type: 'danger',
            });
        } else if (password == "") {
            Toaster({
                Title: 'Error',
                description: 'Please enter Password.',
                type: 'danger',
            });
        } else {

            setLoading(true)

            try {


                deleteAccount({ email: userEmail, password: password });


                // const payload = {
                //     email: userEmail,
                //     password: password,
                // }

                // console.log("Payload => ", payload)

                // const response = await axios.delete(
                //     BASE_URL + '/api/SignUp/account',
                //     payload,
                //     {
                //         headers: {
                //             Accept: 'application/json, text/plain, */*',
                //             'Content-Type': 'application/json',
                //             apikey: 'VGVjaEFkQFBJLnZAMS5WMSVlYMswfG0iXUqy6MZ8PQM=',
                //             Authorization: 'Bearer',
                //         }


                //     }
                // );


                // console.log("responseee111:", response.data)


                // if (response.data.statuscode == 200) {

                //     setLoading(false)

                // Toaster({
                //     Title: 'Success',
                //     description: response.data.message,
                //     type: 'success',
                // });

                //  handleLogout()


                // } else {
                //     setLoading(false)
                //     Toaster({
                //         Title: 'Error',
                //         description: response.data.message,
                //         type: 'danger',
                //     });
                // }

            } catch (error) {
                setLoading(false)
                console.log("Error111:", error)
            }

        }

    }



    const BASE_URL = 'https://technoadwebapp.co.uk';
    const API_KEY = 'VGVjaEFkQFBJLnZAMS5WMSVlYMswfG0iXUqy6MZ8PQM=';

    // use token as:
    const token = ""; // <-- put your JWT token here (leave empty if not required)

    async function deleteAccount({ email, password }) {
        
        try {

            const url = `${BASE_URL}/api/SignUp/account`;
            const res = await axios.delete(url, {
                headers: {
                    Accept: 'application/json, text/plain, */*',
                    'Content-Type': 'application/json',
                    apikey: API_KEY,
                    ...(token ? { Authorization: `Bearer ${token}` } : {}), // include only if you have a token
                },
                // IMPORTANT: body for DELETE goes in `data`
                data: { email, password },
                validateStatus: s => s < 500, // don't throw on 4xx (optional)
            });

            console.log('Delete response:', res.status, res.data);

            const ok =

                res.data?.statuscode === 200 ||
                res.data?.statuscode === 'OK' ||
                res.data?.message === 'Success' ||
                res.data?.haserror === false;

            if (ok) {
                setLoading(false)
                Toaster({
                    Title: 'Success',
                    description: "Account deleted successfully.",
                    type: 'success',
                });

                handleLogout()


            } else {
                setLoading(false)
                Toaster({
                    Title: 'Error',
                    description: res.data?.message || 'Request Failed, Please try again later.',
                    type: 'danger',
                });
                console.warn('Delete failed:', res.data?.message || 'Request failed');
            }
        } catch (err) {
            setLoading(false)
            Toaster({
                Title: 'Error',
                description: 'It seems like user doesn"t Exist, please try again later.',
                type: 'danger',
            });
            console.log('Delete error:', err.response?.status, err.response?.data || err.message);
        }
    }





    const handleLogout = async () => {
        try {
            await AsyncStorage.clear();
            console.log('AsyncStorage cleared successfully.');
            navigation.replace('Login');
        } catch (error) {
            console.log('Error clearing AsyncStorage:', error);
        }
    }



    return (
        <View style={styles.container}>


            {/* In case of Loading the Loading Popup code. */}
            {loading && (
                <View style={{ width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center', position: 'absolute', zIndex: 99, borderWidth: 1 }}>

                    <CustomProgressPopup
                        title={"Please Wait, we are deleting your account.."}
                    />

                </View>

            )}

            <Image
                style={{ width: windowWidth / 3, alignSelf: 'center', height: windowHeight / 4, marginTop: windowHeight / 15 }}
                resizeMode="contain"
                source={require("../../../Assets/images/delete.png")}
            />

            <Text style={{ color: 'red', fontSize: 28, fontWeight: 'bold', marginLeft: 20, marginBottom: 10, alignSelf: 'center' }}>Delete User Account</Text>
            <Text style={{ color: 'gray', fontSize: 16, alignSelf: 'center', marginBottom: 20 }}>Are you sure & want to delete your account ?</Text>
            <CustomTextInput
                placeholder="Email"
                leftIconPath={leftIconEmailPath}
                onChangeText={text => setUserEmail(text)}
            />
            <CustomTextInput
                leftIconPath={leftIconPasswordPath}
                rightIconPath={visiblePass == true ? rightIconEyePath : rightIconEyeOffPath}
                placeholder="Password"
                value={password}
                pass={visiblePass == true ? "password" : null}
                onPressRightIcon={() => {
                    setVisiblePassword(!visiblePass)
                }}
                onChangeText={text => setPassword(text)}
            />

            <View style={{ marginTop: 10 }}>
                <TouchableOpacity
                    onPress={handleDeleteAccount}

                    style={{ padding: 15, backgroundColor: 'red', borderRadius: 15 }}>
                    <Text style={{ color: 'white', fontSize: 18, alignSelf: 'center' }}>Delete Account</Text>
                </TouchableOpacity>
            </View>

        </View>
    )


};


// Designing Handlings
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1C1C1E',
        padding: 20,

    },
});



export default DeleteUserScreen;