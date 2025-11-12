import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const EducationAdTemplate = ({ logoUri, title, description, phone, website }) => {
  return (
    <View style={styles.container}>
      {/* Background Shapes */}
      <View style={styles.blueShape} />
      <View style={styles.purpleLine} />

      {/* Logo Section */}
      <View style={styles.logoSection}>
        <View style={styles.logoContainer}>
          <View style={styles.logoIcon}>
            {logoUri ? (
              <Image source={{ uri: logoUri }} style={styles.logoImage} />
            ) : (
              <Text style={styles.logoEmoji}>🎓</Text>
            )}
          </View>
          <View style={styles.logoText}>
            <Text style={styles.banner}>Tech, Talent, Tomorrow</Text>
            <Text style={styles.brand}>techbloom</Text>
            <Text style={styles.subtitle}>Schools & Education System</Text>
          </View>
        </View>
      </View>

      {/* Graduation Image */}
      <View style={styles.graduationContainer}>
        <Image
          style={styles.graduationImage}
          source={{ uri: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=350&h=250&fit=crop&crop=center' }}
        />
      </View>

      {/* Books Stack */}
      <View style={styles.booksContainer}>
        <Image
          style={styles.booksImage}
          source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=250&h=180&fit=crop&crop=center' }}
        />
      </View>

      {/* Title */}
      <View style={styles.titleContainer}>
        <Text style={styles.titleText}>{title || 'Education Related Title'}</Text>
      </View>

      {/* Description */}
      <View style={styles.descriptionContainer}>
        <Text style={styles.descriptionText}>
          {description ||
            'This eye-catching education poster promotes the importance of learning, regular progress checks, and school engagement. Perfect for institutes, coaching centers, and learning platforms.'}
        </Text>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.contactRow}>
          <Text style={styles.icon}>📞</Text>
          <Text style={styles.label}>Phone Number:</Text>
          <Text style={styles.value}>{phone || '+123-456-7890'}</Text>
        </View>
        <View style={styles.contactRow}>
          <Text style={styles.icon}>🌐</Text>
          <Text style={styles.label}>Website:</Text>
          <Text style={styles.value}>{website || 'techbloom.education'}</Text>
        </View>
      </View>
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 16,
    margin: 16,
    minHeight: 700,
    overflow: 'hidden',
    elevation: 6,
    position: 'relative',
  },
  blueShape: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: '65%',
    height: '55%',
    backgroundColor: '#bbdefb',
    transform: [{ rotate: '45deg' }],
    borderBottomLeftRadius: 150,
    opacity: 0.5,
    zIndex: 1,
  },
  purpleLine: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: '65%',
    height: 3,
    backgroundColor: '#6a1b9a',
    zIndex: 2,
    transform: [{ rotate: '-12deg' }],
  },
  logoSection: {
    position: 'absolute',
    top: 40,
    left: 25,
    zIndex: 3,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#e3f2fd',
    borderWidth: 3,
    borderColor: '#6a1b9a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoEmoji: { fontSize: 24 },
  logoImage: {
    width: '100%',
    height: '100%',
    borderRadius: 25,
    resizeMode: 'contain',
  },
  logoText: {
    marginLeft: 10,
  },
  banner: {
    backgroundColor: '#6a1b9a',
    color: '#fff',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    fontWeight: 'bold',
    fontSize: 12,
  },
  brand: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
  },
  graduationContainer: {
    position: 'absolute',
    top: 30,
    right: 25,
    width: 250,
    height: 180,
    borderRadius: 12,
    borderWidth: 3,
    borderColor: '#2196f3',
    overflow: 'hidden',
    zIndex: 3,
  },
  graduationImage: {
    width: '100%',
    height: '100%',
  },
  booksContainer: {
    position: 'absolute',
    top: '45%',
    right: '12%',
    width: 150,
    height: 120,
    zIndex: 3,
  },
  booksImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  titleContainer: {
    position: 'absolute',
    top: 180,
    left: 25,
    zIndex: 3,
  },
  titleText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#6a1b9a',
  },
  descriptionContainer: {
    position: 'absolute',
    top: 280,
    left: 25,
    right: '40%',
    zIndex: 3,
  },
  descriptionText: {
    fontSize: 16,
    color: '#1976d2',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#6a1b9a',
    padding: 20,
    flexDirection: 'column',
    gap: 10,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  icon: {
    color: '#fff',
    fontSize: 16,
  },
  label: {
    fontWeight: 'bold',
    color: '#fff',
  },
  value: {
    color: '#fff',
    marginLeft: 5,
  },
});


export default EducationAdTemplate;
