  import React, { useEffect, useState } from 'react';
  import { View, StyleSheet, TouchableOpacity, ImageBackground, Dimensions, Image } from 'react-native';
  import KaotikaText from '../../components/KaotikaText';
  import { useNavigation } from '@react-navigation/native';
  import { usePlayerData } from '../../context/PlayerDataContext';
  import styled from 'styled-components';

  const backgroundImage = require('../../assets/img/backgrounds/Map.png');
  const LaboratoryIcon = require('../../assets/icons/LaboratoryIcon.png');
  const TowerIcon = require('../../assets/icons/TowerIcon.png');
  const SwampIcon = require('../../assets/icons/SwampIcon.png');
  const OldSchoolIcon = require('../../assets/icons/SwampIcon.png');

  const MapScreen = () => {
    
    const { playerData } = usePlayerData() || {}; 
    const role = playerData?.role;

    return (
      <ImageBackground source={backgroundImage} style={styles.background}>
        {role === 'ACOLYTE' && <AcolyteStack />}
        {role === 'MORTIMER' && <MortimerStack />}
        {role === 'VILLAIN' && <VillainStack />}
        {role === 'ISTVAN' && <IstvanStack />}
      </ImageBackground>
    );
  };


  // --------------------------//
  // ----  ACOLYTE STACK  ---- //
  // ------------------------- //

  const AcolyteStack = () => {

    const navigation = useNavigation();

    const handlePressLaboratory = () => {
      navigation.navigate('QRScreen');
    };

    const handlePressTower = () => {
      navigation.navigate('TowerDoorScreen');
    };

    const handlePressSwamp = () => {
      navigation.navigate('SwampScreen');
    }

    return (
      <>
        <Container style={styles.laboratoryPosition} onPress={handlePressLaboratory} activeOpacity={0.7}>
          <Image source={LaboratoryIcon} style={styles.icon} />
          <KaotikaText style={styles.buttonText}>Laboratory</KaotikaText>
        </Container>
        <Container style={styles.towerPosition} onPress={handlePressTower} activeOpacity={0.7}>
          <Image source={TowerIcon} style={styles.icon} />
          <KaotikaText style={styles.buttonText}>Tower</KaotikaText>
        </Container>
        <Container style={styles.swampPosition} onPress={handlePressSwamp} activeOpacity={0.7}>
          <Image source={SwampIcon} style={styles.icon} />
          <KaotikaText style={styles.buttonText}>Swamp</KaotikaText>
        </Container>
      </>
    );
  }

  // --------------------------//
  // ----  ACOLYTE STACK  ---- //
  // ------------------------- //

  const VillainStack = () => {

    const navigation = useNavigation();

    const handlePressLaboratory = () => {
      navigation.navigate('QRScreen');
    };

    const handlePressSwamp = () => {
      navigation.navigate('SwampScreen');
    }

    return (
      <>
        <Container style={styles.laboratoryPosition} onPress={handlePressLaboratory} activeOpacity={0.7}>
          <Image source={LaboratoryIcon} style={styles.icon} />
          <KaotikaText style={styles.buttonText}>Laboratory</KaotikaText>
        </Container>
        <Container style={styles.swampPosition} onPress={handlePressSwamp} activeOpacity={0.7}>
          <Image source={SwampIcon} style={styles.icon} />
          <KaotikaText style={styles.buttonText}>Swamp</KaotikaText>
        </Container>
      </>
    );
  }

  // --------------------------//
  // ----  ISTVAN STACK  ---- //
  // ------------------------- //

  const IstvanStack = () => {

    const navigation = useNavigation();

    const handlePressLaboratory = () => {
      navigation.navigate('CameraScreen');
    };

    return (
      <>
        <Container style={styles.laboratoryPosition} onPress={handlePressLaboratory} activeOpacity={0.7}>
          <Image source={LaboratoryIcon} style={styles.icon} />
          <KaotikaText style={styles.buttonText}>Laboratory Scanner</KaotikaText>
        </Container>
      </>
    );
  }

  // -------------------------- //
  // ----  MORTIMER STACK  ---- //
  // -------------------------- //

  const MortimerStack = () => {

    const navigation = useNavigation();

    const handlePressLaboratoryList = () => {
      navigation.navigate('Laboratory Acolytes List');
    };

    const handlePressTowerList = () => {
      navigation.navigate('Tower Acolytes List');
    };
    
    const handlePressSwamp = () => {
      navigation.navigate('SwampScreen');
    }

    const handlePressOldSchool = () => {
      navigation.navigate('HomeScreen');
    }

    return (
      <>
        <Container style={styles.oldSchoolPosition} onPress={handlePressOldSchool} activeOpacity={0.7}>
          <Image source={OldSchoolIcon} style={styles.icon} />
          <KaotikaText style={styles.buttonText}>Old School</KaotikaText>
        </Container>
        <Container style={styles.laboratoryPosition} onPress={handlePressLaboratoryList} activeOpacity={0.7}>
          <Image source={LaboratoryIcon} style={styles.icon} />
          <KaotikaText style={styles.buttonText}>Laboratory Acolytes</KaotikaText>
        </Container>
        <Container style={styles.towerPosition} onPress={handlePressTowerList} activeOpacity={0.7}>
          <Image source={TowerIcon} style={styles.icon} />
          <KaotikaText style={styles.buttonText}>Tower Acolytes</KaotikaText>
        </Container>
        <Container style={styles.swampPosition} onPress={handlePressSwamp} activeOpacity={0.7}>
          <Image source={SwampIcon} style={styles.icon} />
          <KaotikaText style={styles.buttonText}>Swamp</KaotikaText>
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
    laboratoryPosition: {
      bottom: 220,
      right: 145,
    },
    oldSchoolPosition: {
      bottom: 80,
      right: 145,
    },
    towerPosition: {
      bottom: 350,
      right: 245,
    },
    swampPosition: {
      bottom: 350,
      left: 245,
    },
    icon: {
      width: 82,
      height: 95,
      resizeMode: 'contain',
    },
    buttonText: {
      color: '#fff',
      fontSize: 23,
      marginTop: -10, 
    },
  });

  export default MapScreen;

