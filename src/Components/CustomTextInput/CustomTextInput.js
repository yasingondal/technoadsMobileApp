import React from 'react';
import { TouchableOpacity, View, TextInput, Image, StyleSheet, Platform } from 'react-native';

const CustomTextInput = ({ leftIconPath, rightIconPath, onPressRightIcon, placeholder, onChangeText, value,pass }) => {
  return (
    <TouchableOpacity>
      <View style={styles.container}>
        {leftIconPath && <Image source={leftIconPath} style={styles.icon} />}
        
        <TextInput
          placeholder={placeholder}
          placeholderTextColor="#C4C4C4"
          style={styles.input}
          secureTextEntry={pass == "password" ? true : false}
          onChangeText={onChangeText}
          value={value}
        />

        {rightIconPath && (
          <TouchableOpacity onPress={onPressRightIcon}>
            <Image source={rightIconPath} style={styles.icon} />
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderWidth: 1,
    padding: Platform.OS == "ios" ? 15 : 3,
    marginTop: '3%',
    borderColor: '#4F98E44D',
    borderRadius: 20,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    color: '#ffff',
    marginLeft: 20,
    borderRadius:10
  },
  icon: {
    width: 25,
    height: 25,
    tintColor:'#fff',
    marginHorizontal:10,
    resizeMode: 'contain',
  },
});

export default CustomTextInput;

