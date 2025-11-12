import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from "react-native";
import axios from 'axios';
import { BASE_URL } from "../../../Utils/Constants/Constants";
import CustomProgressPopup from "../../../Components/CustomProgressPopup/CustomProgressPopup";


export default function AddsList({ navigation }) {


  const [adsList, setAdsList] = useState([])
  const [loading, setloading] = useState(false)


  // Fetching Ads from the server.
  const getAds = async () => {
    try {
      setloading(true)
      const response = await axios.get(
        BASE_URL + 'api/Ads',
      );
      setAdsList(response.data)
      setloading(false)
    } catch (error) {
      setloading(false)
      console.log("Error:", error)
    }
  }


  useEffect(() => {
    getAds()
  }, []);



  const renderChannel = ({ item }) => {
    const src = item?.generatedImageUrl || '';
    let imageUri = '';

    if (src.startsWith('http')) {
      imageUri = src;
    } else if (src.startsWith('data:image')) {
      imageUri = src;
    } else if (src) {
      imageUri = `data:image/png;base64,${src}`; // raw base64 -> add prefix
    }

    return (
      <View style={styles.card}>
        <Image
          style={{ width: '100%', alignSelf: 'center', height: 150 }}
          resizeMode="contain"
          source={imageUri ? { uri: imageUri } : require("../../../Assets/images/dummyAdd.jpg")}
        />

        <Text style={[styles.channelName, { marginTop: 8 }]}>{item.domain}</Text>
        <Text style={styles.channelCategory}>{item.description}</Text>

        <TouchableOpacity
          onPress={() => navigation.navigate("AddDetailsView", { item })}
          style={styles.watchButton}
        >
          <Text style={styles.watchText}>Review Ad Details</Text>
        </TouchableOpacity>
      </View>
    );
  };


  return (
    <View style={styles.container}>

      {loading && (
        <View style={{ width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center', position: 'absolute', zIndex: 99, borderWidth: 1 }}>

          <CustomProgressPopup
            title={"Please Wait, loading data..."}
          />

        </View>
      )}


      <View style={[styles.dailyScoreCard, { marginTop: 50 }]}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={styles.cardTitle}>Generated Ads</Text>
          <Text style={styles.cardSubtitle}>Advertise Your Previously Generated Ads</Text>
        </View>
      </View>

      <View style={{ padding: 10, marginTop: 5 }}>

        <View style={{ marginTop: 10 }}>

          <FlatList
            style={{ marginBottom: 150 }}
            data={adsList}
            renderItem={renderChannel}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={{ justifyContent: "space-between" }}
          />

        </View>
      </View>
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
    borderColor: 'gray',
    shadowOpacity: 0.1,
    shadowRadius: 3,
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


});
