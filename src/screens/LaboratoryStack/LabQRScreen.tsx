import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import LaboratoryQR from '../../components/LaboratoryQR';

import KaotikaBackground from '../../components/KaotikaBackground';

function LabQRScreen() {

  return (
    <KaotikaBackground source={require('../../assets/img/backgrounds/LaboratoryExitBackground.png')}>
      <View style={styles.view}>
        <LaboratoryQR />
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

