import React from 'react';
import { Modal, View, StyleSheet } from 'react-native';
import { usePlayerData } from '../context/PlayerDataContext';
import { Player } from '../interfaces/Player';
import KaotikaText from './KaotikaText';

const Tired = () => {
  const { playerData } = usePlayerData() as {playerData: Player };
  const playerAttributes = playerData?.attributes;
  const playerDiseases = playerData?.diseases || [];


  const resistence = playerAttributes?.resistence;

  const isTired = resistence === undefined || Number(resistence) <= 30;

  const hasEthazium = playerDiseases.some(
    (disease) => disease.name === 'Ethazium'
  );

  const showModal = isTired && !hasEthazium;


  return (
    <Modal
    transparent
    animationType="none"
    visible={showModal}
  >
    <View style={styles.overlay}>
    <KaotikaText style={styles.title}>You are Tired!</KaotikaText>
    </View>
  </Modal>
  );
};

export default Tired;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 58,
    textAlign: 'center',
  },
  diseases: {
    fontSize: 34,
    textAlign: 'center',
  },
});