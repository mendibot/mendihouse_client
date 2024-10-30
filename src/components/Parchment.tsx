import React from 'react';
import { View, Image, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { scale } from '../utils/scaling';

// -- IMAGES -- //
const parchmentImage = require('../assets/img/blurred_parchment.png');

const ParchmentDisplay = ({ visible, onClose, onDecode }) => {
  if (!visible) return null;

  return (
    <View style={styles.overlay}>
      <View style={styles.container}>
        <Image source={parchmentImage} style={styles.parchmentImage} />

        {/* Decode button */}
        <TouchableOpacity style={styles.decodeButton} onPress={onDecode}>
          <Text style={styles.buttonText}>Decode Text</Text>
        </TouchableOpacity>

        {/* Exit button */}
        <TouchableOpacity style={styles.exitButton} onPress={onClose}>
          <Text style={styles.buttonText}>X</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: '80%',
    height: '70%',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  parchmentImage: {
    width: '100%',
    height: '80%',
    resizeMode: 'contain',
  },
  decodeButton: {
    backgroundColor: '#007bff',
    paddingVertical: scale(10),
    paddingHorizontal: scale(20),
    borderRadius: 5,
    marginTop: 10,
  },
  exitButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#ff4444',
    padding: scale(5),
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: scale(14),
    fontWeight: 'bold',
  },
});

export default ParchmentDisplay;
