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
import { useNavigation } from '@react-navigation/native';
import { usePlayerData } from '../../context/PlayerDataContext';
import KaotikaText from '../../components/KaotikaText';
import Lottie from 'lottie-react-native';
import { updatePlayerAttributes, checkAcolyteHasCapturedAngelo, updatePlayerBetrayer } from '../../api/api';
import AngeloCaptureSequence from '../../components/AngeloCapture';
import { useAngeloCatchContext } from '../../context/AngeloCatch';
import NavigateButton from '../../components/NavigateButton';
import { scale } from '../../utils/scaling';
import { useSocket } from '../../context/SocketContext';

const innForgottenBackground = require('../../assets/img/backgrounds/innForgottenScreen.png');
const destinyImage = require('../../assets/img/backgrounds/destiny.png');
const loyalImage = require('../../assets/img/backgrounds/loyal.png');
const goldParticlesAnimation = require('../../assets/img/animations/gold_rain.json');
const mudParticlesAnimation = require('../../assets/img/animations/rain.json');

const { width } = Dimensions.get('window');

const BETRAYAL_MESSAGE = 
  "To the wanderer who dares to defy their bloodline: forsake your kin and pledge your loyalty to the Brotherhood of Shadows. In return, claim 10,000 gold coins and the coveted Rotten Set of the Decrepit Betrayer. Your destiny awaits.";

