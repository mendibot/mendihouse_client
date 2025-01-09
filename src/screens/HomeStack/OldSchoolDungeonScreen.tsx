import React from 'react';
import { StyleSheet, View, Image } from 'react-native';
import { usePlayerData } from '../../context/PlayerDataContext';
import KaotikaBackground from '../../components/KaotikaBackground';
import NavigateButton from '../../components/NavigateButton';
import { scale } from '../../utils/scaling';

// Images
const backgroundImage = require('../../assets/img/backgrounds/Dungeon.png');
const angeloImage = require('../../assets/icons/Angelo.png');

function AngeloDungeonScreen() {
  const { playerData } = usePlayerData();

  return (
    <KaotikaBackground source={backgroundImage}>
      <NavigateButton label='Return to Old School' screenName='Old School' />
      
      <View style={styles.container}>
        {playerData.angeloInDungeon && (
          <View style={styles.angeloContainer}>
            <Image 
              source={angeloImage}
              style={styles.angeloImage}
              resizeMode="contain"
            />
          </View>
        )}
      </View>
    </KaotikaBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  angeloContainer: {
    width: scale(200),
    height: scale(200),
    justifyContent: 'center',
    alignItems: 'center',
    // Optional: Add a background or border for the container
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: scale(10),
    padding: scale(10),
  },
  angeloImage: {
    width: '100%',
    height: '100%',
  },
});

export default AngeloDungeonScreen;