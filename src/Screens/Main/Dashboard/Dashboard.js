import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { AnimatedCircularProgress } from 'react-native-circular-progress';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Toaster } from '../../../Components/Toaster';
import axios from 'axios';
import { BASE_URL } from '../../../Utils/Constants/Constants';

export default function Dashboard({ navigation }) {

  const [userName, setUsername] = useState("")
  const [adCount, setAdCount] = useState()


  const getAddsCount = async () => {
    try {

      const response = await axios.get(
        BASE_URL + 'api/Ads',
      );

      console.log("Data => ", response.data.length)
      setAdCount(response.data.length)

    } catch (error) {
      console.log("Error:", error)
    }

  }



  useEffect(() => {
    grabUserData()
    getAddsCount()
  }, []);

  const grabUserData = async () => {
    try {
      const storedName = await AsyncStorage.getItem('userName');
      if (storedName !== null) {
        setUsername(storedName)
      } else {
        console.log("token : ", "null")
      }
    } catch (error) {
      console.log('Error loading userGuid from AsyncStorage:', error);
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


  const moods = ['😃', '😊', '😐', '😴', '😞'];

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 20, marginTop: 30 }}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.welcomeText}>Welcome back,</Text>
          <Text style={styles.userName}>{userName ? userName : 'Loading...'}</Text>
        </View>
        <View style={styles.headerIcons}>
          <TouchableOpacity
            onPress={() => {
              handleLogout()
            }}

            style={styles.iconButton}>
            <Image
              style={{ width: 30, height: 30 }}
              resizeMode="contain"
              source={require("../../../Assets/images/switch.png")}
            />

          </TouchableOpacity>

        </View>
      </View>

      {/* Daily Score Card */}
      <View style={styles.dailyScoreCard}>
        <View style={{ flex: 1 }}>
          <Text style={styles.cardTitle}>Total Ads</Text>
          <Text style={[styles.cardSubtitle]}>Currently {adCount} Ads Generated.!!</Text>
        </View>
        <AnimatedCircularProgress
          size={70}
          width={8}
          fill={100}
          tintColor="#000"
          backgroundColor="#fff"
          rotation={180}
        >
          {(fill) => <Text style={styles.progressText}>{`${Math.round(fill)}%`}</Text>}
        </AnimatedCircularProgress>
      </View>

      <Text style={styles.sectionTitle}>Choose User Experience with Techno Ads </Text>
      <View style={styles.moodRow}>
        {moods.map((mood, index) => (
          <TouchableOpacity
            onPress={() => {
              Toaster({
                Title: 'Success',
                description: 'Thank you for feedback.',
                type: 'success',
              });
            }}
            key={index} style={styles.moodButton}>
            <Text style={styles.moodEmoji}>{mood}</Text>
          </TouchableOpacity>
        ))}
      </View>


      <TouchableOpacity
        onPress={() => {
          navigation.navigate("ChannelsList")
        }}
      >
        <View style={styles.infoRow}>
          <View style={[styles.infoCard, { backgroundColor: '#2C2C2E', borderWidth: 1, borderColor: 'gray' }]}>
            <Text style={styles.infoValue}>Channels List</Text>
            <Text style={styles.infoNote}>Click to View Channels</Text>
            <Image
              style={{ width: 40, height: 40, position: 'absolute', right: 15, alignItems: 'center', tintColor: 'white' }}
              resizeMode="contain"
              source={require("../../../Assets/images/channel.png")}
            />
          </View>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => {
          navigation.navigate("CreateAdd")
        }}
      >
        <View style={styles.infoRow}>
          <View style={[styles.infoCard, { backgroundColor: '#2C2C2E', borderWidth: 1, borderColor: 'gray' }]}>
            <Text style={styles.infoValue}>Create Your Own Contents</Text>
            <Text style={styles.infoNote}>Click if you want to create new Add</Text>
            <Image
              style={{ width: 30, height: 30, position: 'absolute', right: 15, alignItems: 'center', tintColor: 'white' }}
              resizeMode="contain"
              source={require("../../../Assets/images/newAdd.png")}
            />
          </View>
        </View>
      </TouchableOpacity>


      <TouchableOpacity
        onPress={() => {
          navigation.navigate("AddsList")
        }}
      >
        <View style={styles.infoRow}>
          <View style={[styles.infoCard, { backgroundColor: '#2C2C2E', borderWidth: 1, borderColor: 'gray' }]}>
            <Text style={styles.infoValue}>Ads List</Text>
            <Text style={styles.infoNote}>Click to View Previously Generated Ads List</Text>
            <Image
              style={{ width: 28, height: 28, position: 'absolute', right: 15, alignItems: 'center', tintColor: 'white' }}
              resizeMode="contain"
              source={require("../../../Assets/images/addsList.png")}
            />
          </View>
        </View>
      </TouchableOpacity>


      <TouchableOpacity
        onPress={() => {
          navigation.navigate("DeleteUserScreen")
        }}
      >
        <View style={styles.infoRow}>
          <View style={[styles.infoCard, { backgroundColor: '#2C2C2E', borderWidth: 1, borderColor: 'gray' }]}>
            <Text style={[styles.infoValue,{color:'red'}]}>Delete Account</Text>
            <Text style={[styles.infoNote,{color:'white'}]}>Click to Delete your Account</Text>
            <Image
              style={{ width: 35, height: 35, position: 'absolute', right: 15, alignItems: 'center' }}
              resizeMode="contain"
              source={require("../../../Assets/images/delete.png")}
            />
          </View>
        </View>
      </TouchableOpacity>


    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1C1C1E',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  welcomeText: {
    color: '#aaa',
    fontSize: 20,
    fontWeight: '600'
  },
  userName: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '300',
  },
  headerIcons: {
    flexDirection: 'row',
    marginEnd: 10
  },
  iconButton: {
    marginLeft: 15,
    backgroundColor: '#2C2C2E',
    padding: 8,
    borderRadius: 10,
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
  moodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  moodButton: {
    backgroundColor: '#2C2C2E',
    padding: 12,
    borderRadius: 12,
    width: 55,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
  },
  moodEmoji: {
    fontSize: 22,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  infoCard: {
    backgroundColor: '#2C2C2E',
    flex: 1,
    marginHorizontal: 5,
    borderRadius: 15,
    padding: 15,
    justifyContent: 'center',
  },
  infoValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
  },
  infoLabel: {
    fontSize: 16,
    color: 'white',
    marginTop: 5,
  },
  infoNote: {
    fontSize: 12,
    color: '#888',
    marginTop: 5,
  },
});
