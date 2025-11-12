import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const CustomCardView = ({ width, height, isBorder, isStartView, isGradient, children,cardBg }) => {

  var cardBg = cardBg
  const renderContent = () => {
    if (isGradient) {
      return (
        <LinearGradient
          colors={['rgba(79, 152, 228, 0.5)', 'rgba(202, 41, 249, 0.5)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.gradient, { width, height }]}>
          {children}
        </LinearGradient>
      );
    } else {
      return (
        <View style={[styles.container,{backgroundColor:cardBg}, { width, height }, isBorder && styles.border, isStartView && styles.startView]}>
          {children}
        </View>
      );
    }
  };

  return (
    <View>
      {renderContent()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 10,
    padding: 10,
    marginVertical:5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  border: {
    borderWidth: 1,
    borderColor: '#4F98E433',
  },
  startView: {
    borderLeftWidth: 10,
    borderLeftColor: '#2F80ED',
  },
  gradient: {
    borderRadius: 10,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default CustomCardView;
