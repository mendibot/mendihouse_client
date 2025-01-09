import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Image } from 'react-native';
import CustomSpinner from '../../components/CustomSpinner';
import KaotikaText from '../../components/KaotikaText';
import styled from 'styled-components/native';
import { BLUE_BACKGROUND, MAIN_BORDER_COLOR } from '../../constants/constants';
import { scale, verticalScale } from '../../utils/scaling';
import { useNavigation } from '@react-navigation/native';

// -- CONTEXT -- //
import { usePlayerData } from '../../context/PlayerDataContext';
import KaotikaBackground from '../../components/KaotikaBackground';
import { useLoading } from '../../context/LoadingContext';
import { useMortimerNotificationContext } from '../../context/MortimerNotification';

// -- IMAGES -- //
const backgroundImage = require('../../assets/img/backgrounds/OldSchoolBackground.png');
const LaboratoryIcon = require('../../assets/icons/LaboratoryIcon.png');
const HallIcon = require('../../assets/icons/AncientHallOfSagesIcon.png');
const MapIcon = require('../../assets/icons/MapIcon.png');
const AlertIcon = require('../../assets/icons/AlertIcon.png');
const CurseIcon = require('../../assets/icons/CurseRoomIcon.png');
const CureIcon = require('../../assets/icons/CureRoomIcon.png');
const EthaziumCurseIcon = require('../../assets/icons/EthaziumCurseRoomIcon.png');
const OldSchoolDungeonIcon = require('../../assets/icons/Old_School_Dungeon.png')


