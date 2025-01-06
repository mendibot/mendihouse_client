import React, { useEffect, useState } from 'react';
import { Modal, View, Text, StyleSheet } from 'react-native';
import { usePlayerData } from '../context/PlayerDataContext';
import { Player } from '../interfaces/Player';
import KaotikaText from './KaotikaText';

const DiseasesCurse = () => {
  const { playerData } = usePlayerData() as {playerData: Player };
  const playerDiseases = playerData?.diseases || [];
  
if (playerDiseases.length === 0) {
    return null;
  }

  return (
    <Modal
    transparent
    animationType="none"
    visible={true}
  >
    <View style={styles.overlay}>
    <KaotikaText style={styles.title}>You are sick!</KaotikaText>
    <KaotikaText style={styles.diseases}>Diseases:</KaotikaText>
      {playerDiseases.map((disease) => (
        <KaotikaText key={disease._id} style={styles.diseases}>
          {disease.name}
        </KaotikaText>
      ))}
    </View>
  </Modal>
  );
};

export default DiseasesCurse;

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