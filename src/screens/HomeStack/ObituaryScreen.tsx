import React from 'react';
import { StyleSheet,View,ImageBackground,TouchableOpacity,Text, Image,Dimensions} from 'react-native';
import KaotikaBackground from '../../components/KaotikaBackground';
import NavigateButton from '../../components/NavigateButton';
import KaotikaText from '../../components/KaotikaText';

// -- IMAGES -- //;
const backgroundImage = require('../../assets/img/backgrounds/ObituaryEntrance.png');

const artefactImages = {
  "Aetheris' Skull": require('../../assets/icons/AetherisSkull.png'),
  "Obsidian Heart": require('../../assets/icons/ObsidianHeart.png'),
  "The Heart of Aetherion": require('../../assets/icons/TheHearOfAetherion.png'),
  "The Spider's Fang": require('../../assets/icons/TheSpidersFang.png'),
};

const { width, height } = Dimensions.get('window');
const BUTTON_SIZE = width * 0.5; 
const ARTIFACT_SIZE = width * 0.2; 
const OFFSET = width * 0.15; 

function ObituaryEntranceScreen (){
  const handlePress = () => {
  console.log("Obituary"); 
  };

  return (
    <KaotikaBackground source={backgroundImage}>
      <View style={styles.overlay}>
        <View style={styles.buttonContainer}>
          {/* Artifacts */}
          <Image source={artefactImages["Aetheris' Skull"]} style={[styles.artifact, styles.artifactTop]} />
          <Image source={artefactImages["Obsidian Heart"]} style={[styles.artifact, styles.artifactRight]} />
          <Image source={artefactImages["The Heart of Aetherion"]} style={[styles.artifact, styles.artifactBottom]} />
          <Image source={artefactImages["The Spider's Fang"]} style={[styles.artifact, styles.artifactLeft]} />

          {/* Button */}
          <TouchableOpacity
            style={styles.button}
            onPress={handlePress}
            activeOpacity={0.7}
            accessible={true}
            accessibilityLabel="Entrada al obituario"
          >
            <KaotikaText style={styles.buttonText}>Obituary Entrance</KaotikaText>
          </TouchableOpacity>
        </View>
      </View>

      {/* Navegation button */}
      <NavigateButton label='Return to Map' screenName='Map' />
    </KaotikaBackground>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  button: {
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    paddingVertical: height * 0.02,
    paddingHorizontal: width * 0.08,
    borderRadius: BUTTON_SIZE * 0.125,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    zIndex: 1,
  },
  buttonText: {
    color: 'white',
    fontSize: 25,
  },
  artifact: {
    width: ARTIFACT_SIZE,
    height: ARTIFACT_SIZE,
    position: 'absolute',
  },
  artifactTop: {
    top: -OFFSET,
    left: '50%',
    transform: [{ translateX: -ARTIFACT_SIZE / 2 }],
  },
  artifactRight: {
    right: -OFFSET,
    top: '50%',
    transform: [{ translateY: -ARTIFACT_SIZE / 2 }],
  },
  artifactBottom: {
    bottom: -OFFSET,
    left: '50%',
    transform: [{ translateX: -ARTIFACT_SIZE / 2 }],
  },
  artifactLeft: {
    left: -OFFSET,
    top: '50%',
    transform: [{ translateY: -ARTIFACT_SIZE / 2 }],
  },
});

export default ObituaryEntranceScreen;
