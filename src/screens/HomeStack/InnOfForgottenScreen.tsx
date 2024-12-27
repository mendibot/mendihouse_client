import React, { useEffect, useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  Modal,
  TouchableOpacity,
  Dimensions,
  Animated,
} from 'react-native';
import { usePlayerData } from '../../context/PlayerDataContext';
import KaotikaBackground from '../../components/KaotikaBackground';
import KaotikaText from '../../components/KaotikaText';

const { width, height } = Dimensions.get('window');

const BETRAYAL_MESSAGE = 
  "To the wanderer who dares to defy their bloodline: forsake your kin and pledge your loyalty to the Brotherhood of Shadows. In return, claim 10,000 gold coins and the coveted Rotten Set of the Decrepit Betrayer. Your destiny awaits.";

const InnOfForgottenScreen = () => {
  const { playerData, setPlayerData } = usePlayerData();
  const [showModal, setShowModal] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [showButtons, setShowButtons] = useState(false);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const buttonScale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (playerData && !playerData.isBetrayer) {
      setShowModal(true);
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
          setShowButtons(true);
          Animated.spring(buttonScale, {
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

  const handleChoice = (choice) => {
    if (choice === 'accept') {
      setPlayerData(prev => ({
        ...prev,
        isBetrayer: true,
        gold: prev.gold + 10000,
      }));
    }

    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(buttonScale, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      })
    ]).start(() => setShowModal(false));
  };

  return (
    <View style={styles.container}>
      <Modal
        visible={showModal}
        transparent={true}
        animationType="none"
      >
        <Animated.View 
          style={[
            styles.modalOverlay,
            { opacity: fadeAnim }
          ]}
        >
          <View style={styles.modalContent}>
            <KaotikaText style={styles.modalText}>
              {typedText}
            </KaotikaText>

            {showButtons && (
              <View style={styles.buttonContainer}>
                <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
                  <TouchableOpacity
                    style={[styles.choiceButton, styles.acceptButton]}
                    onPress={() => handleChoice('accept')}
                  >
                    <KaotikaText style={styles.buttonText}>Accept Destiny</KaotikaText>
                  </TouchableOpacity>
                </Animated.View>

                <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
                  <TouchableOpacity
                    style={[styles.choiceButton, styles.rejectButton]}
                    onPress={() => handleChoice('reject')}
                  >
                    <KaotikaText style={styles.buttonText}>Remain Loyal</KaotikaText>
                  </TouchableOpacity>
                </Animated.View>
              </View>
            )}
          </View>
        </Animated.View>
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
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#1a1a1a',
    padding: 30,
    borderRadius: 15,
    width: width * 0.85,
    borderWidth: 2,
    borderColor: '#4a4a4a',
    elevation: 10,
  },
  modalText: {
    color: '#d4af37',
    fontSize: 22,
    lineHeight: 30,
    textAlign: 'center',
    textShadowColor: 'rgba(212, 175, 55, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  buttonContainer: {
    marginTop: 30,
    gap: 15,
  },
  choiceButton: {
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 2,
    elevation: 5,
  },
  acceptButton: {
    backgroundColor: '#4a0000',
    borderColor: '#8b0000',
  },
  rejectButton: {
    backgroundColor: '#1a1a1a',
    borderColor: '#4a4a4a',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
});

export default InnOfForgottenScreen;