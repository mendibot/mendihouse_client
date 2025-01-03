import React, { useEffect, useState } from 'react';
import { View, Text, Alert, StyleSheet } from 'react-native';
import KaotikaBackground from '../../components/KaotikaBackground';
import LaboratoryQR from '../../components/LaboratoryQR';
import { scale } from '../../utils/scaling';
import { usePlayerData } from '../../context/PlayerDataContext';
import CustomSpinner from '../../components/CustomSpinner';
import { useLoading } from '../../context/LoadingContext';
import { toggleLaboratoryEntrance } from '../../api/api';
import { useNavigation } from '@react-navigation/native';
import NavigateButton from '../../components/NavigateButton';

// -- IMAGES -- //
const backgroundImage = require('../../assets/img/backgrounds/QRBackground.png');

function QRScreen({travelToLaboratory}) {
  const navigation = useNavigation();
  const {playerData, setPlayerData} = usePlayerData();
  const {loading, setLoading, setLoadingMessage} = useLoading();

  useEffect(() => {
    
    console.log(" \n\n\n=== ENTRA QR SCREEN === \n\n\n");

    if (playerData.role === 'VILLAIN') {
      setLoading(true);
      setLoadingMessage("Traveling to Laboratory");
      toggleLaboratoryEntrance(playerData.email, setPlayerData);
    }
  }, []);


  if (loading) {
    return (
      <CustomSpinner loading={loading} />
    )
  }

  return (
    <KaotikaBackground source={backgroundImage}>
        {playerData?.isBetrayer ? (
            <>
            <NavigateButton label='Return to Hollow' screenName='BetrayerHollow' />
            <LaboratoryQR />
        </>
        ) : (
            <>
                <NavigateButton label='Return to Old School' screenName='Old School' />
                <LaboratoryQR />
            </>
        )}
    </KaotikaBackground>
 );
}

// Define your styles here
const styles = StyleSheet.create({
  view: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  qrContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',  // Black background for contrast
    padding: scale(10),               // Padding around QR code
    borderRadius: scale(50),          // Optional: Rounded corners
  },
});

export default QRScreen;