const InnOfForgottenScreen: React.FC = () => {
  const navigation = useNavigation();
  const { playerData, setPlayerData } = usePlayerData();
  const {setIsAngeloCaught} = useAngeloCatchContext();
  const [showInitialModal, setShowInitialModal] = useState(false);
  const [showChoiceModal, setShowChoiceModal] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [showCaptureSequence, setShowCaptureSequence] = useState(false);
  const [captureComplete, setCaptureComplete] = useState(false);
  const [gameState, setGameState] = useState<'initial' | 'choice' | 'capture' | 'completed'>('initial');
  const [isCapturing, setIsCapturing] = useState(false);
  const [acolyteCaptureMessage, setAcolyteCaptureMessage] = useState('');
  const { socket } = useSocket();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const decideButtonScale = useRef(new Animated.Value(0)).current;
  const leftChoiceAnim = useRef(new Animated.Value(0)).current;
  const rightChoiceAnim = useRef(new Animated.Value(0)).current;

  /////////EVENT LISTENERS//////////////
  useEffect(() => {
    // Listen for Angelo capture events from other players
    socket.on('angeloCaptured', () => {
      console.log("ANOTHER ONE CAPTURED ANGELO");
      handleAngeloCapturedByOther();
    });

    return () => {
      socket.off('angeloCaptured');
    };
  }, []);

  useEffect(() => {
    if (playerData?.hasAngeloCaptured) {
      // setGameState('completed');
      setCaptureComplete(true);
      // return;
    }

    if (playerData && !playerData.isBetrayer && playerData.role === "ACOLYTE" && gameState === 'initial') {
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
  }, [playerData, gameState]);

  const handleShowChoices = () => {
    setShowInitialModal(false);
    setShowChoiceModal(true);
    setGameState('choice');
    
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
    setShowChoiceModal(false);

    if (choice === 'accept') {
      try {
        const result = await updatePlayerAttributes(playerData.email, { isBetrayer: true }); //updatePlayerBetrayer(playerData.email)
  
        if (result.success) {
          setPlayerData((prev) => ({
            ...prev,
            isBetrayer: true,
          }));
          setGameState('completed');
          navigation.navigate('HomeStack');
        }
      } catch (error) {
        console.error('Error while updating betrayal status:', error);
      }
    } else if (choice === 'reject') {
      const hasCapturedAngelo = await checkAcolyteHasCapturedAngelo();
  
      if (hasCapturedAngelo) {
        console.log('An acolyte has already captured Angelo, skipping capture sequence.');
        setAcolyteCaptureMessage("An acolyte has already captured Angelo, so you cannot capture him.");
        setGameState('completed');  // Skip the capture sequence if Angelo has been captured.
      } else {
        setGameState('capture');
        setShowCaptureSequence(true);
        setIsCapturing(true);
      }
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
    ]).start();
  };

  const handleAngeloCapturedByOther = () => {
    if (isCapturing) {
      setIsCapturing(false);
      setShowCaptureSequence(false);
    }
    
    setGameState('completed');
    setIsCapturing(false);
    setShowCaptureSequence(false);
    setIsAngeloCaught(true);
    renderCompletedState();
    setAcolyteCaptureMessage("An acolyte captured Angelo");
  };

  const handleCapture = async () => {
    try {
      socket.emit('captureAngelo');
      await updatePlayerAttributes(playerData.email, { 
        hasAngeloCaptured: true 
      });
      
      setPlayerData(prev => ({
        ...prev,
        hasAngeloCaptured: true
      }));
      // Don't set game state or capture complete here
      // Let the animation sequence complete first
    } catch (error) {
      console.error('Error updating capture status:', error);
    }
  };

  const handleCaptureComplete = () => {
    // Only update these states after the animation is complete
    setShowCaptureSequence(false);
    setCaptureComplete(true);
    setIsCapturing(false);
    setGameState('completed');
  };

  const renderCompletedState = () => {
    if (playerData?.isBetrayer) {
      return (
        <View style={styles.completedContainer}>
          <KaotikaText style={styles.completedText}>
            You have chosen to betray your bloodline and join the Brotherhood of Shadows.
          </KaotikaText>
        </View>
      );
    } else if (captureComplete && !acolyteCaptureMessage) {
      return (
        <View style={styles.completedContainer}>
          <KaotikaText style={styles.completedText}>
            You remained loyal and successfully captured Angelo.
          </KaotikaText>
        </View>
      );
    }
    return null;
  };

  return (
    <ImageBackground source={innForgottenBackground} style={styles.backgroundImage}>
      <NavigateButton label='Return to Map' screenName='Map' />
      <View style={styles.container}>
        {/* Show the message if an acolyte captured Angelo */}
        {acolyteCaptureMessage && (
          <View style={styles.messageContainer}>
            <KaotikaText>{acolyteCaptureMessage}</KaotikaText>
          </View>
        )}
  
        {/* Initial Betrayal Modal */}
        {gameState === 'initial' && (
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
        )}
  
        {/* Choice Modal */}
        {gameState === 'choice' && (
          <Modal visible={showChoiceModal} transparent={true} animationType="none">
            <View style={styles.modalOverlay}>
              <View style={styles.choicesContainer}>
                <Animated.View
                  style={[
                    styles.choiceHalf,
                    { 
                      transform: [
                        { translateX: leftChoiceAnim.interpolate({ inputRange: [0, 1], outputRange: [-300, 0] }) }, 
                        { scale: leftChoiceAnim }
                      ] 
                    },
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
                    { 
                      transform: [
                        { translateX: rightChoiceAnim.interpolate({ inputRange: [0, 1], outputRange: [300, 0] }) }, 
                        { scale: rightChoiceAnim }
                      ] 
                    },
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
        )}
  
        {/* Angelo Capture Sequence - Updated condition */}
        {((gameState === 'capture' && showCaptureSequence) || isCapturing) && (
          <AngeloCaptureSequence
            visible={true}
            onCapture={handleCapture}
            playerAvatar={playerData.avatar}
            onCaptureComplete={handleCaptureComplete}
          />
        )}
  
        {/* Completed State - Updated condition */}
        {gameState === 'completed' && !isCapturing && !showCaptureSequence && renderCompletedState()}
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
    width: '100%',
    height: '100%',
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
  completedContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  completedText: {
    color: '#d4af37',
    fontSize: 32,
    textAlign: 'center',
    textShadowColor: 'rgba(212, 175, 55, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: 20,
    borderRadius: 10,
  },
  messageContainer: {
    flex: 1,  // This will make it take up the whole screen
    justifyContent: 'center',  // Centers content vertically
    alignItems: 'center',  // Centers content horizontally
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',  // Semi-transparent background
    borderRadius: 10,
    padding: 20,
  },
});

export default InnOfForgottenScreen;


