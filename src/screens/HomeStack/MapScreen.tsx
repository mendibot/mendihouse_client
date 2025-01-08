import React, { useEffect, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ImageBackground, Dimensions, Image } from 'react-native';
import KaotikaText from '../../components/KaotikaText';
import { useNavigation } from '@react-navigation/native';
import { usePlayerData } from '../../context/PlayerDataContext';
import { useMortimerNotificationContext } from '../../context/MortimerNotification';
import styled from 'styled-components';
import { scale } from '../../utils/scaling';

const backgroundImage = require('../../assets/img/backgrounds/Map.png');
const TowerIcon = require('../../assets/icons/TowerIcon.png');
const SwampIcon = require('../../assets/icons/SwampIcon.png');
const OldSchoolIcon = require('../../assets/icons/HouseIcon.png');
const ObituaryIcon = require('../../assets/icons/ObituaryIcon.png');
const HollowLostIcon = require('../../assets/icons/Hollow_of_Lost.png');
const InnOfForgottenIcon = require('../../assets/icons/Inn_of_Forgotten.png')
const OldSchoolDungeonIcon = require('../../assets/icons/Old_School_Dungeon.png')
const AlertIcon = require('../../assets/icons/AlertIcon.png');

const MapScreen = () => {
  
  const { playerData } = usePlayerData() || {}; 
  const role = playerData?.role;
  
  return (
    <ImageBackground source={backgroundImage} style={styles.background}>
      {role === 'ACOLYTE' && <AcolyteStack playerData={playerData} />}
      {role === 'MORTIMER' && <MortimerStack playerData={playerData} />}
      {role === 'VILLAIN' && <VillainStack playerData={playerData} />}
      {role === 'ISTVAN' && <IstvanStack playerData={playerData} />}
    </ImageBackground>
  );
};


// --------------------------//
// ----  ACOLYTE STACK  ---- //
// ------------------------- //

const AcolyteStack = ({playerData}) => {

  const navigation = useNavigation();

  const handlePressTower = () => {
    navigation.navigate('Tower Entrance');
  };

  const handlePressHollowOfLost = () => {
    navigation.navigate('Hollow Lost');
  }

  const handlePressInnForgotten = () => {
    navigation.navigate('Inn Forgotten');
  }

  return (
    <>
      <Container style={styles.towerPosition} onPress={handlePressTower} activeOpacity={0.7}>
        <Image source={TowerIcon} style={styles.icon} />
        <KaotikaText style={styles.buttonText}>Tower</KaotikaText>
      </Container>
      <Container style={styles.innForgottenPosition} onPress={handlePressInnForgotten} activeOpacity={0.7}>
        <Image source={InnOfForgottenIcon} style={styles.icon} />
        <KaotikaText style={styles.buttonText}>Inn of Forgotten</KaotikaText>
      </Container>
      <Container style={styles.hollowOfLostPosition} onPress={handlePressHollowOfLost} activeOpacity={0.7}>
        <Image source={HollowLostIcon} style={styles.icon} />
        <KaotikaText style={styles.buttonText}>Hollow of Lost</KaotikaText>
      </Container>
      <CommonLocations playerData={playerData} />
    </>
  );
}

// --------------------------//
// ----  VILLAIN STACK  ---- //
// ------------------------- //

const VillainStack = ({playerData}) => {

  const navigation = useNavigation();

  const handlePressSwamp = () => {
    navigation.navigate('Old School');
  }
  
  const handlePressOldSchool = () => {
    navigation.navigate('Old School');
  }

  return (
    <>
      <CommonLocations playerData={playerData} />
    </>
  );
}

// --------------------------//
// ----  ISTVAN STACK  ---- //
// ------------------------- //

const IstvanStack = ({playerData}) => {

  return (
      <CommonLocations playerData={playerData} />
  );
}

// -------------------------- //
// ----  MORTIMER STACK  ---- //
// -------------------------- //

