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
import KaotikaBackground from '../../components/KaotikaBackground';
import KaotikaText from '../../components/KaotikaText';
const destinyImage = require('../../assets/img/backgrounds/destiny.png');
const loyalImage = require('../../assets/img/backgrounds/loyal.png');

const { width, height } = Dimensions.get('window');

const BETRAYAL_MESSAGE = 
  "To the wanderer who dares to defy their bloodline: forsake your kin and pledge your loyalty to the Brotherhood of Shadows. In return, claim 10,000 gold coins and the coveted Rotten Set of the Decrepit Betrayer. Your destiny awaits.";

const InnOfForgottenScreen = () => {
  const { playerData, setPlayerData } = usePlayerData();
  const [showInitialModal, setShowInitialModal] = useState(false);
  const [showChoiceModal, setShowChoiceModal] = useState(false);
  const [typedText, setTypedText] = useState('');
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const decideButtonScale = useRef(new Animated.Value(0)).current;
  const leftChoiceAnim = useRef(new Animated.Value(0)).current;
  const rightChoiceAnim = useRef(new Animated.Value(0)).current;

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

  const handleChoice = (choice) => {
    if (choice === 'accept') {
      setPlayerData(prev => ({
        ...prev,
        isBetrayer: true,
        gold: prev.gold + 10000,
      }));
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
    <View style={styles.container}>
      {/* Initial Message Modal */}
      <Modal
        visible={showInitialModal}
        transparent={true}
        animationType="none"
      >
        <Animated.View 
          style={[styles.modalOverlay, { opacity: fadeAnim }]}
        >
          <View style={styles.messageModalContent}>
            <KaotikaText style={styles.modalText}>
              {typedText}
            </KaotikaText>

            <Animated.View style={{ transform: [{ scale: decideButtonScale }] }}>
              <TouchableOpacity
                style={styles.decideButton}
                onPress={handleShowChoices}
              >
                <KaotikaText style={styles.decideButtonText}>DECIDE</KaotikaText>
              </TouchableOpacity>
            </Animated.View>
          </View>
        </Animated.View>
      </Modal>

      {/* Choice Modal */}
      <Modal
        visible={showChoiceModal}
        transparent={true}
        animationType="none"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.choicesContainer}>
            {/* Dark Choice - Left Side */}
            <Animated.View 
              style={[
                styles.choiceHalf,
                {
                  transform: [
                    { translateX: leftChoiceAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [-300, 0]
                    })},
                    { scale: leftChoiceAnim }
                  ]
                }
              ]}
            >
              <ImageBackground source={destinyImage} style={styles.choiceImage}>
                <TouchableOpacity
                  style={styles.choiceButton}
                  onPress={() => handleChoice('accept')}
                >
                  <KaotikaText style={styles.choiceTitle}>Accept Destiny</KaotikaText>
                </TouchableOpacity>
              </ImageBackground>
            </Animated.View>

            {/* Light Choice - Right Side */}
            <Animated.View 
              style={[
                styles.choiceHalf,
                {
                  transform: [
                    { translateX: rightChoiceAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [300, 0]
                    })},
                    { scale: rightChoiceAnim }
                  ]
                }
              ]}
            >
              <ImageBackground source={loyalImage} style={styles.choiceImage}>
                <TouchableOpacity
                  style={styles.choiceButton}
                  onPress={() => handleChoice('reject')}
                >
                  <KaotikaText style={styles.choiceTitle}>Remain Loyal</KaotikaText>
                </TouchableOpacity>
              </ImageBackground>
            </Animated.View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  choiceButton: {
    padding: 20,
    alignItems: 'center',
    width: '100%',
  },
  choiceTitle: {
    fontSize: 32,
    marginBottom: 20,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
});

export default InnOfForgottenScreen;