function OldSchoolScreen() {

  const { loading } = useLoading();
  const { playerData } = usePlayerData() || {};
  const role = playerData?.role;

  if (loading) {
    return <CustomSpinner loading={loading} />;
  }

  return (
    <KaotikaBackground source={backgroundImage}>

      {/* <ReturnButton onPress={handleReturnButtonPress}>
        <KaotikaText>Open the Map</KaotikaText>
      </ReturnButton> */}

      {role === 'ACOLYTE' && <AcolyteStack />}
      {role === 'MORTIMER' && <MortimerStack />}
      {role === 'VILLAIN' && <VillainStack />}
      {role === 'ISTVAN' && <IstvanStack />}
      <CommonLocations />

    </KaotikaBackground>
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


  const handlePressOldSchoolDungeon = () => {
    navigation.navigate('Old School Dungeon');
  }

  return (
    <>
      <Container style={styles.mapPosition} onPress={handlePressMap} activeOpacity={0.7}>
        <Image source={MapIcon} style={styles.icon} />
        <KaotikaText style={styles.buttonText} color='black'>Open the Map</KaotikaText>
      </Container>

      <Container style={styles.oldSchoolDungeonPosition} onPress={handlePressOldSchoolDungeon} activeOpacity={0.7}>
        <Image source={OldSchoolDungeonIcon} style={styles.icon} />
        <KaotikaText style={styles.buttonText}>Dungeon</KaotikaText>
      </Container>
    </>

  )

}

// --------------------------//
// ----  ACOLYTE STACK  ---- //
// ------------------------- //

const AcolyteStack = () => {

  const navigation = useNavigation();

  const handlePressTower = () => {
    navigation.navigate('Laboratory Entrance');
  };

  const handlePressHall = () => {
    navigation.navigate('Ancient Hall Of Sages');
  };

  return (
    <>
      <Container style={styles.laboratoryPosition} onPress={handlePressTower} activeOpacity={0.7}>
        <Image source={LaboratoryIcon} style={styles.icon} />
        <KaotikaText style={styles.buttonText} color='black'>Laboratory</KaotikaText>
      </Container>

      <Container style={styles.hallPosition} onPress={handlePressHall} activeOpacity={0.7}>
        <Image source={HallIcon} style={styles.icon} />
        <KaotikaText style={styles.buttonText} color='black'>Ancient Hall Of Sages</KaotikaText>
      </Container>
    </>
  );
}

// --------------------------//
// ----  ISVTAN STACK  ----- //
// ------------------------- //

const IstvanStack = () => {

  const navigation = useNavigation();

  const handlePressTower = () => {
    navigation.navigate('Laboratory Scanner');
  };

  const handlePressEthaziumCurse = () => {
    navigation.navigate('Ethazium Curse Room');
  };

  return (
    <>
      <Container style={styles.laboratoryPosition} onPress={handlePressTower} activeOpacity={0.7}>
        <Image source={LaboratoryIcon} style={styles.icon} />
        <KaotikaText style={styles.buttonText} color='black'>Laboratory Scanner</KaotikaText>
      </Container>

      <Container style={styles.ethaziumCursePosition} onPress={handlePressEthaziumCurse} activeOpacity={0.7}>
        <Image source={EthaziumCurseIcon} style={styles.icon} />
        <KaotikaText style={styles.buttonText} color='black'>Ethazium Curse Room</KaotikaText>
      </Container>
    </>
  );
}

// --------------------------//
// ----  VILLAIN STACK  ---- //
// ------------------------- //

const VillainStack = () => {

  const navigation = useNavigation();

  const handlePressTower = () => {
    navigation.navigate('Laboratory Entrance');
  };

  const handlePressHall = () => {
    navigation.navigate('Ancient Hall Of Sages');
  };

  const handlePressCurse = () => {
    navigation.navigate('Curse Room');
  };

  return (
    <>
      <Container style={styles.laboratoryPosition} onPress={handlePressTower} activeOpacity={0.7}>
        <Image source={LaboratoryIcon} style={styles.icon} />
        <KaotikaText style={styles.buttonText} color='black'>Laboratory</KaotikaText>
      </Container>scale

      <Container style={styles.hallPosition} onPress={handlePressHall} activeOpacity={0.7}>
        <Image source={HallIcon} style={styles.icon} />
        <KaotikaText style={styles.buttonText} color='black'>Ancient Hall Of Sages</KaotikaText>
      </Container>

      <Container style={styles.cursePosition} onPress={handlePressCurse} activeOpacity={0.7}>
        <Image source={CurseIcon} style={styles.icon} />
        <KaotikaText style={styles.buttonText} color='black'>Curse Room</KaotikaText>
      </Container>
    </>
  );
}

// ---------------------------//
// ----  MORTIMER STACK  ---- //
// -------------------------- //

const MortimerStack = () => {

  const navigation = useNavigation();
  const { mortimerNotification } = useMortimerNotificationContext();


  const handlePressTower = () => {
    navigation.navigate('Laboratory Acolytes List');
  };

  const handlePressHall = () => {
    navigation.navigate('Ancient Hall Of Sages');
  };

  const handlePressCure = () => {
    navigation.navigate('Cure Room');
  };


  return (
    <>
      <Container style={styles.laboratoryPosition} onPress={handlePressTower} activeOpacity={0.7}>
        <Image source={LaboratoryIcon} style={styles.icon} />
        <KaotikaText style={styles.buttonText} color='black'>Laboratory Acolytes List</KaotikaText>
      </Container>

      <Container style={styles.hallPosition} onPress={handlePressHall} activeOpacity={0.7}>
        <View style={styles.iconContainer}>
          {mortimerNotification && <Image source={AlertIcon} style={styles.alertIcon} />}
          <Image source={HallIcon} style={styles.icon} />
        </View>
        <KaotikaText style={styles.buttonText} color='black'>Ancient Hall Of Sages</KaotikaText>
      </Container>

      <Container style={styles.curePosition} onPress={handlePressCure} activeOpacity={0.7}>
        <Image source={CureIcon} style={styles.icon} />
        <KaotikaText style={styles.buttonText} color='black'>Cure Room</KaotikaText>
      </Container>

    </>
  );
}

// ------------------ //
// ----  STYLES  ---- //
// ------------------ //

/* ---- Return button ---- */
const ReturnButton = styled.TouchableOpacity`
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 1;
  background: ${BLUE_BACKGROUND};
  padding: 8px;
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 4px;
`;


const Container = styled.TouchableOpacity`
  width: ${scale(82)}px;
  height: ${verticalScale(95)}px;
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
    bottom: verticalScale(40),
    left: scale(112),
  },
  laboratoryPosition: {
    width: scale(150),
    bottom: verticalScale(450),
    left: scale(50),
  },
  oldSchoolDungeonPosition: {
    width: scale(150),
    bottom: verticalScale(130),
    left: scale(225),
  },
  hallPosition: {
    width: scale(150),
    bottom: verticalScale(340),
    left: scale(205),
  },
  cursePosition: {
    width: scale(150),
    bottom: verticalScale(180),
    left: scale(35),
  },
  curePosition: {
    width: scale(150),
    bottom: verticalScale(180),
    left: scale(35),
  },
  ethaziumCursePosition: {
    width: scale(150),
    bottom: verticalScale(280),
    left: scale(35),
  },
  icon: {
    width: verticalScale(82),
    height: verticalScale(95),
    resizeMode: 'contain',
  },
  alertIcon: {
    width: verticalScale(41),
    height: verticalScale(47),
    marginBottom: verticalScale(-45),
    marginLeft: scale(50),
    resizeMode: 'contain',
    zIndex: 10,
  },
  buttonText: {
    color: '#fff',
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
  iconContainer: {
    position: 'relative',
  },
});

export default OldSchoolScreen;
