import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Button, Dimensions, Image, ToastAndroid, Vibration } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  Easing,
} from 'react-native-reanimated';
import ImageButton from './ImageButton';
import { scale } from '../utils/scaling';

const { width, height } = Dimensions.get('window');

const artefactImages = {
  "Aetheris' Skull": require('../assets/icons/AetherisSkull.png'),
  "Obsidian Heart": require('../assets/icons/ObsidianHeart.png'),
  "The Heart of Aetherion": require('../assets/icons/TheHearOfAetherion.png'),
  "The Spider's Fang": require('../assets/icons/TheSpidersFang.png'),
};

export default function FlyingAnimation({socket, onCloseModal}) {
  const [running, setRunning] = useState(false);
  const [showFace, setShowFace] = useState(false);
  const [showButtons, setShowButtons] = useState(false);
  const bagScale = useSharedValue(1); // Initial scale for the bag
  const faceScale = useSharedValue(1); // Initial scale for the face
  const faceOpacity = useSharedValue(0); // Initial opacity for the face

  // Initial positions
  const positions = [
    { x: useSharedValue(0), y: useSharedValue(0), scale: useSharedValue(1) },
    { x: useSharedValue(0), y: useSharedValue(0), scale: useSharedValue(1) },
    { x: useSharedValue(0), y: useSharedValue(0), scale: useSharedValue(1) },
    { x: useSharedValue(0), y: useSharedValue(0), scale: useSharedValue(1) },
  ];

  // Assign random velocities (directions and speeds) for each circle
  const randomVelocity = () => Math.random() * 600 + 300; // Random speed between 100 and 300
  const directions = [
    { x: randomVelocity(), y: randomVelocity() },
    { x: -randomVelocity(), y: randomVelocity() },
    { x: randomVelocity(), y: -randomVelocity() },
    { x: -randomVelocity(), y: -randomVelocity() },
  ];

  // Animated styles
  const animatedStyles = positions.map(({ x, y, scale }, index) =>
    useAnimatedStyle(() => ({
      transform: [
        { translateX: x.value },
        { translateY: y.value },
        { scale: scale.value },
      ],
    }))
  );

  const bagStyle = useAnimatedStyle(() => ({
    transform: [{ scale: bagScale.value }],
  }));

  // Animated style for the face
  const faceStyle = useAnimatedStyle(() => ({
    opacity: faceOpacity.value,
    transform: [{ scale: faceScale.value }],
  }));

  const startBouncing = () => {
    if (running) return; // Prevent re-triggering
    setRunning(true);

    // Animate the bag opening
    bagScale.value = withTiming(1.5, { duration: 500 }, () => {
      bagScale.value = withTiming(0, { duration: 500 }); // Shrink bag to zero size
    });

    positions.forEach((position, index) => {
      const direction = directions[index];

      const bounceX = () => {
        position.x.value = withRepeat(
          withTiming(
            direction.x > 0 ? width * 0.5 - 30 : -width * 0.5 + 30, // Move to the edge
            {
              duration: Math.abs(width / direction.x) * 1000, // Speed proportional to velocity
              easing: Easing.linear,
            }
          ),
          -1, // Infinite repeats
          true // Reverse on repeat
        );
      };

      const bounceY = () => {
        position.y.value = withRepeat(
          withTiming(
            direction.y > 0 ? height * 0.5 - 30 : -height * 0.5 + 30, // Move to the edge
            {
              duration: Math.abs(height / direction.y) * 1000, // Speed proportional to velocity
              easing: Easing.linear,
            }
          ),
          -1, // Infinite repeats
          true // Reverse on repeat
        );
      };

      // Start the animations
      bounceX();
      bounceY();
    });
      // After 15 seconds, trigger the face animation (fade-in and scale-up)
    setTimeout(() => {
      faceOpacity.value = withTiming(0.7, { duration: 1000 }); // Fade-in face
      faceScale.value = withTiming(2, { duration: 3000 }); // Scale-up face to 3x its size
      setShowFace(true);
      Vibration.vibrate(2000);
    }, 8000);

  // After 10 seconds (when face scaling completes), disappear the face
  setTimeout(() => {
    // Start fading out the face after it fully scales
    faceOpacity.value = withTiming(0, { duration: 1000 });
    faceScale.value = withTiming(1, { duration: 500 });

    // Set showFace to false after animation is complete
    setShowFace(false);
  }, 10000); // Adjust this delay to match the scaling time

// After 12 seconds, start animating the circles back to their separated positions
setTimeout(() => {
  positions.forEach((position, index) => {
    const delay = index * 1000; // Delay each circle by 1 second

    setTimeout(() => {
      if (index < 2) {
        // Move top row circles (separated)
        position.y.value = withTiming(-height * 0.2, { duration: 500 });
        position.x.value = withTiming(index === 0 ? -width * 0.2 : width * 0.2, { duration: 500 }); // Separate horizontally
      } else {
        // Move bottom row circles (separated)
        position.y.value = withTiming(-height * 0.0, { duration: 500 });
        position.x.value = withTiming(index === 2 ? -width * 0.2 : width * 0.2, { duration: 500 }); // Separate horizontally
      }
      position.scale.value = withTiming(2, { duration: 500, easing: Easing.ease }); // Scale-up circles
    }, delay);
  });
  setShowButtons(true);
}, 10000); // Start after 12 seconds
};

  const stopBouncing = () => {
    setRunning(false);

    // Reset positions to the center
    positions.forEach((position) => {
      position.x.value = withTiming(0, { duration: 500 });
      position.y.value = withTiming(0, { duration: 500 });
      position.scale.value = withTiming(1, { duration: 500 }); 
    });

    // Reset the bag
    bagScale.value = withTiming(1, { duration: 500 });
  };

  const handleValidateArtifacts = () => {
    setShowButtons(false);
    if (socket) {
      socket.emit('statusValidateArtifacts', { validated: true });
      ToastAndroid.show('You have validated the artifacts search.', ToastAndroid.SHORT);
    }
    if (onCloseModal) {
      onCloseModal(); // Close the modal
    }
  };

  const handleRejectArtifacts = () => {
    setShowButtons(false);
    if (socket) {
      socket.emit('statusValidateArtifacts', { validated: false });
      ToastAndroid.show('You have rejected the artifacts search.', ToastAndroid.SHORT);
    }
    if (onCloseModal) {
      onCloseModal(); // Close the modal
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      startBouncing();
    }, 2000);

    return () => clearTimeout(timer); // Clean up timer on unmount
  }, []);

  return (
    <View style={styles.container}>
      {/* Bag Image */}
      {!running && (
        <Animated.View style={[styles.bagContainer, bagStyle]}>
          <Image
            source={require('../assets/img/TowerStack/ingredients_bag.png')} // Replace with the correct path to your bag image
            style={styles.bag}
            resizeMode="contain"
          />
        </Animated.View>
      )}

      {/* Face Background */}
      {showFace && (
      <Animated.Image 
        source={{ uri: 'https://lh3.googleusercontent.com/a/ACg8ocKwtXaZv8TG0tjoGPVlkPs5X7QO4B03biw54DbufQmrCx1E53M8=s96-c' }}
        // Replace with the correct path to your face image
        style={[styles.face, faceStyle]}
        resizeMode="cover"
      />
      )}

        {animatedStyles.map((style, index) => (
        <Animated.View key={index} style={[styles.circle, style]}>
          <Image 
            source={artefactImages[Object.keys(artefactImages)[index]]} // Dynamically select the artifact image based on index
            style={styles.artifactImage} // Use styles to fit the image correctly
            resizeMode="contain"
          />
        </Animated.View>
      ))}

        {showButtons && (
        <View style={styles.buttonContainerMortimer}>
          <ImageButton title="Validate" onPress={handleValidateArtifacts} />
          <ImageButton title="Reject" onPress={handleRejectArtifacts} />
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
    zIndex: 1,
  },
  bag: {
    width: scale(100),
    height: scale(100),
  },
  face: {
    position: 'absolute',
    width: width,
    height: height,
    zIndex: 1,
    borderRadius: width / 2,  // This will make the image round
    overflow: 'hidden', // Ensures any overflow is clipped, making it a perfect circle
  },
  circle: {
    width: scale(50),
    height: scale(50),
    position: 'absolute',
  },
  artifactImage: {
    width: '100%',
    height: '100%',
    borderRadius: 15, // To make it circular if necessary
  },
  buttonContainer: {
    position: 'absolute',
    bottom: scale(50),
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '50%',
  },
  buttonContainerMortimer: {
    position: 'absolute',
    bottom: 130,
    flexDirection: 'column', 
    gap: scale(10),          // Remove quotes around `${scale(10)}px`
    justifyContent: 'center',
    alignItems: 'center',
  },
});



