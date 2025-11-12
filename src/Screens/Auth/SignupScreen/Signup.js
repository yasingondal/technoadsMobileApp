

import React, { useState } from "react";
import { View, TextInput, StyleSheet, Text, Image, TouchableOpacity, ScrollView } from "react-native";
import { BASE_URL, windowHeight, windowWidth } from "../../../Utils/Constants/Constants";
import CustomTextInput from "../../../Components/CustomTextInput/CustomTextInput";
import CustomButton from "../../../Components/CustomButton";
import { Toaster } from "../../../Components/Toaster";
import axios from "axios";
import CustomProgressPopup from "../../../Components/CustomProgressPopup/CustomProgressPopup";

const Signup = ({ navigation }) => {


  // Icons
  const leftIconEmailPath = require('../../../Assets/images/ic_email.png');
  const leftIconPasswordPath = require('../../../Assets/images/ic_password.png');
  const rightIconEyePath = require('../../../Assets/images/ic_eye.png');
  const rightIconEyeOffPath = require('../../../Assets/images/eyeOff.png');
  const leftIconPersonPath = require('../../../Assets/images/ic_person.png');
  const leftIconPhonePath = require('../../../Assets/images/ic_phone.png');



  // All the States
  const [visiblePass, setVisiblePassword] = useState(false)
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false)



  // Register User Function
  const handleRegister = () => {

    if (firstName == "") {
      Toaster({
        Title: 'Error',
        description:
          'Please enter First Name.',
        type: 'danger',
      });
    } else if (lastName == "") {
      Toaster({
        Title: 'Error',
        description:
          'Please enter Last Name.',
        type: 'danger',
      });
    }
    else if (userEmail == "") {
      Toaster({
        Title: 'Error',
        description:
          'Please enter Email.',
        type: 'danger',
      });
    } else if (userPhone == "") {
      Toaster({
        Title: 'Error',
        description:
          'Please enter phone number.',
        type: 'danger',
      });
    } else if (!validateEmail(userEmail)) {
      Toaster({
        Title: 'Error',
        description: 'Please enter valid email address.',
        type: 'danger',
      });
    } else if (password == "") {
      Toaster({
        Title: 'Error',
        description:
          'Please enter Password.',
        type: 'danger',
      });
    } else {

      handleSignup()

    }

  }



  // API call for Signup user
  const handleSignup = async () => {

    setLoading(true)

    try {

      const response = await axios.post(
        BASE_URL + 'api/SignUp/client',
        {
          email: userEmail,
          firstname: firstName,
          lastname: lastName,
          password: password,
          mobile: userPhone,
        }
      );


      if (response.data.statuscode == 200) {

        setLoading(false)
        Toaster({
          Title: 'Success',
          description: 'User Created Successfully.',
          type: 'success',
        });

        navigation.navigate("Login")

      }else{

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



  // Validating Email Match Function
  const validateEmail = (email) => {
    // Regular expression for validating email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };



  return (
    <ScrollView style={{height:'100%',backgroundColor:'#1C1C1E'}}>
    <View style={styles.container}>

      {/* Loading Case the popup will show */}
      {loading && (

        <View style={{ width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center', position: 'absolute', zIndex: 99, borderWidth: 1 }}>
          <CustomProgressPopup
            title={"Please Wait, User is Creating..."}
          />
        </View>

      )}

      <Image
        style={{ width: windowWidth / 3, alignSelf: 'center', height: windowHeight / 4, marginTop: windowHeight / 50 }}
        resizeMode="contain"
        source={require("../../../Assets/images/signupheaderr.png")}
      />

      <Text style={{ color: 'white', fontSize: 32, fontWeight: 'bold', marginLeft: 20, marginBottom: 10, marginTop: 5 }}>Register</Text>
      <CustomTextInput
        placeholder="First Name"
        leftIconPath={leftIconPersonPath}
        onChangeText={text => setFirstName(text)}
        value={firstName}
      />

      <CustomTextInput
        placeholder="Last Name"
        leftIconPath={leftIconPersonPath}
        onChangeText={text => setLastName(text)}
        value={lastName}
      />

      <CustomTextInput
        placeholder="Email"
        leftIconPath={leftIconEmailPath}
        onChangeText={text => setUserEmail(text)}
        value={userEmail}
      />

      <CustomTextInput
        placeholder="Phone"
        leftIconPath={leftIconPhonePath}
        onChangeText={text => setUserPhone(text)}
        value={userPhone}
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
          handleRegister()
        }} title="Register" />
      </View>

      <TouchableOpacity
        onPress={() => {
          navigation.navigate("Login")
        }}
        style={{ marginTop: 15, alignItems: 'center' }}>
        <Text style={{ color: 'white', fontSize: 16 }}>Already have an account ?  </Text>
      </TouchableOpacity>


    </View>
    </ScrollView>
  )


};



// Design Handling
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#1C1C1E',
  },
});



export default Signup;