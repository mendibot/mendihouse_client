import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Modal,
  TouchableOpacity,
  Animated,
  Image,
  StyleSheet,
  Dimensions,
  Easing,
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
  const [showCaptureModal, setShowCaptureModal] = useState(false);
  const [showCongratulations, setShowCongratulations] = useState(false);
  const [captureInProgress, setCaptureInProgress] = useState(false);
  const [showCaptureParticles, setShowCaptureParticles] = useState(false);
  const [angeloVisible, setAngeloVisible] = useState(true);

  const playerPosition = useRef(new Animated.ValueXY({ x: width / 2, y: height - 100 })).current;
  const captureModalScale = useRef(new Animated.Value(0)).current;
  const congratsScale = useRef(new Animated.Value(0)).current;
  const angeloPosition = useRef(new Animated.Value(0)).current;
  const angeloOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (visible) {
      setIsVisible(true);
      resetAnimationState();
      startPeekSequence();
    }
  }, [visible]);

  const resetAnimationState = () => {
    setShowCaptureModal(false);
    setShowCongratulations(false);
    setCaptureInProgress(false);
    setShowCaptureParticles(false);
    setAngeloVisible(true);
    playerPosition.setValue({ x: width / 2, y: height - 100 });
    captureModalScale.setValue(0);
    congratsScale.setValue(0);
    angeloPosition.setValue(1);
    angeloOpacity.setValue(1);
  };

  const startPeekSequence = () => {
    const createPeekAnimation = () => {
      if (captureInProgress) return;

      captureModalScale.setValue(0);

      Animated.sequence([
        Animated.timing(angeloPosition, {
          toValue: 0,
          duration: 1200,
          easing: Easing.bezier(0.4, 0, 0.2, 1),
          useNativeDriver: true,
        }),
        Animated.timing(captureModalScale, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.delay(2000),
        Animated.parallel([
          Animated.timing(captureModalScale, {
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
          }),
          Animated.timing(angeloPosition, {
            toValue: 1,
            duration: 500,
            easing: Easing.back(2),
            useNativeDriver: true,
          }),
        ]),
        Animated.delay(2000),
      ]).start(() => {
        if (!captureInProgress) {
          createPeekAnimation();
        }
      });

      setTimeout(() => {
        if (!captureInProgress) {
          setShowCaptureModal(true);
        }
      }, 1200);
    };

    createPeekAnimation();
  };

  const handleCapture = () => {
    setCaptureInProgress(true);
    setShowCaptureModal(false);
    onCapture();
    
    const targetX = width * 0.15;
    const targetY = (height * 0.5) - 60;

    // Animate player to Angelo's position
    Animated.timing(playerPosition, {
      toValue: { x: targetX, y: targetY },
      duration: 1000,
      useNativeDriver: true,
    }).start(() => {
      setShowCaptureParticles(true);
      
      // Start struggle animation
      let struggleCount = 0;
      const struggleAnimation = () => {
        Animated.sequence([
          // Move right and down
          Animated.timing(playerPosition, {
            toValue: { x: targetX + 10, y: targetY + 10 },
            duration: 150,
            useNativeDriver: true,
          }),
          // Move left and up
          Animated.timing(playerPosition, {
            toValue: { x: targetX - 10, y: targetY - 10 },
            duration: 150,
            useNativeDriver: true,
          }),
        ]).start((finished) => {
          if (finished) {
            struggleCount++;
            if (struggleCount < 6) {
              struggleAnimation();
            } else {
              // Fade out Angelo
              Animated.timing(angeloOpacity, {
                toValue: 0,
                duration: 500,
                useNativeDriver: true,
              }).start(() => {
                setAngeloVisible(false);
                setTimeout(() => {
                  showCongratulationsModal();
                }, 500);
              });
            }
          }
        });
      };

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
      <View style={[styles.angeloContainer, { top: '50%', left: '15%' }]}>
        {angeloVisible && (
          <Animated.View
            style={[
              styles.angeloWrapper,
              {
                transform: [
                  {
                    translateY: angeloPosition.interpolate({
                      inputRange: [0, 1],
                      outputRange: [-50, 0],
                    }),
                  },
                ],
                opacity: Animated.multiply(
                  angeloPosition.interpolate({
                    inputRange: [0, 0.3, 1],
                    outputRange: [1, 0.8, 0.6],
                  }),
                  angeloOpacity
                ),
              },
            ]}
          >
            <Image 
              source={require('../assets/icons/Angelo.png')} 
              style={styles.angeloImage}
            />
          </Animated.View>
        )}

        <Image
          source={require('../assets/img/tableInn.png')}
          style={styles.tableImage}
        />
        
        {showCaptureModal && !captureInProgress && (
          <Animated.View
            style={[
              styles.captureModal,
              {
                transform: [{ scale: captureModalScale }],
              },
            ]}
          >
            <TouchableOpacity onPress={handleCapture}>
              <View style={styles.captureButton}>
                <KaotikaText style={styles.catchText}>Grab</KaotikaText>
              </View>
            </TouchableOpacity>
          </Animated.View>
        )}
      </View>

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
      alignItems: 'center',
      zIndex: 1,
      transform: [{ translateY: -60 }], // Adjust container to account for element heights
    },
    angeloWrapper: {
      position: 'absolute',
      zIndex: 2,
      bottom: 40,
    },
    angeloImage: {
      width: 80,
      height: 80,
      resizeMode: 'contain',
    },
    tableImage: {
      width: 150,
      height: 120,
      resizeMode: 'contain',
      zIndex: 3,
    },
    captureModal: {
      position: 'absolute',
      top: -80,
      zIndex: 4,
    },
    captureButton: {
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

