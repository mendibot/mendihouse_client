import React, { useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
  Image,
} from "react-native";

const ImageReveal = () => {
  // Animated values for each image (opacity and scale)
  const fadeAnim1 = useRef(new Animated.Value(0)).current;
  const scaleAnim1 = useRef(new Animated.Value(0.5)).current;

  const fadeAnim2 = useRef(new Animated.Value(0)).current;
  const scaleAnim2 = useRef(new Animated.Value(0.5)).current;

  const fadeAnim3 = useRef(new Animated.Value(0)).current;
  const scaleAnim3 = useRef(new Animated.Value(0.5)).current;

  const fadeAnim4 = useRef(new Animated.Value(0)).current;
  const scaleAnim4 = useRef(new Animated.Value(0.5)).current;

  const artefactImages = {
    "Aetheris' Skull": require('../assets/icons/AetherisSkull.png'),
    "Obsidian Heart": require('../assets/icons/ObsidianHeart.png'),
    "The Heart of Aetherion": require('../assets/icons/TheHearOfAetherion.png'),
    "The Spider's Fang": require('../assets/icons/TheSpidersFang.png'),
  };  

  const handlePress = () => {
    // Animations for each image
    Animated.stagger(200, [
      Animated.parallel([
        Animated.timing(fadeAnim1, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim1, {
          toValue: 1,
          friction: 5,
          tension: 50,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(fadeAnim2, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim2, {
          toValue: 1,
          friction: 5,
          tension: 50,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(fadeAnim3, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim3, {
          toValue: 1,
          friction: 5,
          tension: 50,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(fadeAnim4, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim4, {
          toValue: 1,
          friction: 5,
          tension: 50,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  };

  return (
    <View style={styles.container}>
      {/* Button to trigger animation */}
      <TouchableOpacity style={styles.button} onPress={handlePress}>
        <Text style={styles.buttonText}>Reveal Images</Text>
      </TouchableOpacity>

      {/* Grid of Animated Views with Images */}
      <View style={styles.grid}>
        <Animated.View
          style={[
            styles.imageContainer,
            {
              opacity: fadeAnim1,
              transform: [{ scale: scaleAnim1 }],
            },
          ]}
        >
          <Image
            source={artefactImages["Aetheris' Skull"]}
            style={styles.image}
          />
        </Animated.View>
        <Animated.View
          style={[
            styles.imageContainer,
            {
              opacity: fadeAnim2,
              transform: [{ scale: scaleAnim2 }],
            },
          ]}
        >
          <Image
            source={artefactImages["Obsidian Heart"]}
            style={styles.image}
          />
        </Animated.View>
        <Animated.View
          style={[
            styles.imageContainer,
            {
              opacity: fadeAnim3,
              transform: [{ scale: scaleAnim3 }],
            },
          ]}
        >
          <Image
            source={artefactImages["The Heart of Aetherion"]}
            style={styles.image}
          />
        </Animated.View>
        <Animated.View
          style={[
            styles.imageContainer,
            {
              opacity: fadeAnim4,
              transform: [{ scale: scaleAnim4 }],
            },
          ]}
        >
          <Image
            source={artefactImages["The Spider's Fang"]}
            style={styles.image}
          />
        </Animated.View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    button: {
      padding: 15,
      backgroundColor: "#4CAF50",
      borderRadius: 5,
      marginBottom: 20,
    },
    buttonText: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "bold",
    },
    grid: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-around",
      width: "80%",
    },
    imageContainer: {
      width: 100,
      height: 100,
      justifyContent: "center",
      alignItems: "center",
      margin: 10,
      borderRadius: 50,
      overflow: "hidden",
    },
    image: {
      width: "100%",
      height: "100%",
      resizeMode: "cover",
    },
  });
  
  export default ImageReveal;