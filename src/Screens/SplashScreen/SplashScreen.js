import React, { useEffect, useRef } from "react";
import { View, StyleSheet, Image, Animated, Dimensions, Text } from "react-native";

const { height } = Dimensions.get("window"); 

const SplashScreen = ({navigation}) => {
  const translateY = useRef(new Animated.Value(height)).current; 

  useEffect(() => {
    startAnimation();
  }, []);

  const startAnimation = () => {
    Animated.timing(translateY, {
      toValue: 0, // Move to center
      duration: 2000,
      useNativeDriver: true,
    }).start(() => {
      // After animation completes, wait 2 seconds then do something
      setTimeout(() => {
        navigation.replace("Login")
      }, 2000);
    });
  };


  return (
    <View style={styles.container}>
      <Animated.View style={{ transform: [{ translateY }] }}>

        <Image
          style={{ width: 250, height: 250 }}
          resizeMode="contain"
          source={require("../../Assets/images/Logo.jpeg")}
        />
       
      </Animated.View>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center", // center vertically
    alignItems: "center", // center horizontally
    backgroundColor: "#fff",
  },
});
