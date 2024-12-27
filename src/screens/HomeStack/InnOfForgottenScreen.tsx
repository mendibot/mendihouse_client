import React, { useEffect, useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  Modal,
  TouchableOpacity,
  Dimensions,
  Animated,
  ImageBackground,
} from 'react-native';
import { usePlayerData } from '../../context/PlayerDataContext';
import KaotikaText from '../../components/KaotikaText';
import Lottie from 'lottie-react-native';
import { updatePlayerAttributes } from '../../api/api';

const innForgottenBackground = require('../../assets/img/backgrounds/innForgottenScreen.png');
const destinyImage = require('../../assets/img/backgrounds/destiny.png');
const loyalImage = require('../../assets/img/backgrounds/loyal.png');
const goldParticlesAnimation = require('../../assets/img/animations/gold_rain.json');
const mudParticlesAnimation = require('../../assets/img/animations/rain.json');

const { width, height } = Dimensions.get('window');

const BETRAYAL_MESSAGE = 
  "To the wanderer who dares to defy their bloodline: forsake your kin and pledge your loyalty to the Brotherhood of Shadows. In return, claim 10,000 gold coins and the coveted Rotten Set of the Decrepit Betrayer. Your destiny awaits.";

const InnOfForgottenScreen: React.FC = () => {
  const { playerData, setPlayerData } = usePlayerData();
  const [showInitialModal, setShowInitialModal] = useState(false);
  const [showChoiceModal, setShowChoiceModal] = useState(false);
  const [typedText, setTypedText] = useState('');

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const decideButtonScale = useRef(new Animated.Value(0)).current;
  const leftChoiceAnim = useRef(new Animated.Value(0)).current;
  const rightChoiceAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    console.log("el isBetrayer del player: " + playerData.isBetrayer);
  })

  useEffect(() => {
    if (playerData && !playerData.isBetrayer) {
      setShowInitialModal(true);
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }).start();

      let index = 0;
      const textInterval = setInterval(() => {
        if (index <= BETRAYAL_MESSAGE.length) {
          setTypedText(BETRAYAL_MESSAGE.slice(0, index));
          index++;
        } else {
          clearInterval(textInterval);
          Animated.spring(decideButtonScale, {
            toValue: 1,
            tension: 40,
            friction: 7,
            useNativeDriver: true,
          }).start();
        }
      }, 30);

      return () => clearInterval(textInterval);
    }
  }, [playerData]);

  const handleShowChoices = () => {
    setShowInitialModal(false);
    setShowChoiceModal(true);
    
    Animated.parallel([
      Animated.spring(leftChoiceAnim, {
        toValue: 1,
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.spring(rightChoiceAnim, {
        toValue: 1,
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleChoice = async (choice: 'accept' | 'reject') => {
    if (choice === 'accept') {
      try {
        // Update the local state first to reflect the choice immediately

  
        // Make the API call to update the player's betrayal status on the backend
        const result = await updatePlayerAttributes(playerData.email, { isBetrayer: true });
  
        if (result.success) {
          setPlayerData((prev) => ({
            ...prev,
            isBetrayer: true, 
          })); /////////THIS IS NOT WORKING
          console.log('Betrayal status updated successfully')
          // setPlayerData(result.data.data); // Update the player data with the response from the backend
        } else {
          console.error('Failed to update betrayal status:', result.error);
        }
      } catch (error) {
        console.error('Error while updating betrayal status:', error);
      }
    } else if (choice === 'reject') {
      // try {
      //   // Update the local state first to reflect the choice immediately
      //   setPlayerData((prev) => ({
      //     ...prev,
      //     isBetrayer: false, // Update the isBetrayer field to false
      //   }));
  
      //   // Make the API call to update the player's betrayal status on the backend
      //   const result = await updatePlayerAttributes(playerData.email, { isBetrayer: false });
  
      //   if (result.success) {
      //     console.log('Betrayal status updated successfully:', result.data);
      //     setPlayerData(result.data); // Update the player data with the response from the backend
      //   } else {
      //     console.error('Failed to update betrayal status:', result.error);
      //   }
      // } catch (error) {
      //   console.error('Error while updating betrayal status:', error);
      // }
    }

    Animated.parallel([
      Animated.timing(leftChoiceAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(rightChoiceAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start(() => setShowChoiceModal(false));
  };

  return (
    <ImageBackground source={innForgottenBackground} style={styles.backgroundImage}>
      <View style={styles.container}>
        {/********* Modals ********/}
        <Modal visible={showInitialModal} transparent={true} animationType="none">
          <Animated.View style={[styles.modalOverlay, { opacity: fadeAnim }]}>
            <View style={styles.messageModalContent}>
              <KaotikaText style={styles.modalText}>{typedText}</KaotikaText>
              <Animated.View style={{ transform: [{ scale: decideButtonScale }] }}>
                <TouchableOpacity style={styles.decideButton} onPress={handleShowChoices}>
                  <KaotikaText style={styles.decideButtonText}>DECIDE</KaotikaText>
                </TouchableOpacity>
              </Animated.View>
            </View>
          </Animated.View>
        </Modal>

        <Modal visible={showChoiceModal} transparent={true} animationType="none">
          <View style={styles.modalOverlay}>
            <View style={styles.choicesContainer}>
              <Animated.View
                style={[
                  styles.choiceHalf,
                  { transform: [{ translateX: leftChoiceAnim.interpolate({ inputRange: [0, 1], outputRange: [-300, 0] }) }, { scale: leftChoiceAnim }] },
                ]}
              >
                <ImageBackground source={destinyImage} style={styles.choiceImage}>
                  <Lottie source={goldParticlesAnimation} autoPlay loop style={styles.particleAnimation} />
                  <TouchableOpacity onPress={() => handleChoice('accept')}>
                    <KaotikaText fontSize={32} bold={true}>ACCEPT DESTINY</KaotikaText>
                  </TouchableOpacity>
                </ImageBackground>
              </Animated.View>

              <Animated.View
                style={[
                  styles.choiceHalf,
                  { transform: [{ translateX: rightChoiceAnim.interpolate({ inputRange: [0, 1], outputRange: [300, 0] }) }, { scale: rightChoiceAnim }] },
                ]}
              >
                <ImageBackground source={loyalImage} style={styles.choiceImage}>
                  <Lottie source={mudParticlesAnimation} autoPlay loop style={styles.particleAnimation} />
                  <TouchableOpacity onPress={() => handleChoice('reject')}>
                    <KaotikaText fontSize={32} bold={true}>REMAIN LOYAL</KaotikaText>
                  </TouchableOpacity>
                </ImageBackground>
              </Animated.View>
            </View>
          </View>
        </Modal>
        {/************************/}
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    flex: 1,
    resizeMode: 'cover',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  messageModalContent: {
    backgroundColor: '#1a1a1a',
    padding: 40,
    borderRadius: 15,
    width: width * 0.9,
    borderWidth: 2,
    borderColor: '#4a4a4a',
    elevation: 10,
  },
  modalText: {
    color: '#d4af37',
    fontSize: 28,
    lineHeight: 36,
    textAlign: 'center',
    textShadowColor: 'rgba(212, 175, 55, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  decideButton: {
    marginTop: 40,
    backgroundColor: '#2a2a2a',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#d4af37',
    alignSelf: 'center',
  },
  decideButtonText: {
    color: '#d4af37',
    fontSize: 24,
    letterSpacing: 3,
    textShadowColor: 'rgba(212, 175, 55, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 5,
  },
  choicesContainer: {
    flexDirection: 'row',
    width: width,
    height: height,
  },
  choiceHalf: {
    flex: 1,
  },
  choiceImage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  particleAnimation: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
});

export default InnOfForgottenScreen;


