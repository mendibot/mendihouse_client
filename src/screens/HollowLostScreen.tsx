import React, { useEffect } from 'react';
import { StyleSheet, View, ImageBackground, Image } from 'react-native';
import hollowBackground from '../assets/img/backgrounds/HollowLost.png';
import NavigateButton from '../components/NavigateButton';
import { usePlayerData } from '../context/PlayerDataContext';
import LabIcon from '../assets/icons/LaboratoryIcon.png';
import KaotikaText from '../components/KaotikaText';
import styled from 'styled-components';
import { useNavigation, useRoute } from '@react-navigation/native';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';


const HollowOfLost = () => {
   const { playerData } = usePlayerData() || {};
   const navigation = useNavigation();
   const route = useRoute();

   const handlePressHollow = () => {
    navigation.navigate('Laboratory Entrance');
   };

   return (
    <ImageBackground source={hollowBackground} style={styles.background}>
        <View style={styles.container}>
            {playerData?.isBetrayer && (
                <Container style={styles.laboratoryPosition} onPress={handlePressHollow} activeOpacity={0.7}>
                    <View style={styles.iconContainer}>
                        <Image source={LabIcon} style={styles.icon} />
                    </View>
                    <KaotikaText style={styles.buttonText}>Lab</KaotikaText>
                </Container>
            )}
            
            {playerData && route.name === "Hollow Lost" && (
                <NavigateButton label="Return to Map" screenName="Map" />
            )}
        </View>
    </ImageBackground>
 );
};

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

