import React, { useEffect, useState } from 'react';
import { Modal, View, Text, StyleSheet } from 'react-native';

const EthaziumCurse = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 20000);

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
        <Text style={styles.title}>ethazium curse</Text>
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
    color: '#fff',
    fontSize: 24,
    textAlign: 'center',
  },
});

