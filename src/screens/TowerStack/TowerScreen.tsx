import React, {useEffect, useState} from 'react';
import { View, Text, NativeModules, Button, Image, StyleSheet, TouchableOpacity} from 'react-native';
import KaotikaText from '../../components/KaotikaText';
import KaotikaBackground from '../../components/KaotikaBackground';
import { useSocket } from '../../context/SocketContext';
import { usePlayerData } from '../../context/PlayerDataContext';
import { scale } from '../../utils/scaling';
import IconDisplay from '../../components/IconDisplay';

// -- IMAGES -- //;
const backgroundImage = require('../../assets/img/backgrounds/TowerBackground.png');
const iconParchment = require('../../assets/img/blurred_parchment.png');
const iconIngredientsBag = require('../../assets/img/ingredientsBag.png');

function TowerDoorScreen() {
  const { socket, socketId } = useSocket();
  const { setPlayerData } = usePlayerData();
  const [activeIcon, setActiveIcon] = useState(null); // Track which icon is active
  const [isIngredientsBagVisible, setIngredientsBagVisible] = useState(false); // Track Ingredients Bag visibility

  useEffect(() => {
    if (socket) {
      socket.on('toggleInsideTower', (response) => {
        console.log("Response received on Tower Door Screen:", response);
        const newPlayerData = response?.playerData;

        if (!newPlayerData) {
          console.log("Data received from the event 'toggleInsideTower' has no playerData value");
          return;
        }

        setPlayerData(newPlayerData);
      });
    }

    return () => {
      if (socket) {
        socket.off('toggleInsideTower');
      }
    };
  }, [socket]);

  const handleCollect = () => {
    console.log("Collect button pressed!");
    setActiveIcon(null); // Close the modal after collecting
  };

  const handleParchmentClick = () => {
    setActiveIcon('parchment'); // Set active icon to Parchment
    setIngredientsBagVisible(true); 
  };

  const handleIngredientsBagClick = () => {
    setActiveIcon('ingredientsBag'); // Set active icon to IngredientsBag
  };

  return (
    <KaotikaBackground source={backgroundImage}>
      <KaotikaText fontSize={scale(40)} style={{ padding: scale(10) }}>
        Inside Tower.
      </KaotikaText>

      {/* Parchment Button */}
      {!activeIcon && (
        <TouchableOpacity
          onPress={handleParchmentClick}
          style={styles.smallParchmentButton}
        >
          <Image source={iconParchment} style={styles.smallParchmentImage} />
        </TouchableOpacity>
      )}

      {/* Ingredients Bag Button */}
      {isIngredientsBagVisible && !activeIcon && (
        <TouchableOpacity
          style={styles.ingredientsBagButton}
          onPress={handleIngredientsBagClick}
        >
          <Image source={iconIngredientsBag} style={styles.smallParchmentImage} />
        </TouchableOpacity>
      )}

      {/* IconDisplay component for active icon */}
      <IconDisplay
        image={activeIcon === 'parchment' ? iconParchment : iconIngredientsBag}
        visible={!!activeIcon} //active icon has a value
        onClose={() => setActiveIcon(null)}
        onDecode={handleCollect}
        showIngredientsText={activeIcon === 'parchment'} // Show text only for Parchment
      />
    </KaotikaBackground>
  );
}

const styles = StyleSheet.create({
  smallParchmentButton: {
    position: 'absolute',
    bottom: scale(50),
    left: '50%',
    transform: [{ translateX: -scale(75) }],
    zIndex: 0,
  },
  smallParchmentImage: {
    width: scale(150),
    height: scale(150),
    resizeMode: 'contain',
  },
  ingredientsBagButton: {
    position: 'absolute',
    bottom: scale(150),
    left: '60%',
    transform: [{ translateX: -scale(75) }],
    zIndex: 1,
  },
});

export default TowerDoorScreen;

