import React from 'react';
import { StyleSheet, View, ImageBackground } from 'react-native';
import { useNavigation } from '@react-navigation/native'; // To handle navigation
import hollowBackground from '../assets/img/backgrounds/HollowLost.png';
import NavigateButton from '../components/NavigateButton';
import { usePlayerData } from '../context/PlayerDataContext';

const HollowOfLost = () => {
    const { playerData } = usePlayerData() || {};

  return (
    <ImageBackground source={hollowBackground} style={styles.background}>
      <View style={styles.container}>
      {playerData && !playerData?.isBetrayer && (
          <NavigateButton label="Return to Map" screenName="Map" />
        )}
      </View>
    </ImageBackground>
  );
};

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
});

export default HollowOfLost;

