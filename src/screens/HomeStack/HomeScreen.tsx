import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import PlayerData from '../../components/PlayerData';
import CustomSpinner from '../../components/CustomSpinner';
import KaotikaText from '../../components/KaotikaText';

import styled from 'styled-components/native';
import { BLUE_BACKGROUND, MAIN_BORDER_COLOR } from '../../constants/constants';

// -- CONTEXT -- //
import {usePlayerData} from '../../context/PlayerDataContext';
import KaotikaBackground from '../../components/KaotikaBackground';
import { useLoading } from '../../context/LoadingContext';

// -- IMAGES -- //
const backgroundImage = require('../../assets/img/backgrounds/HomeBackground.png');

function HomeScreen({navigation}) {
  
  const { playerData, setPlayerData } = usePlayerData();
  const { loading, setLoading, setLoadingMessage } = useLoading();

  const handleReturnButtonPress = () => {
    navigation.navigate("MapScreen");
  };

  if (loading) {
    return <CustomSpinner loading={loading} />;
  }

  return (
    <KaotikaBackground source={backgroundImage}>
      <ReturnButton onPress={handleReturnButtonPress}>
          <KaotikaText>Open the Map</KaotikaText>
        </ReturnButton>
      <PlayerData playerData={playerData}/>
    </KaotikaBackground>
  );
}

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

const styles = StyleSheet.create({
  view: {
    flex: 1, 
    justifyContent: 'center',
    alignItems: 'center',
  }
})

export default HomeScreen;
