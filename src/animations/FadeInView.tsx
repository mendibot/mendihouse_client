import React, { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import { Animated } from 'react-native';

const FadeInView = forwardRef((props, ref) => {

  // Initial values
  const fadeAnim = useRef(new Animated.Value(0)).current; 
  const translateAnim = useRef(new Animated.Value(25)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500, // Duration of the animation
        useNativeDriver: true,
      }),
      Animated.timing(translateAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, translateAnim]);


  return (
    <Animated.View
      style={{
        ...props.style,
        opacity: fadeAnim, // Link opacity with animation reference
        transform: [{ translateY: translateAnim }],  
      }}
    >
      {props.children}
    </Animated.View>
  );
});

export default FadeInView;
