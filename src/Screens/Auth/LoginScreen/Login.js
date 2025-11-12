import React, { useState } from "react";
import { View, TextInput, StyleSheet, Text, Image, TouchableOpacity } from "react-native";
import { BASE_URL, windowHeight, windowWidth } from "../../../Utils/Constants/Constants";
import CustomTextInput from "../../../Components/CustomTextInput/CustomTextInput";
import CustomButton from "../../../Components/CustomButton";
import { Toaster } from "../../../Components/Toaster";
import axios from "axios";
import AsyncStorage from '@react-native-async-storage/async-storage';
import CustomProgressPopup from "../../../Components/CustomProgressPopup/CustomProgressPopup";


const Login = ({ navigation }) => {

  const leftIconEmailPath = require('../../../Assets/images/ic_email.png');
  const leftIconPasswordPath = require('../../../Assets/images/ic_password.png');
  const rightIconEyePath = require('../../../Assets/images/ic_eye.png');
  const rightIconEyeOffPath = require('../../../Assets/images/eyeOff.png');

  const [visiblePass, setVisiblePassword] = useState(false)
  const [userEmail, setUserEmail] = useState("")
  const [password, setPassword] = useState("")

  const [loading, setLoading] = useState(false)



  // Login Function
  const handleLogin = async () => {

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

        const response = await axios.post(
          BASE_URL + 'api/SignIn/client',
          {
            email: userEmail,
            mobile: "",
            password: password,
          }
        );



        console.log("responseee:", response.data)

        if (response.data.statuscode == 200) {

          setLoading(false)


          var userName = response.data.result.firstname + " " + response.data.result.lastname
          var userId = response.data.result.userid

          console.log("User =>", userName)

          await AsyncStorage.setItem('userName', userName);
          await AsyncStorage.setItem('userId', String(userId));

          navigation.replace("Dashboard")
          Toaster({
            Title: 'Success',
            description: 'User Loggedin Successfully.',
            type: 'success',
          });

          navigation.navigate("Dashboard")



        } else {
          setLoading(false)
          Toaster({
            Title: 'Error',
            description: response.data.message,
            type: 'danger',
          });
        }

      } catch (error) {
        setLoading(false)
        console.log("Error:", error)
      }

    }

  }



  return (
    <View style={styles.container}>


      {/* In case of Loading the Loading Popup code. */}
      {loading && (
        <View style={{ width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center', position: 'absolute', zIndex: 99, borderWidth: 1 }}>

          <CustomProgressPopup
            title={"Please Wait, we are loggin you in.."}
          />

        </View>

      )}

      <Image
        style={{ width: windowWidth / 3, alignSelf: 'center', height: windowHeight / 4, marginTop: windowHeight / 15 }}
        resizeMode="contain"
        source={require("../../../Assets/images/login.png")}
      />

      <Text style={{ color: 'white', fontSize: 32, fontWeight: 'bold', marginLeft: 20, marginBottom: 20 }}>Login</Text>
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
        <CustomButton onPress={() => {
          handleLogin()
        }} title="Sign in" />
      </View>

      <TouchableOpacity
        onPress={() => {
          navigation.navigate("Signup")
        }}
        style={{ marginTop: 18, alignItems: 'center' }}>
        <Text style={{ color: 'white', fontSize: 16 }}>Don't have an account ?</Text>
      </TouchableOpacity>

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



export default Login;