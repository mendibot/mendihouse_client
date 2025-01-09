import React from 'react';
import { Modal, View, StyleSheet,ImageBackground } from 'react-native';
import { usePlayerData } from '../context/PlayerDataContext';
import { Player } from '../interfaces/Player';
import KaotikaText from './KaotikaText';
import { scale } from '../utils/scaling';
import KaotikaBackground from './KaotikaBackground';

const EthaziumCurse = () => {
  const { playerData } = usePlayerData() as {playerData: Player };
  const playerDiseases = playerData?.diseases || [];
  const isBetrayer = playerData?.isBetrayer;
  const role = playerData?.role;
  
  const hasEthazium = playerDiseases.some(
    (disease) => disease.name === 'Ethazium'
  );

  if(isBetrayer || role != 'ACOLYTE'){
    return null;
  }

  return (
    <Modal
      transparent
      animationType="none"
      visible={hasEthazium}
    >
        <KaotikaBackground 
        source={require('../assets/img/backgrounds/EthaziumCurse.png')} 
      >
      <View style={styles.container}>
          <View style={styles.titleContainer}>
            <KaotikaText style={styles.title}>Ethazium Curse!</KaotikaText>
          </View>
          <View style={styles.descriptionContainer}>
            <KaotikaText style={styles.description}>
              Until Mortimer heals you, the screen will remain blocked.
            </KaotikaText>
          </View>
        </View>
      </KaotikaBackground>
    </Modal>
  );
};

export default EthaziumCurse;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between', 
    alignItems: 'center',
    paddingVertical: scale(50), 
  },
  titleContainer: {
    alignItems: 'center',
  },
  descriptionContainer: {
    alignItems: 'center',
    paddingHorizontal: scale(20), 
  },
  title: {
    fontSize: 50,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  description: {
    fontSize: 30,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
});

