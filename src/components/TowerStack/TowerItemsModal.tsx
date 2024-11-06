import React from 'react';
import { View, Image, TouchableOpacity, Text, StyleSheet } from 'react-native';
import KaotikaText from '../KaotikaText'
import { scale } from '../../utils/scaling';
import { BLUE_BACKGROUND, MAIN_BORDER_COLOR } from '../../constants/constants';
import Ingredient from '../LaboratoryStack/Ingredient';

const TowerItemsModal = ({ image, isVisible, onClose, handleCollect, showIngredientsText, parchmentIngredients, collected }) => {
  
  if (!isVisible) return null;

  return (
    <View style={styles.overlay}>

      <View style={styles.container}>
        
        <Image source={image} style={styles.iconImage} />

        {/* Collected Button */}
        {!collected && (
          <TouchableOpacity style={styles.collectButton} onPress={handleCollect}>
            <KaotikaText style={styles.buttonText}>COLLECT</KaotikaText>
          </TouchableOpacity>
        )}

        {/* Conditionally render Ingredients needed text */}
        {showIngredientsText && (
          <>
          <KaotikaText fontSize={22} style={styles.ingredientsText}>
            Ingredients needed to create the <KaotikaText color='purple'>Purification Potion:</KaotikaText> 
          </KaotikaText>
          {parchmentIngredients.map((ingredient, index) => <KaotikaText key={index} fontSize={22} color='orange'>{ingredient}</KaotikaText>)}
          </>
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
    zIndex:1,
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: '80%',
    height: '75%',
    backgroundColor: BLUE_BACKGROUND,
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: MAIN_BORDER_COLOR,
  },
  iconImage: {
    width: '90%',
    height: '50%',
    resizeMode: 'contain',
  },
  ingredientsText: {
    color: 'white',
    marginVertical: scale(10),
  },
  collectButton: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingVertical: scale(10),
    paddingHorizontal: scale(20),
    marginTop: scale(10),
    borderRadius: 5,
    borderWidth: 1,
    borderColor: MAIN_BORDER_COLOR,
  },
  exitButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: scale(13),
    borderRadius: 5,
    opacity: .8,
    borderWidth: 1,
    borderColor: MAIN_BORDER_COLOR,
  },
  buttonText: {
    color: 'white',
    fontSize: scale(14),
  },
});

export default TowerItemsModal;
