import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Modal,
} from "react-native";
import CustomTextInput from "../../../Components/CustomTextInput/CustomTextInput";
import CustomButton from "../../../Components/CustomButton";
import { Toaster } from "../../../Components/Toaster";



export default function ChannelsList() {

  // All the use states
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = ["All", "News", "Entertainment", "Sports", "Music", "Movies"];
  const [adPopUp, setAddPopup] = useState(false);
  const [selectedChannel, setSelectedChannel] = useState("")
  const [enteredUrl, setEnteredUrl] = useState("")



  // Handle The Submission
  const handleButtonSubmission = () => {

    if (enteredUrl == "") {
      Toaster({
        Title: 'Error',
        description: 'Please Enter Url.',
        type: 'error',
      });

    } else {

      setAddPopup(false)
      Toaster({
        Title: 'Success',
        description: 'Please Wait, Action from Channel is Pending.',
        type: 'success',
      });
    }
  }


  channels = [
    {
      id: "1",
      name: 'E4',
      logo: 'data:image/png;base64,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',
      category: 'Entertainment',
      location: 'United Kingdom',
      year: '2001',
      color: 'linear-gradient(135deg, #C41365, #A01055)',
      viewers: 1500000,
      rating: 4.2,
      isLive: true,
      isPremium: false,
      description: 'Youth-oriented channel featuring American imports, reality shows, and programming targeted at 16-34 year olds.'
    },
    {
      id: "2",
      name: 'BBC Three',
      logo: 'data:image/png;base64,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',
      category: 'Entertainment',
      location: 'United Kingdom',
      year: '2003',
      color: 'linear-gradient(135deg, #FF4419, #E53E15)',
      viewers: 1200000,
      rating: 4.1,
      isLive: false,
      isPremium: false,
      description: 'Digital-first channel targeting young adults with innovative comedy, drama, and documentary content.'
    },
    {
      id: "3",
      name: 'BBC Four',
      logo: 'data:image/jpeg;base64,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',
      category: 'Documentary',
      location: 'United Kingdom',
      year: '2002',
      color: 'linear-gradient(135deg, #5A4359, #4A3349)',
      viewers: 900000,
      rating: 4.6,
      isLive: false,
      isPremium: false,
      description: 'Intellectual and cultural programming featuring arts, music, science, and thought-provoking documentaries.'
    },
    {
      id: "4",
      name: 'BBC One',
      logo: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJwAAACUCAMAAABRNbASAAAAb1BMVEUAAAD////8/Pzs7OwYGBizs7O/v78FBQUmJiYvLy9aWlrw8PCvr69nZ2d1dXX5+fnLy8vZ2dmJiYng4OChoaF/f38SEhJtbW01NTUeHh7T09NfX1+5ubnFxcXm5uaoqKhJSUmRkZE+Pj5RUVGZmZk0oAclAAAEq0lEQVR4nO3Z63qqOhAG4EGKIqicRTmL3v81bkhQkhBtOxXatZ/5flkS4G0kByIYfzjw24BXIRw2hMOGcNgQDhvCYUM4bAiHDeGwIRw2/wJuBX8qK8IhQzhsCIcN4bAhHDaEw4Zw2BAOG8JhQzhs/pe4zYeaI8Dk2HkDm7Om4sy4tDLluDVA4SoHIwfyScV4dtxhOHGMBeCrx1wH9pOKu/lxXle9CLvUnoTzLt2xS6bi3FuaHmJzQVzIPxcizrTZMccTcW56P29J3KFcJwAS7nSs18UGYgFn5gBx6Ze7dlFcTwCIZFxlGDU0Ai6BJuI3KBfGmQCehPuoWJuOOHfgL9shQsjjpIWb/LVCeNuD7Y64NWx/obfyDmHHcsuxg3t/xMWQ/gru4JdWC6GE21h+GfI/OG4H7a/g+g7hNlCqHaLrEal3x3VPpflruCusJVzEcPkDZ6TguPwGxZK4JAqyPZwiCVcGQXzmbo6rrrDZRWZVNIuOczyl+MxthwruiDOq/VBzuxzOSvoUlSHg3LA/dsuk6cvwgovT5KHvLoeT8odWJYl6S6MAyNRjq1we4u4VZ8YtEsJhQzhsCIcNArdtm6bdfv3VGJ/v4q7xOotMswr8XaiWFZZ1051jdwXdK0+fsPsopXDehTsnlThruetWKu6P6XRskc5x5WS+SN6ES6LJpS1bweluJuDWkysc3oOrJ1N4l+iq4FbXyYkvcW9puc2w5DD9+OBc95f10Iyr8erD7Vr1VAXnic9dMf1fEDiLV7g1j1umnOflCi6ylVMVnPnxwoPC1azcl68bsu5R3Zvq8VV/gtu+GXdlxWv1MFuLG6WAY9ezlsVFIkLUsfOvI46vLeX9wZlxCdvH0pWwrzsbccdk2gdnxrEduMmM0MfuX5dd54Gz+d7Xai/UmRfX9g9+cNaWXfrzbgKO/ycrYVqaF+f0ZU9emnL30VMG3DlgXfa0EI7tceX6MtZXzKOAA2B9OHsMdyqu2Y5Rx8Tv49ik8+wK7H3wLOEaaYSZzBCBEOvViPwlXPYKV0xxw7B4fxBeza1PnuR34XYaHITsuvHnuOzHOP+7LTeQjfRT3M9bjk36J30ZsL75oeI4w0s1ODfdj3E2P8WxbdUnCy+2j1nJvbXPhj0L7scUZ77sod/Gsd8UfH0Z3wuDCW4Y7ip77nFu27eO2WjLrLFVZdwwoGSzz61seq91JWyffFjRKbhhD6+YG8cbQbeiZk/WsH5TccMmXmzPi+N9L5p2WLYEMY5PcLzFV8nMOD5dVkrbHfmLxb0fT3HD6n5uHF/yutKaruEvZP59Z0KDG3di58Txsa67ctKyMf14yofRvnpU0eFOwRTX2mNeLku+/lJ9G6p6vlXXdVkNNxUmRx1u6EsibiWuSoJXe+vfeON3dG/8O2G3SYuDXMXJyd6Dg2PtKlf2pRWoHsd/Fp4d163TbiKvSOVNuic4vpDmuMnPKEbwNlyXTbIrs8y3LpMtEdg7zl67p3jtCvinJneUNO/ELRnCYUM4bAiHDeGwIRw2hMOGcNgQDhvCYUM4bAiHDeGwkXF/M4TDhnDYEA4bwmFDOGwIhw3hsCEcNoTDhnDY/AfKZ18qf3kURgAAAABJRU5ErkJggg==',
      category: 'Entertainment',
      location: 'United Kingdom',
      year: '1936',
      color: 'linear-gradient(135deg, #BB1550, #8B1538)',
      viewers: 4800000,
      rating: 4.9,
      isLive: true,
      isPremium: false,
      description: 'The UKs flagship public service broadcaster offering the best in entertainment, drama, news, and sports programming.'
    },
    {
      id: "5",
      name: 'BBC Two',
      logo: 'data:image/png;base64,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',
      category: 'Entertainment',
      location: 'United Kingdom',
      year: '1964',
      color: 'linear-gradient(135deg, #FF6C00, #E55A00)',
      viewers: 3200000,
      rating: 4.7,
      isLive: true,
      isPremium: false,
      description: 'Innovative and diverse programming featuring documentaries, comedy, arts, and specialized entertainment content.'
    },
    {
      id: "6",
      name: 'ITV',
      logo: 'data:image/jpeg;base64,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',
      category: 'Entertainment',
      location: 'United Kingdom',
      year: '1955',
      color: 'linear-gradient(135deg, #00A5EE, #0088CC)',
      viewers: 4100000,
      rating: 4.6,
      isLive: true,
      isPremium: false,
      description: 'Commercial television network featuring popular dramas, reality shows, news, and entertainment programming.'
    },
    {
      id: "7",
      name: 'Channel 4',
      logo: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQkAAACUCAMAAAC3OSx/AAAAclBMVEUAAACq/4mt/4uy/48bKRYzTima4HyZ5XwjNRyLy3BFaTiHy20GCgVuo1mv/422/5MVIhI3Uy2i8oMqQCJ8t2RQekGj64REZDel8IUMEwoSGw5nmlMgMRqR03UnPCBYhUdgjk10rl5OdD87WS+P1nN/v2cERvSNAAAEa0lEQVR4nO2d0ZKiOhBATeKIKAQHUVAUcdT//8U7BHoICVjW3F3i0n1erCL90Jwy2ElInM2It2WbHlyn8B6c1ll+dJ3EO3C4Ci6Tjes03oC5xxmX563rPNxTmWBMLlauE3FObYLxLHediWsaE989JHGdimPABGPC/3CdjBuC5an6aE0wsfhynZQTlklafWgmmIxLx0k5wd+rzqCbYFHoOisHXMXCMiEeCOvui+SWCYGxvrplzDLBvdR1WuNT7Lllgsc712mNz/z+ffeWCYRF5vxR3bxhgl9dpzU+x1zaJqQ/d53X+Hxl9ZhLN8EzhD8by6zpDroJ+Vk3opqxiSWzTEQw4PAcJjY2nmSWCVE2jWvhLrGxuYIIzYRMmqdlKPGYuAhmmRD3Zl5il3E0Jpqfja6JrCmyb1U/cZndiGz8n77xY+LkNUV2cf9uxGJi6XPLxLERUVvCbGIW1G2heoKgNlGzihiZqCgiRiYqipiTCXX9/LPm4TK9UdioqdoBE5u28Jy8iSBUdz1goow5GhNlfKs++k2sYm2e32WWI/AVx2r+odfEVhMxdRM3TwybmN/bQdnUTSx9wZ+Y0FcDJ24iEYxMVOSCkYmKi5q6JhOzNCMTiqaOJhOHR11Hk4lrUytgNxHkP69GIDfRzmQjN1Es2lUe3CZaEchNrLWRFWoTV22RB7WJS8bIREW652SiYnvX+wZiEye/841gTN7Va1ToTByuhgie7dTqJzoTO2maCOtlYGwmTqLrgclH04LNhDRE8DO04DJx9MyusVhCGyoTm8R6WrZ7FTCZCPLYfEiUbSsmE7vY+EoIfWcXIhM38yEhHvoxAnhMaHMzzY11d3ahMXF4GJUE97r75tGYCCNDRHzpBmAx8WWI+C6yjQgkJlKztrQPD8Bh4tP82ejZ2YXCRGFNScSFFYTBRGBNScieDcEYTJSGCBb1bQhGYGLHzdqyd0Pw9E3cMrNvJKe+uMmbWN7N2hJ2dpmBUzfhR7JLPHB8QuGLNqjnJI5/3cTqvj53WF8GIuehHpao0dmUTBRbgyIYiAyWnTD1fv+UTPw/yARAJgAyAUzERPCx+j2pmuLsNZH2xX8MPYjfgXmYeb/GH/4VPfeEZ+E7n98yTwT/LfJJZbXviRfJe5swJ6pe51m1ve+Jl2SCTJCJGZkgE2SCTJAJMoHDBFXbNZty/Xuuarmw10TSF19O/KDEicxP/AHIBEAmADIB4DRx+Ew1bsPzmJOnOEcae7UjCqeJya+VvwyZAMgEQCYAMgGQCYBMAGQCIBMAmQDIBEAmADIBkAmATABkAiATAJkAyARAJoBeE4tMQ7pOcSSe/KcLMsgEQCYAMgEgNbHpMHjunRFn8c6bOl6E62ugfPA/XU5x9AwxtOPyH8LTCqaXz8e0yCbw1936HZIJMlFBJgAyAZAJgEwAZAIgEwCZAKjGBGKhIdW4ozhH2rXmfcxMv2YzgXFHHmrk6nzlzUW/VqqTno6dOIt8AkP3oMOr1yz+Wn7/AQk3aEOi0jS5AAAAAElFTkSuQmCC',
      category: 'Sports',
      location: 'United Kingdom',
      year: '1982',
      color: 'linear-gradient(135deg, #009DD3, #0080B3)',
      viewers: 2800000,
      rating: 4.5,
      isLive: true,
      isPremium: false,
      description: 'Alternative channel known for innovative programming, documentaries, comedy, and cutting-edge entertainment.'
    },
    {
      id: "8",
      name: 'Sky Sports',
      logo: 'data:image/jpeg;base64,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',
      category: 'News',
      location: 'United Kingdom',
      year: '1991',
      color: 'linear-gradient(135deg, #004D9F, #003D7F)',
      viewers: 3600000,
      rating: 4.8,
      isLive: true,
      isPremium: true,
      description: 'Premier sports network featuring live Premier League, cricket, rugby, and comprehensive sports coverage.'
    },
    
  ];



  const filteredChannels = selectedCategory === "All" ? channels : channels.filter((c) => c.category === selectedCategory);

  /** ✅ CATEGORY CHIP */
  const renderCategory = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.categoryChip,
        selectedCategory === item && styles.categoryChipActive
      ]}
      onPress={() => setSelectedCategory(item)}
    >
      <Text
        style={[
          styles.categoryText,
          selectedCategory === item && styles.categoryTextActive,
        ]}
      >
        {item}
      </Text>
    </TouchableOpacity>
  );

  /** ✅ CHANNEL CARD */
  const renderChannel = ({ item }) => (
    <View style={styles.card}>

      {/* Channel Name */}
      <Text style={styles.channelName}>{item.name}</Text>
      <Text style={styles.channelCategory}>{item.category}</Text>

      {/* Viewers + Rating */}
      <View style={styles.infoRow}>
        <View style={styles.infoItem}>
          <Image
            style={{ width: 10, height: 10, tintColor: '#fff' }}
            resizeMode="contain"
            source={require("../../../Assets/images/ic_eye.png")}
          />
          <Text style={styles.infoText}>{item.viewers}</Text>
        </View>
        <View style={styles.infoItem}>
          <Image
            style={{ width: 10, height: 10, tintColor: '#fff' }}
            resizeMode="contain"
            source={require("../../../Assets/images/ic_star.png")}
          />
          <Text style={styles.infoText}>{item.rating}</Text>
        </View>
      </View>

      {/* Watch Now Button */}
      <TouchableOpacity
        onPress={() => {
          setAddPopup(true)
          setSelectedChannel(item.name)
        }}
        style={styles.watchButton}>
        <Text style={styles.watchText}>Place Add</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>

      <View style={[styles.dailyScoreCard, { marginTop: 50 }]}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={styles.cardTitle}>Premium TV Channels</Text>
          <Text style={styles.cardSubtitle}>Experience The Best Entertainment</Text>
        </View>
      </View>

      <View style={{ padding: 10, marginTop: 20 }}>
        <View>
          <FlatList
            horizontal
            data={categories}
            renderItem={renderCategory}
            keyExtractor={(item) => item}
            showsHorizontalScrollIndicator={false}
          />
        </View>
        <View style={{ marginTop: 20 }}>

          <FlatList
            data={filteredChannels}
            renderItem={renderChannel}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={{ justifyContent: "space-between" }}
          />

        </View>
      </View>

      <Modal visible={adPopUp} animationType="slide" transparent>
        <View style={styles.popupContainer}>
          <View style={styles.popup}>

            <Text style={{ color: '#fff', fontSize: 22, alignSelf: 'center', marginVertical: 10 }}>{selectedChannel}</Text>
            <CustomTextInput
              placeholder="Enter Url Please...https://"
              value={enteredUrl}
              onChangeText={text => setEnteredUrl(text)}
            />

            <View style={{ marginTop: 10 }}>
              <CustomButton onPress={() => {
                handleButtonSubmission()
              }} title="Submit" />
            </View>

            <TouchableOpacity style={[styles.closeButton, { marginVertical: 10 }]} onPress={() => setAddPopup(false)}>
              <Text style={{ color: '#CA29F9' }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>


    </View>


  );
}

