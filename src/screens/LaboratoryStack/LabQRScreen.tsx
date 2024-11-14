import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import LaboratoryQR from '../../components/LaboratoryQR';
import { toggleLaboratoryEntrance } from '../../api/api';
import { usePlayerData } from '../../context/PlayerDataContext';
import KaotikaBackground from '../../components/KaotikaBackground';
import ImageButton from '../../components/ImageButton';

function LabQRScreen() {

  const {playerData, setPlayerData} = usePlayerData();

  const handleExit = async () => {
    await toggleLaboratoryEntrance(playerData.email, setPlayerData);
  } 

  return (
    <KaotikaBackground source={require('../../assets/img/backgrounds/LaboratoryExitBackground.png')}>
      <View style={styles.view}>
        {playerData.role === 'ACOLYTE'
        ?
          <LaboratoryQR />
        :
          <ImageButton title={'Exit Laboratory'} onPress={handleExit}/>
        }

      </View>
    </KaotikaBackground>
  );
}

const styles = StyleSheet.create({
  view: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center' 
  }
});


export default LabQRScreen;

