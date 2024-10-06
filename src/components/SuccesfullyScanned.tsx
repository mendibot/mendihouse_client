import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const SuccessMessage = ({ message })=> {
  return (
    <View style={styles.container}>
    <Text style={styles.text}>{message}</Text>
  </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(0, 128, 0, 0.5)',  // Verde con opacidad
    padding: 20,
    borderRadius: 15,  // Esquinas redondeadas
    alignItems: 'center',  // Centra el contenido horizontalmente
    justifyContent: 'center',  // Centra el contenido verticalmente
    width: 300,
    alignSelf: 'center',  // Centra el componente en la pantalla
    marginTop: 50,  // Márgenes opcionales
  },
  text: {
    color: '#fff',  // Texto en blanco
    fontSize: 18,
    fontWeight: 'bold',  // Opcional, para destacar el texto
  },
});

export default SuccessMessage;
