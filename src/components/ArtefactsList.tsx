import React, { useState } from 'react';
import { StyleSheet, View, Button, Dimensions } from 'react-native';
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

  const startBouncing = () => {
    if (running) return; // Prevent re-triggering
    setRunning(true);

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
  };

  const stopBouncing = () => {
    setRunning(false);

    // Reset positions to the center
    positions.forEach((position) => {
      position.x.value = withTiming(0, { duration: 500 });
      position.y.value = withTiming(0, { duration: 500 });
    });
  };

  return (
    <View style={styles.container}>
      {animatedStyles.map((style, index) => (
        <Animated.View key={index} style={[styles.circle, style]} />
      ))}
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


