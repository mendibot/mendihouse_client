import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Dimensions, Image, ToastAndroid } from 'react-native';
import Lottie from 'lottie-react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  Easing,
} from 'react-native-reanimated';
import ImageButton from './ImageButton';
import { scale } from '../utils/scaling';
import { usePlayerData } from '../context/PlayerDataContext';

const { width, height } = Dimensions.get('window');

export default function FlyingAngeloAnimation({socket, onCloseModal}) {
  const [running, setRunning] = useState(false);
  const [showFace, setShowFace] = useState(false);
  const [showButtons, setShowButtons] = useState(false);
  const bagScale = useSharedValue(1);
  const faceScale = useSharedValue(1);
  const faceOpacity = useSharedValue(0);
  const [showExplosion, setShowExplosion] = useState(false);
  const [playerData] = usePlayerData();

  // Single position for Angelo
  const position = {
    x: useSharedValue(0),
    y: useSharedValue(0),
    scale: useSharedValue(1)
  };

  // Single velocity for Angelo
  const velocity = {
    x: Math.random() * 600 + 300,
    y: Math.random() * 600 + 300
  };

  const startAnimation = () => {
    setShowExplosion(true);
    setTimeout(() => setShowExplosion(false), 2000);
  };

  // Animated style for Angelo
  const angeloStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: position.x.value },
      { translateY: position.y.value },
      { scale: position.scale.value },
    ],
  }));

  const bagStyle = useAnimatedStyle(() => ({
    transform: [{ scale: bagScale.value }],
  }));

  const faceStyle = useAnimatedStyle(() => ({
    opacity: faceOpacity.value,
    transform: [{ scale: faceScale.value }],
  }));

  const startBouncing = () => {
    if (running) return;
    setRunning(true);

    // Animate the bag opening
    bagScale.value = withTiming(1.5, { duration: 500 }, () => {
      bagScale.value = withTiming(0, { duration: 500 });
    });

    // Bounce animation for Angelo
    const bounceX = () => {
      position.x.value = withRepeat(
        withTiming(
          velocity.x > 0 ? width * 0.5 - 30 : -width * 0.5 + 30,
          {
            duration: Math.abs(width / velocity.x) * 700,
            easing: Easing.linear,
          }
        ),
        -1,
        true
      );
    };

    const bounceY = () => {
      position.y.value = withRepeat(
        withTiming(
          velocity.y > 0 ? height * 0.5 - 30 : -height * 0.5 + 30,
          {
            duration: Math.abs(height / velocity.y) * 700,
            easing: Easing.linear,
          }
        ),
        -1,
        true
      );
    };

    bounceX();
    bounceY();

    setTimeout(() => {
      faceOpacity.value = withTiming(0.7, { duration: 1000 });
      faceScale.value = withTiming(2, { duration: 7000 });
      setShowFace(true);
      startTornadoEffect();
    }, 4500);
  };

  const startTornadoEffect = () => {
    const centerX = 0;
    const centerY = 0;
    const totalDuration = 5000;
    const initialRadius = 300;
    const revolutions = 5;

    const animateAngelo = () => {
      const startTime = Date.now();

      const frame = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / totalDuration, 1);
        const currentRadius = initialRadius * (1 - progress);
        const angle = progress * revolutions * 2 * Math.PI;

        const newX = centerX + currentRadius * Math.cos(angle);
        const newY = centerY + currentRadius * Math.sin(angle);

        position.x.value = newX;
        position.y.value = newY;

        if (progress < 1) {
          requestAnimationFrame(frame);
        } else {
          triggerNextAnimation();
        }
      };

      frame();
    };

    animateAngelo();
  };

  const triggerNextAnimation = () => {
    setShowFace(false);

    // Final position for Angelo
    position.y.value = withTiming(-height * 0.1, { duration: 500 });
    position.x.value = withTiming(0, { duration: 500 });
    position.scale.value = withTiming(2, { duration: 500, easing: Easing.ease });

    // Show validation buttons after Angelo reaches final position
    setTimeout(() => {
      setShowButtons(true);
    }, 1000);
  };

  const handleValidateAngelo = () => {
    setShowButtons(false);
    if (socket) {
      socket.emit('statusValidateAngelo', { validated: true });
      ToastAndroid.show('You have accepted Angelo.', ToastAndroid.SHORT);
    }
    if (onCloseModal) {
      onCloseModal();
    }
  };

  const handleRejectAngelo = () => {
    setShowButtons(false);
    if (socket) {
      socket.emit('statusValidateAngelo', { validated: false });
      ToastAndroid.show('You have rejected the handover.', ToastAndroid.SHORT);
    }
    if (onCloseModal) {
      onCloseModal();
    }
  };

  useEffect(() => {
    const startAnimations = () => {
      startAnimation();
      const bounceTimer = setTimeout(() => {
        startBouncing();
      }, 20);
  
      return () => clearTimeout(bounceTimer);
    };
  
    const timer = setTimeout(startAnimations, 1000);
  
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      {showExplosion && (
        <Lottie
          source={require('../assets/img/animations/explosive.json')}
          autoPlay
          loop={false}
          style={styles.lottie}
        />
      )}
      
      {!running && (
        <Animated.View style={[styles.bagContainer, bagStyle]}>
          <Image
            source={require('../assets/img/TowerStack/ingredients_bag.png')}
            style={styles.bag}
            resizeMode="contain"
          />
        </Animated.View>
      )}

      {showFace && (
        <Animated.Image 
          source={require('../assets/img/mortimer_openMouth.png')}
          style={[styles.face, faceStyle]}
          resizeMode="cover"
        />
      )}

      <Animated.View style={[styles.angeloContainer, angeloStyle]}>
        <Image 
          source={require('../assets/icons/Angelo.png')}
          style={styles.angeloImage}
          resizeMode="contain"
        />
      </Animated.View>

      {showButtons && playerData.role === "MORTIMER" && (
        <View style={styles.buttonContainerMortimer}>
          <ImageButton title="Accept" onPress={handleValidateAngelo} />
          <ImageButton title="Reject" onPress={handleRejectAngelo} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
  },
  bagContainer: {
    position: 'absolute',
    zIndex: 2,
  },
  bag: {
    width: scale(100),
    height: scale(100),
    zIndex: 2
  },
  face: {
    position: 'absolute',
    width: width,
    height: height,
    zIndex: 0,
    borderRadius: width / 2,
    overflow: 'hidden',
  },
  angeloContainer: {
    width: scale(70),
    height: scale(70),
    position: 'absolute',
    zIndex: 1,
  },
  angeloImage: {
    width: '100%',
    height: '100%',
    borderRadius: 15,
  },
  buttonContainerMortimer: {
    position: 'absolute',
    bottom: 130,
    flexDirection: 'column',
    gap: scale(10),
    justifyContent: 'center',
    alignItems: 'center',
  },
  lottie: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
});