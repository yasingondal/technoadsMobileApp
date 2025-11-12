import React from 'react';
import { TouchableOpacity, View, TextInput, Image, StyleSheet, Platform, ActivityIndicator, Text } from 'react-native';

const CustomProgressPopup = ({ title }) => {

    return (

        <View style={styles.popupContainer}>
            <View style={[styles.popup]}>

                <ActivityIndicator size={50} color={'#fff'} />
                <Text style={{ alignSelf: 'center', color: '#fff', marginTop: 10 }}>{title}</Text>
                
            </View>
        </View>
    );
};


const styles = StyleSheet.create({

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

})

export default CustomProgressPopup;


