import React, { useEffect, useState } from 'react';
import { Modal, View, Text, StyleSheet } from 'react-native';
import { usePlayerData } from '../context/PlayerDataContext';
import { Player } from '../interfaces/Player';

const EthaziumCurse = () => {
  const [visible, setVisible] = useState(true);
  const { playerData } = usePlayerData() as {playerData: Player };
  
  
  useEffect(() => {
    // Después de 5 segundos ocultamos el modal
    const timer = setTimeout(() => {
      setVisible(false);
    }, 20000);

    // Limpiamos el temporizador cuando se desmonte el componente
    return () => clearTimeout(timer);
  }, []);
  
  if (!visible) {
    return null;
  }

  return (
    <Modal
      transparent
      animationType="none"
      visible={visible}
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>Ethazium curse</Text>
      </View>
    </Modal>
  );
};

export default EthaziumCurse;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    // Cubre toda la pantalla con un fondo oscuro
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 24,
    textAlign: 'center',
  },
});

