import React, {useEffect, useState} from 'react';
import { View, Text, NativeModules, Button, Image, StyleSheet, TouchableOpacity} from 'react-native';
import KaotikaText from '../../components/KaotikaText';
import KaotikaBackground from '../../components/KaotikaBackground';
import { useSocket } from '../../context/SocketContext';
import { usePlayerData } from '../../context/PlayerDataContext';
import { scale } from '../../utils/scaling';
import TowerItemsModal from '../../components/TowerStack/TowerItemsModal';
import { useParchmentContext } from '../../context/ParchmentContext';
import styled from 'styled-components/native';
import { BLUE_BACKGROUND } from '../../constants/constants';
import { getParchmentIngredients } from '../../api/api';

// -- IMAGES -- //;
const backgroundImage = require('../../assets/img/backgrounds/TowerBackground.png');
const iconParchment = require('../../assets/img/TowerStack/blured_parchment.png');
const iconIngredientsBag = require('../../assets/img/TowerStack/ingredients_bag.png');

function TowerDoorScreen() {
  const { socket, socketId } = useSocket();
  const { setPlayerData } = usePlayerData();
  const { parchmentStatus, setParchmentStatus, towerIngredientsStatus, setTowerIngredientsStatus } = useParchmentContext();
  const [activeIcon, setActiveIcon] = useState(null); // Track which icon is active
  const [isIngredientsBagVisible, setIngredientsBagVisible] = useState(false); // Track Ingredients Bag visibility
  const [parchmentIngredients, setParchmentIngredients] = useState(null);

  // --------------------------- //
  // -----   USE EFFECTS   ----- //
  // --------------------------- //

  useEffect(() => {

    (async () => {
      // Get the parchment ingredients
      const parchemntIngredientsResponse = await getParchmentIngredients();

      // Valide if the response is successful
      if (!parchemntIngredientsResponse?.success) return;
      let parchmentIngredients = parchemntIngredientsResponse.data;
      
      // We want to show only the ingredients with cleanse_parchment effect.
      parchmentIngredients = parchmentIngredients.filter(ingredient => ingredient.effects.includes("cleanse_parchment"));

      // We want to store just the name of the ingredient
      parchmentIngredients = parchmentIngredients.map((ingredient: { name: string; }) => ingredient.name);

      setParchmentIngredients(parchmentIngredients);
    })();

  }, []);

  useEffect(() => {
    if (socket) {
      socket.on('toggleInsideTower', (response) => {
        console.log("Response received on Tower Door Screen:", response);
        const newPlayerData = response?.playerData;

        if (!newPlayerData) {
          console.log("Data received from the event 'toggleInsideTower' has no playerData value");
          return;
        }

        setPlayerData((prevPlayerData) => ({
          ...prevPlayerData,
          isInsideTower: newPlayerData.isInsideTower,
        }));
        
      });
    }

    return () => {
      if (socket) {
        socket.off('toggleInsideTower');
      }
    };
  }, [socket]);

  // ------------------------------- //
  // -----   MODAL FUNCTIONS   ----- //
  // ------------------------------- //

  const handleCollect = () => {
    if (activeIcon === 'parchment') setParchmentStatus(true)
    if (activeIcon === 'ingredientsBag') setTowerIngredientsStatus(true)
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

      {/* Modal component for active icon */}
      <TowerItemsModal
        image={activeIcon === 'parchment' ? iconParchment : iconIngredientsBag}
        isVisible={!!activeIcon} // Wether active icon has a value or not
        onClose={() => setActiveIcon(null)}
        handleCollect={handleCollect}
        parchmentIngredients={parchmentIngredients}
        showIngredientsText={activeIcon === 'parchment'}
        collected={activeIcon === 'parchment' ? parchmentStatus : towerIngredientsStatus}
      />
      
      <View style={styles.view}>
      
        <Row flexDirection='row'>
          <KaotikaText fontSize={28}>You have to collect the <KaotikaText fontSize={28} color='brown'>parchment</KaotikaText> and the <KaotikaText fontSize={28} color='brown'>ingredients bag</KaotikaText> to be able to create the <KaotikaText fontSize={28} color='purple'>Purification Potion</KaotikaText></KaotikaText>
        </Row>

        <Row flexDirection='row'>

          {/* Parchment Button */}
          {!activeIcon && (
            <TouchableOpacity
              onPress={handleParchmentClick}
              style={styles.parchmentButton}
              >
              <Image source={iconParchment} style={styles.parchmentButtonImage} />
            </TouchableOpacity>
          )}

          {/* Ingredients Bag Button */}
          {isIngredientsBagVisible && !activeIcon && (
            <TouchableOpacity
            style={styles.ingredientsBagButton}
            onPress={handleIngredientsBagClick}
            >
              <Image source={iconIngredientsBag} style={styles.ingredientsBagButtonImage} />
            </TouchableOpacity>
          )}
        </Row>

        <Row background={true}> 

          {parchmentStatus ? 
            <KaotikaText color='green'>You have collected the parchment</KaotikaText>
            :
            <KaotikaText color='red'>You have not collected the parchment</KaotikaText>
          }

          {towerIngredientsStatus ? 
            <KaotikaText color='green'>You have collected the ingredients bag</KaotikaText>
            :
            <KaotikaText color='red'>You have not collected the ingredients bag</KaotikaText>
          }
        </Row>


      </View> 

    </KaotikaBackground>
  );
}

const Row = styled.View<{ flexDirection?: string; background?: boolean}>`
	flex-direction: ${props => props.flexDirection};
	align-items:center;
	justify-content:center;
	gap: 10px;
  margin: 10px 0px;
  padding: ${scale(15)}px;
  background: ${props => props.background ? 'rgba(0,0,0,.7)' : 'transparent'}
`

const styles = StyleSheet.create({
  view:  {
    flex:1, 
    alignItems: 'center',
    justifyContent: 'center', 
    flexDirection: 'column'
  },
  parchmentButton: {
    width: scale(150),
    height: scale(150),
  },
  ingredientsBagButton: {
    width: scale(150),
    height: scale(150),
  },
  parchmentButtonImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  ingredientsBagButtonImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
 
 
});


export default TowerDoorScreen;

