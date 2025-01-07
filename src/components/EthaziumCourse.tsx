import React from 'react';
import { Modal, View, StyleSheet } from 'react-native';
import { usePlayerData } from '../context/PlayerDataContext';
import { Player } from '../interfaces/Player';
import KaotikaText from './KaotikaText';

const EthaziumCurse = () => {
  const { playerData } = usePlayerData() as {playerData: Player };
  const playerDiseases = playerData?.diseases || [];

  const hasEthazium = playerDiseases.some(
    (disease) => disease.name === 'Ethazium'
  );
  

  return (
    <Modal
      transparent
      animationType="none"
      visible={hasEthazium}
    >
      <View style={styles.overlay}>
        <KaotikaText style={styles.title}>Ethazium curse!</KaotikaText>
      </View>
    </Modal>
  );
};

export default EthaziumCurse;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 50,
    textAlign: 'center',
  },
});

