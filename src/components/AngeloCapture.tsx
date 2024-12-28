import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Modal,
  TouchableOpacity,
  Animated,
  Image,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Lottie from 'lottie-react-native';
import KaotikaText from './KaotikaText';

const { width, height } = Dimensions.get('window');

interface AngeloCaptureSequenceProps {
  visible: boolean;
  onCapture: () => void;
  playerAvatar: string;
  onCaptureComplete?: () => void;
}

const AngeloCaptureSequence: React.FC<AngeloCaptureSequenceProps> = ({
  visible,
  onCapture,
  playerAvatar,
  onCaptureComplete,
}) => {
  const [showCaptureModal, setShowCaptureModal] = useState(visible);
  const [showCongratulations, setShowCongratulations] = useState(false);
  const [captureInProgress, setCaptureInProgress] = useState(false);

  const playerPosition = useRef(new Animated.ValueXY({ x: width / 2, y: height - 100 })).current;
  const captureModalScale = useRef(new Animated.Value(0)).current;
  const congratsScale = useRef(new Animated.Value(0)).current;
  const arrowAnimation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    setShowCaptureModal(visible);
    if (visible) {
      // Reset positions and animations
      playerPosition.setValue({ x: width / 2, y: height - 100 });
      captureModalScale.setValue(0);
      congratsScale.setValue(0);
      
      // Start animations
      startArrowAnimation();
      showCaptureIndicator();
    }
  }, [visible]);

  const startArrowAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(arrowAnimation, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(arrowAnimation, {
          toValue: 0,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const showCaptureIndicator = () => {
    Animated.spring(captureModalScale, {
      toValue: 1,
      tension: 40,
      friction: 7,
      useNativeDriver: true,
    }).start();
  };

  const handleCapture = () => {
    setCaptureInProgress(true);
    setShowCaptureModal(false);
    onCapture();
    
    // Even slower animation sequence
    Animated.sequence([
      Animated.spring(playerPosition, {
        toValue: { x: width * 0.2, y: 50 },
        tension: 10, // Further reduced tension for slower movement
        friction: 8,
        useNativeDriver: true,
        duration: 6000, // Doubled duration
      }),
      Animated.spring(playerPosition, {
        toValue: { x: width * 0.2 + 10, y: 60 },
        tension: 15, // Further reduced tension
        friction: 6,
        useNativeDriver: true,
        duration: 6000, // Doubled duration
      }),
    ]).start(() => {
      showCongratulationsModal();
    });
  };

  const showCongratulationsModal = () => {
    setShowCongratulations(true);
    Animated.spring(congratsScale, {
      toValue: 1,
      tension: 40,
      friction: 7,
      useNativeDriver: true,
    }).start();

    setTimeout(() => {
      Animated.timing(congratsScale, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        setShowCongratulations(false);
        setCaptureInProgress(false);
        onCaptureComplete?.();
      });
    }, 3000);
  };

  return (
    <>
      {/* Angelo Image and Arrow */}
      <View style={[styles.angeloContainer, { left: width * 0.15 }]}>
        <Image 
          source={require('../assets/icons/Angelo.png')} 
          style={styles.angeloImage} 
        />
        
        {showCaptureModal && !captureInProgress && (
          <Animated.View
            style={[
              styles.arrowContainer,
              {
                transform: [
                  {
                    translateX: arrowAnimation.interpolate({
                      inputRange: [0, 1],
                      outputRange: [-10, 10],
                    }),
                  },
                  {
                    rotate: arrowAnimation.interpolate({
                      inputRange: [0, 1],
                      outputRange: ['0deg', '10deg'],
                    }),
                  },
                ],
              },
            ]}
          >
            <TouchableOpacity onPress={handleCapture}>
              <View style={styles.arrow}>
                <KaotikaText style={styles.captureText}>CAPTURE!</KaotikaText>
              </View>
            </TouchableOpacity>
          </Animated.View>
        )}
      </View>

      {/* Player Avatar */}
      <Animated.View
        style={[
          styles.playerAvatar,
          {
            transform: [
              { translateX: playerPosition.x },
              { translateY: playerPosition.y },
            ],
          },
        ]}
      >
        <Image
          source={{ uri: playerAvatar }}
          style={styles.avatarImage}
        />
        {captureInProgress && (
          <Lottie
            source={require('../assets/img/animations/explosive.json')}
            autoPlay
            loop
            speed={0.15} // Slowed down to 1/6 speed
            style={styles.sparkleAnimation}
          />
        )}
      </Animated.View>

      {/* Congratulations Modal */}
      <Modal visible={showCongratulations} transparent={true} animationType="none">
        <View style={styles.modalOverlay}>
          <Animated.View
            style={[
              styles.congratsModal,
              { transform: [{ scale: congratsScale }] },
            ]}
          >
            <Lottie
              source={require('../assets/img/animations/explosive.json')}
              autoPlay
              loop
              speed={0.15} // Slowed down to 1/6 speed
              style={styles.congratsSparkle}
            />
            <KaotikaText style={styles.congratsText}>
              CONGRATULATIONS!{'\n'}Angelo has been captured!
            </KaotikaText>
          </Animated.View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  angeloContainer: {
    position: 'absolute',
    top: 20,
    alignItems: 'center',
    zIndex: 1,
  },
  angeloImage: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
  },
  arrowContainer: {
    position: 'absolute',
    top: -40,
    right: -60, // Adjusted to be more inside the screen
  },
  arrow: {
    backgroundColor: '#2a2a2a',
    padding: 10,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#d4af37',
    transform: [{ rotate: '45deg' }],
  },
  captureText: {
    color: '#d4af37',
    fontSize: 20,
    textAlign: 'center',
    transform: [{ rotate: '-45deg' }],
    textShadowColor: 'rgba(212, 175, 55, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 5,
  },
  playerAvatar: {
    position: 'absolute',
    width: 60,
    height: 60,
    zIndex: 2,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 30,
  },
  sparkleAnimation: {
    position: 'absolute',
    width: 100,
    height: 100,
    top: -20,
    left: -20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  congratsModal: {
    backgroundColor: '#1a1a1a',
    padding: 40,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#d4af37',
    alignItems: 'center',
    justifyContent: 'center',
  },
  congratsText: {
    color: '#d4af37',
    fontSize: 32,
    textAlign: 'center',
    textShadowColor: 'rgba(212, 175, 55, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  congratsSparkle: {
    position: 'absolute',
    width: '150%',
    height: '150%',
  },
});

export default AngeloCaptureSequence;