const styles = StyleSheet.create({
  /** ✅ PAGE BACKGROUND */
  container: {
    flex: 1,
    backgroundColor: '#1C1C1E',
    paddingHorizontal: 10,
    paddingTop: 10,
  },

  /** ✅ CATEGORY FILTER COMPACT */
  categoriesRow: {
    paddingVertical: 4, // Less height
  },
  categoryChip: {
    height: 32, // fixed like web
    minWidth: 70,
    backgroundColor: '#2C2C2E',
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 12,
    borderRadius: 16,
    marginRight: 8,
  },
  categoryChipActive: {
    backgroundColor: "gray",
  },
  categoryText: {
    fontSize: 13,
    color: "white",
  },
  categoryTextActive: {
    color: "#fff",
    fontWeight: "bold",
  },

  /** ✅ CHANNEL CARD CLEAN UI */
  card: {
    width: "48%",
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'gray'
  },

  /** ✅ LIVE Badge */
  liveBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "red",
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 8,
  },

  /** ✅ Channel info text */
  channelName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 4,
  },
  channelCategory: {
    fontSize: 12,
    color: "#e0e0e0",
    marginBottom: 10,
  },

  /** ✅ Viewers + Rating Row */
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  infoText: {
    fontSize: 11,
    color: "#fff",
    marginLeft: 4,
  },

  /** ✅ Watch Now Button */
  watchButton: {
    marginTop: 6,
    backgroundColor: "#0056b3",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 6,
    borderRadius: 6,
  },
  watchText: {
    color: "#fff",
    fontSize: 13,
    marginLeft: 4,
    fontWeight: "500",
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
  popupContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal:10
  },
  popup: {
    backgroundColor: '#2C2C2E',
    width: '90%',
    maxHeight: '80%',
    borderRadius: 10,
    padding: 20,
    elevation: 5,
    borderWidth:1,
    borderColor:'gray'

  },
  closeButton: {
    marginTop: 10,
    alignItems: 'center',
  },
});
