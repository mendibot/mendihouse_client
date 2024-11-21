import React, { useState } from 'react';
import { StyleSheet, View, Button, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

export default function FlyingAnimation() {
  const [clicked, setClicked] = useState(false);

  // Shared values for animation (for 4 circles)
  const translateX1 = useSharedValue(0);
  const translateY1 = useSharedValue(0);

  const translateX2 = useSharedValue(0);
  const translateY2 = useSharedValue(0);

  const translateX3 = useSharedValue(0);
  const translateY3 = useSharedValue(0);

  const translateX4 = useSharedValue(0);
  const translateY4 = useSharedValue(0);

  const flyingStyle1 = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX1.value },
        { translateY: translateY1.value },
      ],
    };
  });

  const flyingStyle2 = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX2.value },
        { translateY: translateY2.value },
      ],
    };
  });

  const flyingStyle3 = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX3.value },
        { translateY: translateY3.value },
      ],
    };
  });

  const flyingStyle4 = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX4.value },
        { translateY: translateY4.value },
      ],
    };
  });

  const startFlying = () => {
    setClicked(true);

    // Define percentage-based positions to ensure responsiveness across devices
    const leftMargin = width * -0.2;  // 10% from the left side of the screen

    // First circle near the left side
    translateX1.value = withSpring(leftMargin, { damping: 10 });
    translateY1.value = withSpring(-height / 2, { damping: 10 });

    // Second circle, further to the right but still on the left side
    translateX2.value = withDelay(200, withSpring(leftMargin + 50, { damping: 10 }));
    translateY2.value = withDelay(200, withSpring(-height / 2, { damping: 10 }));

    // Third circle, more towards the middle-left
    translateX3.value = withDelay(400, withSpring(leftMargin + 100, { damping: 10 }));
    translateY3.value = withDelay(400, withSpring(-height / 2, { damping: 10 }));

    // Fourth circle, around the 30% width mark (still left side)
    translateX4.value = withDelay(600, withSpring(leftMargin + 150, { damping: 10 }));
    translateY4.value = withDelay(600, withSpring(-height / 2, { damping: 10 }));
  };

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.circle, flyingStyle1]} />
      <Animated.View style={[styles.circle, flyingStyle2]} />
      <Animated.View style={[styles.circle, flyingStyle3]} />
      <Animated.View style={[styles.circle, flyingStyle4]} />
      <Button title="Fly!" onPress={startFlying} />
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
});
