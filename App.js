import React, { useState } from "react";
import { View, TextInput, StyleSheet, Text, StatusBar } from "react-native";
import SplashScreen from "./src/Screens/SplashScreen/SplashScreen";
import RootNavigator from "./src/Navigation/RootNavigator/RootNavigator";
import FlashMessage from "react-native-flash-message";



const App = () => {


  return (
    <View style={{ flex: 1, paddingTop: Platform.OS == "ios" ? windowHeight / 20 : null, backgroundColor: 'white' }}>
      <StatusBar translucent={true} backgroundColor="transparent" />
      <RootNavigator />
      <FlashMessage duration={3000} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
});

export default App;
