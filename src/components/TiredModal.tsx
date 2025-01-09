import React from 'react';
import { Modal, View, StyleSheet } from 'react-native';
import { usePlayerData } from '../context/PlayerDataContext';
import { Player } from '../interfaces/Player';
import KaotikaText from './KaotikaText';
import KaotikaBackground from './KaotikaBackground';

const Tired = () => {

  const { playerData } = usePlayerData() as {playerData: Player };
  const playerAttributes = playerData?.attributes;
  const playerDiseases = playerData?.diseases || [];
  const resistence = playerAttributes?.resistence;
  const isBetrayer = playerData?.isBetrayer
  const role = playerData?.role;

  const isTired = Number(resistence) <= 30;

  const hasEthazium = playerDiseases.some(
    (disease) => disease.name === 'Ethazium'
  );

  const showModal = isTired && !hasEthazium;

  if(resistence === undefined || isBetrayer || role != 'ACOLYTE'){
    return null;
  }


  return (
    <Modal
    transparent
    animationType="none"
    visible={showModal}
  >
    <KaotikaBackground 
     source={require('../assets/img/backgrounds/Tired.png')}
    >
    <View style={styles.container}>
    <KaotikaText style={styles.title}>You are Tired!</KaotikaText>
    <KaotikaText style={styles.description}>You don't have enough resistance.  You will only recover 100% if mortimer applies cataplasma.</KaotikaText>
    </View>
    </KaotikaBackground>
  </Modal>
  );
};

export default Tired;

const styles = StyleSheet.create({
  title: {
    fontSize: 58,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
    marginTop: 50, 
  },
  description: {
    fontSize: 35,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
    marginBottom: 50, 
  },
  container: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 20, 
  },
});