const MortimerStack = ({playerData}) => {

  const navigation = useNavigation();

  const handlePressTowerList = () => {
    navigation.navigate('Tower Acolytes List');
  };
  
  return (
    <>
      <Container style={styles.towerPosition} onPress={handlePressTowerList} activeOpacity={0.7}>
        <Image source={TowerIcon} style={styles.icon} />
        <KaotikaText style={styles.buttonText}>Tower Acolytes</KaotikaText>
      </Container>
      <CommonLocations playerData={playerData} />
    </>
  );
}

// ---------------------------- //
// ----  COMMON LOCATIONS  ---- //
// ---------------------------- //

// Locations that share all the roles. 
const CommonLocations = () => {
  const { playerData } = usePlayerData() || {}; 
  const navigation = useNavigation();
  const {mortimerNotification} = useMortimerNotificationContext();

  const handlePressSwamp = () => {
    navigation.navigate('Swamp');
  }
  
  const handlePressOldSchool = () => {
    navigation.navigate('Old School');
  }
  const handlePressObituary = () => {
    navigation.navigate('Obituary Entrance');
  }
  const handlePressOldSchoolDungeon = () => {
    navigation.navigate('Old School Dungeon');
  }

  return (
    <>
    {!playerData?.isBetrayer && (
      <Container style={styles.oldSchoolPosition} onPress={handlePressOldSchool} activeOpacity={0.7}>
        <View style={styles.iconContainer}>
          {mortimerNotification && playerData?.role === "MORTIMER" && <Image source={AlertIcon} style={styles.alertIcon} />}
          <Image source={OldSchoolIcon} style={styles.icon} />
        </View>
        <KaotikaText style={styles.buttonText}>Old School</KaotikaText>
      </Container>
    )}
     
      <Container style={styles.swampPosition} onPress={handlePressSwamp} activeOpacity={0.7}>
        <Image source={SwampIcon} style={styles.icon} />
        <KaotikaText style={styles.buttonText}>Swamp</KaotikaText>
      </Container>
      {playerData?.obituaryDiscovered && (
      <Container style={styles.obituaryPosition} onPress={handlePressObituary} activeOpacity={0.7}>
        <Image source={ObituaryIcon} style={styles.icon} />
        <KaotikaText style={styles.buttonText}>Obituary</KaotikaText>
      </Container>
      )}
      <Container style={styles.oldSchoolDungeonPosition} onPress={handlePressOldSchoolDungeon} activeOpacity={0.7}>
        <Image source={OldSchoolDungeonIcon} style={styles.icon} />
        <KaotikaText style={styles.buttonText}>Old School Dungeon</KaotikaText>
      </Container>
    </>
  );

}

// ------------------ //
// ----  STYLES  ---- //
// ------------------ //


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
  oldSchoolPosition: {
    width: scale(90),
    bottom: scale(210),
    right: scale(130),
  },
  towerPosition: {
    width: scale(90),
    bottom: scale(350),
    right: scale(245),
  },
  swampPosition: {
    width: scale(90),
    bottom: scale(350),
    left: scale(245),
  },
  obituaryPosition: {
    width: scale(150),
    bottom: scale(200),
    left: scale(245),
  },
  innForgottenPosition: {
    width: scale(120),
    bottom: scale(200),
    left: scale(15),
  },
  hollowOfLostPosition: {
    width: scale(150),
    bottom: scale(30),
    left: scale(15),
  },
  oldSchoolDungeonPosition: {
    width: scale(150),
    bottom: scale(180),
    left: scale(250),
  },
  icon: {
    width: scale(82),
    height: scale(95),
    resizeMode: 'contain',
  },
  buttonText: {
    color: '#fff',
    fontSize: scale(23),
    marginTop: scale(-10), 
  },
  alertDot: {
    position: 'absolute',  
    top: 3,
    right: 0,
    width: 30,  
    height: 30,
    borderRadius: 20, 
    backgroundColor: 'red', 
  },
  alertIcon: {
    width: scale(41),
    height: scale(47),
    marginBottom: scale(-40),
    marginLeft: scale(50),
    resizeMode: 'contain',
    zIndex: 10,
  },
  iconContainer: {
    position: 'relative', 
  },
});

export default MapScreen;


