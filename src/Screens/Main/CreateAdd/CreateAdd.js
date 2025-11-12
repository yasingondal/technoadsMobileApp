import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Modal,
  Alert,
} from "react-native";
import { AnimatedCircularProgress } from "react-native-circular-progress";
import Icon from "react-native-vector-icons/Ionicons";
import { BASE_URL, windowHeight, windowWidth } from "../../../Utils/Constants/Constants";
import CustomTextInput from "../../../Components/CustomTextInput/CustomTextInput";
import { launchImageLibrary } from 'react-native-image-picker';
import CustomButton from "../../../Components/CustomButton";
import EducationAdTemplate from "../../../Components/AdTemplates/EducationTemplate/EducationAdTemplate";
import WebView from "react-native-webview";
import { Toaster } from "../../../Components/Toaster";
import CustomProgressPopup from "../../../Components/CustomProgressPopup/CustomProgressPopup";
import axios from "axios";
import RNFS from 'react-native-fs';


export default function CreateAdd({ navigation, route }) {


  const leftIconEmailPath = require('../../../Assets/images/ic_email.png');
  const leftIconPhonePath = require('../../../Assets/images/ic_phone.png');
  const leftTodayIconPath = require('../../../Assets/images/ic_today.png');


  // All the use states
  const [extension, setExtension] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedDomain, setSelectedDomain] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [loadingImage, setLoadingImage] = useState(false);
  const [loading, setLoading] = useState(false)
  const [generatedImageUrl, setGeneratedImageUrl] = useState(null);
  const [imageError, setImageError] = useState(null);
  const [showGenImagePopup, setShowGenImagePopup] = useState(false);
  const [showGeneratedAddTemplate, setShowGeneratedAdTemplate] = useState(false)
  const [selectedOption, setSelectedOption] = useState('AI');
  const [genratedAdUrl, setGeneratedAdurl] = useState("")

  
  // Template Type Selected.
  const handleSelect = (option) => {
    setSelectedOption(option);
  };


  // Entered Domain List
  const domainList = [
    "Health",
    "Education",
    "Social Media",
  ];


  // Handle Domain Selection
  const handleDomainSelect = (item) => {
    setSelectedDomain(item)
    setShowPopup(false);
  };


  // URI to base64
  async function uriToBase64(uri) {
    const response = await fetch(uri);
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result.split(',')[1]);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }


  const convertImageToBase64 = async (uri) => {
    try {
      const base64 = await RNFS.readFile(uri, 'base64');
      return `data:image/jpeg;base64,${base64}`; // or png based on your image type
    } catch (err) {
      console.log("Base64 conversion error:", err);
      return null;
    }
  };

  const renderDomainItem = ({ item }) => (
    <TouchableOpacity style={styles.countryItem} onPress={() => handleDomainSelect(item)}>
      <Text style={{ color: '#000' }}>{item}</Text>
    </TouchableOpacity>
  );

  function createCleanPrompt(title, description, domain, email, phone, logoPosition, logoSize) {
    const positionDescription = {
      'top-left': 'top left',
      'top-right': 'top right',
      'bottom-left': 'bottom left',
      'bottom-right': 'bottom right',
      'center': 'center',
    }[logoPosition] || 'top left';

    return `
Create a professional, high-quality advertisement image with the following requirements:

1. Content:
- Main headline: "${title}"
- Supporting description: "${description}"
- Industry/domain: ${domain}
${email ? `- Contact email: ${email}` : ''}
${phone ? `- Contact phone: ${phone}` : ''}

2. Design:
- Use only the uploaded logo (do NOT add any other logos, icons, or images)
- Place the uploaded logo at the ${positionDescription}, sized to ${logoSize}% of the image width
- Do not add any placeholder logos, watermarks, or extra branding
- Phone number and email must be displayed in a separate, clearly defined contact area
- Layout must be modern, clean, and businesslike
- Use a professional color scheme and excellent contrast
- Ensure perfect visual balance and spacing

3. Technical:
- Ultra HD quality
- No illustrations, no clipart, no placeholder text
- Perfect lighting, sharpness, and composition
`;
  }


  async function handleGenerateAdd() {


    if (selectedDomain == "" || selectedImage == null || email == "" || phone == "" || title == "" || description == "") {

      Toaster({
        Title: 'Error',
        description: 'Please fill, all the fields are mandatory.',
        type: 'danger',
      });
      return;
    }


    try {

      setLoadingImage(true);
      setImageError(null);
      setGeneratedImageUrl(null);

      const logoBase64 = await uriToBase64(selectedImage);
      const prompt = createCleanPrompt(title, description, selectedDomain, email, phone, "top-left", 15);

      const body = {
        model: "dall-e-3",
        prompt: prompt,
        n: 1,
        size: "1024x1024",
        quality: "hd",
        style: "natural",
        response_format: "url"
      };

      const response = await fetch("https://api.openai.com/v1/images/generations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer Insert API Key`,
        },
        body: JSON.stringify(body)
      });



      const res = await response.json();

      if (res.data && res.data[0]?.url) {

        setGeneratedImageUrl(res.data[0].url);

        var urlGeneratedAd = res.data[0].url

        // console.log("Generated Image Url => ", urlGeneratedAd)

        if (urlGeneratedAd) {

          setGeneratedAdurl(urlGeneratedAd)
          setShowGeneratedAdTemplate(true)

        } else {
          Toaster({
            Title: 'Error',
            description: 'No image URL returned from API.',
            type: 'error',
          });
        }

        setLoadingImage(false);

      } else {
        setLoadingImage(false);
        setImageError("No image URL returned from API.");
      }

    } catch (error) {
      setLoadingImage(false);
      console.error("Generation error:", error);
      setImageError("Image generation failed. Please try again.");
    } finally {
      setLoadingImage(false);
    }
  }





  // For opening Camera
  const handleCameraPress = () => {
    launchImagePicker('camera');
  };

  // Launching Image Liberary
  const launchImagePicker = async (source) => {
    // if (Platform.OS === 'android') {
    //     const permission = await checkPermission();
    //     if (permission !== RESULTS.GRANTED) {
    //         return;
    //     }
    // }

    const mediaType = 'photo';
    const options = {
      mediaType,
      storageOptions: {
        skipBackup: true,
        path: 'images',
      },
      quality: 0.7,
      maxWidth: 800,
      maxHeight: 800,
      mimeTypes: ['image/png', 'image/jpg', 'image/jpeg']
    };

    //todo need to add here null check for popup //
    // Move to student Dashboard after successfull payment.


    launchImageLibrary(options, (response) => {
      // if (!response.didCancel) {

      try {
        setSelectedImage(response.assets[0].uri);
        const fileExtension = getFileExtension(response.assets[0].uri);
        setExtension(fileExtension)
      } catch (error) {
        console.log("thusssss =>", error)
      }
      // }
    });
  };


  const handleRegenerateAd = () => {

    setShowGeneratedAdTemplate(false)
    handleGenerateAdd()
  }

  const handleSaveAIGeneratedAd = async () => {

    try {

      setShowGeneratedAdTemplate(false)
      setLoading(true)


      const base64Image = await convertImageToBase64(selectedImage);

      const payload = {

        domain: selectedDomain,
        title: title,
        description: description,
        email: email,
        phone: phone,
        logoBase64: base64Image,
        generatedImageUrl: genratedAdUrl

      }

      console.log("Payload => ", payload)


      const response = await axios.post(
        BASE_URL + 'api/Ads',
        payload,
        {
          headers: {
            Accept: 'application/json, text/plain, */*',
            'Content-Type': 'application/json',
            apikey: 'VGVjaEFkQFBJLnZAMS5WMSVlYMswfG0iXUqy6MZ8PQM=',
            Authorization: 'Bearer',
          }
        }
      );


      if (response.status == 201) {
        setLoading(false)
        Toaster({
          Title: 'Success',
          description: 'Ad Saved Successfully.',
          type: 'success',
        });
      } else {
        Toaster({
          Title: 'Error',
          description: 'Oops, there might be some error in saving ad.',
          type: 'danger',
        });
        setLoading(false)
      }

    } catch (error) {
      setLoading(false)
      console.log("Error =>", error)
    }

  }

  function getFileExtension(filePath) {
    const parts = filePath.split('.');
    const extension = parts[parts.length - 1];
    return extension;
  }

  return (
    <View style={styles.container}>


      {loadingImage && (
        <View style={{ width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center', position: 'absolute', zIndex: 99, borderWidth: 1 }}>

          <CustomProgressPopup
            title={"Please Wait AI Based Ad is Generating"}
          />

        </View>
      )}

      {loading && (
        <View style={{ width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center', position: 'absolute', zIndex: 99, borderWidth: 1 }}>

          <CustomProgressPopup
            title={"Please Wait, Saving Generated Ad"}
          />

        </View>


      )}


      <View style={[styles.dailyScoreCard, { marginTop: 50 }]}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={styles.cardTitle}>Create New Add</Text>
          <Text style={styles.cardSubtitle}>Please fill the details to create new add.</Text>
        </View>
      </View>


      {/* shRvJYV49rg4zN66VrdaT0EHX4ck2pH5DzN1w7LMlSU= */}

      <View style={{ padding: 10, marginTop: 5 }}>
        <View style={{ marginTop: 10 }}>

          <CustomTextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Email"
            leftIconPath={leftIconEmailPath}
          />

          <CustomTextInput
            value={phone}
            onChangeText={setPhone}
            placeholder="Phone"
            leftIconPath={leftIconPhonePath}
          />

          <CustomTextInput
            value={title}
            onChangeText={setTitle}
            placeholder="Advertisement Title"
            leftIconPath={leftTodayIconPath}
          />

          <CustomTextInput
            value={description}
            onChangeText={setDescription}
            placeholder="Product Description"
            leftIconPath={leftTodayIconPath}
          />


          <TouchableOpacity
            onPress={() => {
              setShowPopup(true)
            }}

            style={{ flexDirection: 'row', justifyContent: 'space-around', borderWidth: 1, borderColor: 'gray', alignItems: 'center', padding: 15, borderRadius: 10, marginTop: 10 }}>
            <Text>{selectedDomain == "" ? "Choose Industry" : "Update Domain"}</Text>
            <Text>{selectedDomain}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              handleCameraPress()
            }}
            style={{ flexDirection: 'row', justifyContent: 'space-around', borderWidth: 1, borderColor: 'gray', alignItems: 'center', padding: 15, borderRadius: 10, marginTop: 10 }}>
            <Text>Choose Logo</Text>
          </TouchableOpacity>
          {selectedImage ? (
            <Text style={{ color: 'green', marginTop: 10 }}>Logo is Selected</Text>
          ) : (
            <Text style={{ color: 'red', marginTop: 10 }}>Please Select the logo</Text>
          )
          }


          <View style={styles.containerRadio}>
            <TouchableOpacity
              style={[
                styles.radioButton,
                selectedOption === 'AI' && styles.selectedButton,
              ]}
              onPress={() => handleSelect('AI')}
            >
              <Text
                style={[
                  styles.radioText,
                  selectedOption === 'AI' && styles.selectedText,
                ]}
              >
                AI Generated Add
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.radioButton,
                selectedOption === 'Template' && styles.selectedButton,
              ]}
              onPress={() => handleSelect('Template')}
            >
              <Text
                style={[
                  styles.radioText,
                  selectedOption === 'Template' && styles.selectedText,
                ]}
              >
                Use Template
              </Text>
            </TouchableOpacity>
          </View>


          <View style={{ marginTop: 10 }}>
            <CustomButton onPress={() => {

              if (selectedOption == "AI") {
                handleGenerateAdd()
                // setShowGeneratedAdTemplate(true)
              } else {

                if (selectedDomain == "" || selectedImage == null || email == "" || phone == "" || title == "" || description == "") {


                  Toaster({
                    Title: 'Error',
                    description: 'Please fill, all the fields are mandatory.',
                    type: 'danger',
                  });

                } else {

                  navigation.navigate("TemplateAdScreen", {
                    type: selectedDomain,
                    title: title,
                    phone: phone,
                    email: email,
                    Description: description,
                    imageUri: selectedImage
                  })
                }
              }

            }} title="Generate Add" />
          </View>


        </View>
      </View>

      <Modal visible={showPopup} animationType="slide" transparent>
        <View style={styles.popupContainer}>
          <View style={styles.popup}>
            <FlatList
              data={domainList}
              renderItem={renderDomainItem}
            />
            <TouchableOpacity style={styles.closeButton} onPress={() => setShowPopup(false)}>
              <Text style={{ color: '#CA29F9' }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>


      <Modal visible={showGenImagePopup} animationType="slide" transparent>
        <View style={styles.popupContainer}>
          <View style={styles.popup}>
            <Text>Yaseen</Text>
            <TouchableOpacity style={styles.closeButton} onPress={() => setShowGenImagePopup(false)}>
              <Text style={{ color: '#CA29F9' }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>


      <Modal visible={showGeneratedAddTemplate} animationType="slide" transparent>
        <View style={{ flex: 1, backgroundColor: '#1C1C1E', }}>

          <Image
            style={{ resizeMode: 'contain', width: windowWidth, height: windowHeight / 2.4 }}
            resizeMode="contain"
            source={{ uri: genratedAdUrl }}
          />

          <View style={{ marginTop: 10 }}>
            <CustomButton onPress={() => {

              handleRegenerateAd()

            }} title="Regenerate Ad" />
          </View>


          <View style={{ marginTop: 10 }}>

            <CustomButton onPress={() => {

              handleSaveAIGeneratedAd()

            }} title="Save" />
          </View>

          <TouchableOpacity style={[styles.closeButton, { marginVertical: 10 }]} onPress={() => setShowGeneratedAdTemplate(false)}>
            <Text style={{ color: '#CA29F9' }}>Close</Text>
          </TouchableOpacity>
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
  popupContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  popup: {
    backgroundColor: '#fff',
    width: '90%',
    maxHeight: '80%',
    borderRadius: 10,
    padding: 20,
    elevation: 5,
  },

  closeButton: {
    marginTop: 10,
    alignItems: 'center',
  },

  countryItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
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
    width: "100%",
    // solid blue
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

  // for Radio Button
  containerRadio: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 16,
  },
  radioButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    backgroundColor: '#e0e0e0',
    marginHorizontal: 10,
  },
  selectedButton: {
    backgroundColor: '#007BFF',
  },
  radioText: {
    fontSize: 16,
    color: '#333',
  },
  selectedText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
