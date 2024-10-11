import React from 'react';
import { View, StyleSheet } from 'react-native';
import KaotikaText from '../../components/KaotikaText';
import KaotikaBackground from '../../components/KaotikaBackground';
import { scale } from '../../utils/scaling';

function LaboratoryScreen() {

  return (
      <KaotikaBackground
        source={require('../../assets/img/backgrounds/LaboratoryBackground.png')}
      >
        <View style={styles.container}>
        <KaotikaText style={styles.titleText}>Inside Laboratory</KaotikaText>
      </View>
    </KaotikaBackground>
  );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: scale(20), // Optional padding
    },
    titleText: {
      color: 'white', // Change text color to ensure it's visible on the wallpaper
      fontSize: scale(40),
      marginBottom: scale(20), // Space between title and button
      textShadowColor: 'black', // Shadow color
      textShadowOffset: { width: scale(5), height: scale(5)}, // Shadow position
      textShadowRadius: scale(4), // Shadow blur
    },
  });

export default LaboratoryScreen;