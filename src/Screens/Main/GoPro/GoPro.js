import React, { useState } from "react";
import { View, TextInput, StyleSheet, Text } from "react-native";

const GoPro = () => {


  return (
    <View style={styles.container}>
        <Text>GoPro Screen</Text>
    </View>
  )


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



export default GoPro;