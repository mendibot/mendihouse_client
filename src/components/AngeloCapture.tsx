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
  const [isVisible, setIsVisible] = useState(visible);
  const [showCaptureModal, setShowCaptureModal] = useState(visible);
  const [showCongratulations, setShowCongratulations] = useState(false);
  const [captureInProgress, setCaptureInProgress] = useState(false);
  const [showCaptureParticles, setShowCaptureParticles] = useState(false);

  const playerPosition = useRef(new Animated.ValueXY({ x: width / 2, y: height - 100 })).current;
  const captureModalScale = useRef(new Animated.Value(0)).current;
  const congratsScale = useRef(new Animated.Value(0)).current;
  const arrowAnimation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      setIsVisible(true);
      resetAnimationState();
      startInitialAnimations();
    }
  }, [visible]);

  const resetAnimationState = () => {
    setShowCaptureModal(true);
    setShowCongratulations(false);
    setCaptureInProgress(false);
    setShowCaptureParticles(false);
    playerPosition.setValue({ x: width / 2, y: height - 100 });
    captureModalScale.setValue(0);
    congratsScale.setValue(0);
  };

  const startInitialAnimations = () => {
    startArrowAnimation();
    showCaptureIndicator();
  };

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
    
    // Move to Angelo position
    Animated.timing(playerPosition, {
      toValue: { x: width * 0.2, y: height * 0.2 },
      duration: 1000,
      useNativeDriver: true,
    }).start(() => {
      setShowCaptureParticles(true);
      
      // Struggle animation
      const struggleAnimation = () => {
        Animated.sequence([
          Animated.timing(playerPosition, {
            toValue: {
              x: width * 0.2 + 10,
              y: height * 0.2 + 10
            },
            duration: 150,
            useNativeDriver: true,
          }),
          Animated.timing(playerPosition, {
            toValue: {
              x: width * 0.2 - 10,
              y: height * 0.2 - 10
            },
            duration: 150,
            useNativeDriver: true,
          }),
        ]).start((finished) => {
          if (finished) {
            struggleCount++;
            if (struggleCount < 6) {
              struggleAnimation();
            } else {
              // After struggle completes, show congratulations
              setTimeout(() => {
                showCongratulationsModal();
              }, 500);
            }
          }
        });
      };

      let struggleCount = 0;
      struggleAnimation();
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
        duration: 500,
        useNativeDriver: true,
      }).start(() => {
        setShowCongratulations(false);
        setCaptureInProgress(false);
        setShowCaptureParticles(false);
        setIsVisible(false);
        onCaptureComplete?.();
      });
    }, 3000);
  };

  if (!isVisible) return null;

  return (
    <View style={StyleSheet.absoluteFill}>
      {/* Angelo Image and Arrow */}
      <View style={styles.angeloContainer}>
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
                    translateY: arrowAnimation.interpolate({
                      inputRange: [0, 1],
                      outputRange: [-20, 20],
                    }),
                  },
                ],
              },
            ]}
          >
            <TouchableOpacity onPress={handleCapture}>
              <View style={styles.arrow}>
                <KaotikaText style={styles.catchText}>Grab</KaotikaText>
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
        {showCaptureParticles && (
          <Lottie
            source={require('../assets/img/animations/explosive.json')}
            autoPlay
            loop
            speed={0.5}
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
              speed={0.5}
              style={styles.congratsSparkle}
            />
            <KaotikaText style={styles.congratsText}>
              Congratulations!{'\n'}Angelo has been captured!
            </KaotikaText>
          </Animated.View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  angeloContainer: {
    position: 'absolute',
    top: height * 0.2,
    left: width * 0.2,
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
    top: -60,
    left: 40,
  },
  arrow: {
    backgroundColor: '#2a2a2a',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#d4af37',
  },
  catchText: {
    color: '#d4af37',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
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
    width: 200,
    height: 200,
    top: -70,
    left: -70,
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
    width: '200%',
    height: '200%',
  },
});

export default AngeloCaptureSequence;

