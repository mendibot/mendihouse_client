import React, { useEffect } from 'react';
import { StyleSheet, View, ImageBackground, Image } from 'react-native';
import hollowBackground from '../assets/img/backgrounds/HollowLost.png';
import NavigateButton from '../components/NavigateButton';
import { usePlayerData } from '../context/PlayerDataContext';
import KaotikaText from '../components/KaotikaText';
import styled from 'styled-components';
import { useNavigation } from '@react-navigation/native';
import { scale } from '../utils/scaling';


const MapIcon = require('../assets/icons/MapIcon.png');
const LabIcon = require('../assets/icons/LaboratoryIcon.png');


const HollowOfLost = () => {
   const { playerData } = usePlayerData() || {};
   const navigation = useNavigation();
   
   

   return (
    <ImageBackground source={hollowBackground} style={styles.background}>
        <View style={styles.container}>
            
            
            {/* {playerData && !playerData?.isBetrayer && (
                <NavigateButton label="Return to Map" screenName="Map" />
            )} */}
             {playerData?.role === 'ACOLYTE' && playerData?.isBetrayer && <AcolyteBetrayerStack />}
            <CommonLocations />
        </View>
    </ImageBackground>
 );
};

// --------------------------//
// ----  ACOLYTE STACK  ---- //
// ------------------------- //

const AcolyteBetrayerStack = () => {

    const { playerData } = usePlayerData() || {};
    const navigation = useNavigation();
  
    const handlePressHollow = () => {
        navigation.navigate('Laboratory Entrance');
       };
  
    return (
      <>
        {playerData?.isBetrayer && (
                <Container style={styles.laboratoryPosition} onPress={handlePressHollow} activeOpacity={0.7}>
                    <View style={styles.iconContainer}>
                        <Image source={LabIcon} style={styles.icon} />
                    </View>
                    <KaotikaText style={styles.buttonText}>Laboratory</KaotikaText>
                </Container>
            )}
  
      </>
    );
  }

// ----------------------------- //
// ----  COMMON LOCATIONS  ----- //
// ----------------------------- //

const CommonLocations = () => {

    const navigation = useNavigation();
  
    const handlePressMap = () => {
      navigation.navigate("Map");
    };
  
    return (
      <Container style={styles.mapPosition} onPress={handlePressMap} activeOpacity={0.7}>
        <Image source={MapIcon} style={styles.icon} />
        <KaotikaText style={styles.buttonText} color='black'>Open the Map</KaotikaText>
      </Container>
    )
  
  }

const Container = styled.TouchableOpacity`
  width: 82px;
  height: 95px;
  position: absolute;
  backgroundColor: transparent;
  justifyContent: center;
  alignItems: center;
  opacity: 1;
`

const styles = StyleSheet.create({
   background: {
       flex: 1,
       resizeMode: 'cover',
   },
    mapPosition: {
       width: scale(150),
       bottom: scale(40),
       left: scale(112),
     },
   container: {
       flex: 1,
       justifyContent: 'center',
       alignItems: 'center', 
   },
   iconContainer: {
       position: 'relative',
       alignItems: 'center'
   },
   icon: {
       width: 70,
       height: 70,
   },
   buttonText: {
       marginTop: 5,
       textAlign: 'center'
   },
   laboratoryPosition: {
       position: 'absolute',
       top: '30%',
       left: '40%'
   }
});

export default HollowOfLost;

