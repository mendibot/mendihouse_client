import React, { useEffect, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ImageBackground, Dimensions, Image } from 'react-native';
import KaotikaText from '../../components/KaotikaText';
import { useNavigation } from '@react-navigation/native';

const backgroundImage = require('../../assets/img/backgrounds/Map.png');
const LaboratoryIcon = require('../../assets/icons/LaboratoryIcon.png')

const MapScreen = () => {
  const navigation = useNavigation();

  const handlePress = () => {
    navigation.navigate('QRScreen');
  };

  return (
    <ImageBackground source={backgroundImage} style={styles.background}>
      <TouchableOpacity style={styles.roundButton} onPress={handlePress} activeOpacity={0.7}>
        <Image source={LaboratoryIcon} style={styles.icon} />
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
    position: 'absolute',
    bottom: 220,
    right: 145,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 1,  
  },
  icon: {
    width: 82,
    height: 95,
    resizeMode: 'contain',
  },
  buttonText: {
    color: '#fff',
    fontSize: 23,
    marginTop: -10, 
  },
});

export default MapScreen;

