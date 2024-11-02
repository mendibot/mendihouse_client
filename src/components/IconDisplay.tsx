import React from 'react';
import { View, Image, TouchableOpacity, Text, StyleSheet } from 'react-native';
import KaotikaText from './KaotikaText'
import { scale } from '../utils/scaling';

// -- IMAGES -- //

const ParchmentDisplay = ({ image, visible, onClose, onDecode,  showIngredientsText = true }) => {
  if (!visible) return null;

  return (
    <View style={styles.overlay}>
      <View style={styles.container}>
        <Image source={image} style={styles.iconImage} />

        {/* Decode button */}
        <TouchableOpacity style={styles.collectButton} onPress={onDecode}>
          <KaotikaText style={styles.buttonText}>COLLECT</KaotikaText>
        </TouchableOpacity>

        {/* Conditionally render Ingredients needed text */}
        {showIngredientsText && (
          <KaotikaText style={styles.ingredientsText}>
            Ingredients needed: ...
          </KaotikaText>
        )}

        {/* Exit button */}
        <TouchableOpacity style={styles.exitButton} onPress={onClose}>
          <KaotikaText style={styles.buttonText}>X</KaotikaText>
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
    backgroundColor: 'rgba(128, 128, 128, 0.5)',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconImage: {
    width: '100%',
    height: '80%',
    resizeMode: 'contain',
  },
  ingredientsText: {
    color: 'white',
    fontSize: scale(14),
    fontWeight: 'bold',
    marginTop: scale(10),
    textAlign: 'center',
  },
  collectButton: {
    backgroundColor: 'rgba(0,0,0,0.5)',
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
    padding: scale(13),
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: scale(14),
    fontWeight: 'bold',
  },
});

export default ParchmentDisplay;
