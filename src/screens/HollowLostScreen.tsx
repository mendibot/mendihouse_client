import React from 'react';
import { StyleSheet, View, ImageBackground } from 'react-native';
import hollowBackground from '../assets/img/backgrounds/HollowLost.png'

const HollowOfLost = () => {
  return (
    <ImageBackground source={hollowBackground} style={styles.background}>
      <View style={styles.container}>
        {/* Additional content can go here */}
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default HollowOfLost;
