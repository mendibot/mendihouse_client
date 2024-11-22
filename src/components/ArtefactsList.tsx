import React, { useState } from 'react';
import { StyleSheet, View, Button, Dimensions, Image } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  Easing,
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

export default function FlyingAnimation() {
  const [running, setRunning] = useState(false);
  const [showFace, setShowFace] = useState(false);
  const bagScale = useSharedValue(1); // Initial scale for the bag
  const faceScale = useSharedValue(1); // Initial scale for the face
  const faceOpacity = useSharedValue(0); // Initial opacity for the face

  // Initial positions
  const positions = [
    { x: useSharedValue(0), y: useSharedValue(0) },
    { x: useSharedValue(0), y: useSharedValue(0) },
    { x: useSharedValue(0), y: useSharedValue(0) },
    { x: useSharedValue(0), y: useSharedValue(0) },
  ];

  // Assign random velocities (directions and speeds) for each circle
  const randomVelocity = () => Math.random() * 200 + 100; // Random speed between 100 and 300
  const directions = [
    { x: randomVelocity(), y: randomVelocity() },
    { x: -randomVelocity(), y: randomVelocity() },
    { x: randomVelocity(), y: -randomVelocity() },
    { x: -randomVelocity(), y: -randomVelocity() },
  ];

  // Animated styles
  const animatedStyles = positions.map(({ x, y }) =>
    useAnimatedStyle(() => ({
      transform: [
        { translateX: x.value },
        { translateY: y.value },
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
    }, 5000);
  };

  const stopBouncing = () => {
    setRunning(false);

    // Reset positions to the center
    positions.forEach((position) => {
      position.x.value = withTiming(0, { duration: 500 });
      position.y.value = withTiming(0, { duration: 500 });
    });

    // Reset the bag
    bagScale.value = withTiming(1, { duration: 500 });
  };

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

      {/* Circles */}
      {animatedStyles.map((style, index) => (
        <Animated.View key={index} style={[styles.circle, style]} />
      ))}

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <Button title="Fly!" onPress={startBouncing} />
        <Button title="Stop" onPress={stopBouncing} />
      </View>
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
    width: 100,
    height: 100,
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
    width: 30,
    height: 30,
    backgroundColor: 'tomato',
    borderRadius: 15,
    position: 'absolute',
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '50%',
  },
});



