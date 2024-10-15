import React, { useEffect, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ImageBackground, Dimensions } from 'react-native';
import KaotikaText from '../../components/KaotikaText';
import { useNavigation } from '@react-navigation/native';

const backgroundImage = require('../../assets/img/backgrounds/Map.png');

const MapScreen = () => {
  const navigation = useNavigation();

  const handlePress = () => {
    navigation.navigate('QRScreen');
  };

  return (
    <ImageBackground source={backgroundImage} style={styles.background}>
      <TouchableOpacity style={styles.roundButton} onPress={handlePress} activeOpacity={0.7}>
        <KaotikaText style={styles.buttonText}>Laboratory</KaotikaText>
      </TouchableOpacity>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
  },
  roundButton: {
    width: 82,
    height: 95,
    borderRadius: 20,
    position: 'absolute', 
    bottom: 240, 
    right: 145, 
    backgroundColor: 'transparent', 
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 1, 
    borderWidth: 0.5,
    borderColor: '#fff',
  },
  buttonText: {
    color: '#fff', 
    fontSize: 22,
    //fontWeight: 'bold',
    paddingBottom: 53,
  },
});

export default MapScreen;

