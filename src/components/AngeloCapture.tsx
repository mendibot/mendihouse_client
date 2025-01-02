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
import { scale } from '../utils/scaling';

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
  const [showCaptureModal, setShowCaptureModal] = useState(false);
  const [showCongratulations, setShowCongratulations] = useState(false);
  const [captureInProgress, setCaptureInProgress] = useState(false);
  const [showCaptureParticles, setShowCaptureParticles] = useState(false);
  const [angeloVisible, setAngeloVisible] = useState(true);

  const playerPosition = useRef(new Animated.ValueXY({ x: width / 2, y: height - 100 })).current;
  const angeloStrugglePosition = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const captureModalScale = useRef(new Animated.Value(0)).current;
  const congratsScale = useRef(new Animated.Value(0)).current;
  const angeloPosition = useRef(new Animated.Value(0)).current;
  const angeloOpacity = useRef(new Animated.Value(1)).current;
  const angeloRotation = useRef(new Animated.Value(0)).current;
  const modalBackgroundOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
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
    angeloStrugglePosition.setValue({ x: 0, y: 0 });
    captureModalScale.setValue(0);
    congratsScale.setValue(0);
    angeloPosition.setValue(1);
    angeloOpacity.setValue(1);
    angeloRotation.setValue(0);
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
    const targetY = height * 0.35;

    // Move player to Angelo's position
    Animated.timing(playerPosition, {
      toValue: { x: targetX + 40, y: targetY + 40 }, 
      duration: 1500, 
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    }).start(() => {
      setShowCaptureParticles(true);
      
      let struggleCount = 0;
      const struggleAnimation = () => {
        // Synchronized struggle animation for both player and Angelo
        Animated.parallel([
          // Player struggle
          Animated.sequence([
            Animated.timing(playerPosition, {
              toValue: { x: targetX + 20, y: targetY + 20 },
              duration: 150,
              useNativeDriver: true,
            }),
            Animated.timing(playerPosition, {
              toValue: { x: targetX - 20, y: targetY - 20 },
              duration: 150,
              useNativeDriver: true,
            }),
            Animated.timing(playerPosition, {
              toValue: { x: targetX + 15, y: targetY - 15 },
              duration: 150,
              useNativeDriver: true,
            }),
            Animated.timing(playerPosition, {
              toValue: { x: targetX - 15, y: targetY + 15 },
              duration: 150,
              useNativeDriver: true,
            }),
          ]),
          // Angelo struggle
          Animated.sequence([
            Animated.parallel([
              Animated.timing(angeloStrugglePosition, {
                toValue: { x: -10, y: -10 },
                duration: 150,
                useNativeDriver: true,
              }),
              Animated.timing(angeloRotation, {
                toValue: -0.1,
                duration: 150,
                useNativeDriver: true,
              }),
            ]),
            Animated.parallel([
              Animated.timing(angeloStrugglePosition, {
                toValue: { x: 10, y: 10 },
                duration: 150,
                useNativeDriver: true,
              }),
              Animated.timing(angeloRotation, {
                toValue: 0.1,
                duration: 150,
                useNativeDriver: true,
              }),
            ]),
            Animated.parallel([
              Animated.timing(angeloStrugglePosition, {
                toValue: { x: 5, y: -5 },
                duration: 150,
                useNativeDriver: true,
              }),
              Animated.timing(angeloRotation, {
                toValue: -0.05,
                duration: 150,
                useNativeDriver: true,
              }),
            ]),
            Animated.parallel([
              Animated.timing(angeloStrugglePosition, {
                toValue: { x: -5, y: 5 },
                duration: 150,
                useNativeDriver: true,
              }),
              Animated.timing(angeloRotation, {
                toValue: 0.05,
                duration: 150,
                useNativeDriver: true,
              }),
            ]),
          ]),
        ]).start((finished) => {
          if (finished) {
            struggleCount++;
            if (struggleCount < 6) {
              struggleAnimation();
            } else {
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
        onCaptureComplete?.();
      });
    }, 3000);
  };

  return (
    <Modal visible={visible} transparent animationType="none">
      <View style={styles.modalContainer}>
        <View style={styles.topOverlay} />
        <View style={styles.bottomOverlay} />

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
                    {
                      translateX: angeloStrugglePosition.x,
                    },
                    {
                      translateY: angeloStrugglePosition.y,
                    },
                    {
                      rotate: angeloRotation.interpolate({
                        inputRange: [-1, 1],
                        outputRange: ['-45deg', '45deg'],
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

        <Modal visible={showCongratulations} transparent animationType="none">
          <View style={styles.congratsOverlay}>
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
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  topOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: scale(105), // Adjust this height based on your needs
    backgroundColor: 'rgba(0, 0, 0, 1)', // Almost black with slight transparency
    zIndex: 5,
  },
  bottomOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: scale(105), // Adjust this height based on your needs
    backgroundColor: 'rgba(0, 0, 0, 1)', // Almost black with slight transparency
    zIndex: 5,
  },
  angeloContainer: {
    position: 'absolute',
    alignItems: 'center',
    zIndex: 1,
    transform: [{ translateY: -60 }],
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
  congratsOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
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

