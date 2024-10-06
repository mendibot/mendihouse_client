import React, { useEffect, useState } from 'react';
import { View, Text, Alert, StyleSheet } from 'react-native';
import { usePlayerData } from '../context/PlayerDataContext';
import KaotikaBackground from '../components/KaotikaBackground';
import LaboratoryQR from '../components/LaboratoryQR';

// -- IMAGES -- //
const backgroundImage = require('../assets/img/backgrounds/QRBackground.png');

function QRScreen() {
  
  return (
    <KaotikaBackground source={backgroundImage}>
      <View style={styles.view}>
        <LaboratoryQR />
      </View>
    </KaotikaBackground>
  );
}

// Define your styles here
const styles = StyleSheet.create({
  view: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  qrContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',  // Black background for contrast
    padding: 0,               // Padding around QR code
    borderRadius: 50,          // Optional: Rounded corners
  },
});

export default QRScreen;

