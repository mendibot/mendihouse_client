import React from 'react';
import { StyleSheet, View, ImageBackground, Modal , Text} from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';
import { useLoading } from '../context/LoadingContext';

const CustomSpinner = () => {
  const { loading, loadingMessage } = useLoading();

  if (!loading) {
    return null;
  }

  return (
    <Modal
      transparent={true}
      animationType="fade"
      visible={loading}
    >
      <ImageBackground 
        source={require('../assets/img/backgrounds/Epic_Loading.png')} 
        style={styles.background}
      >
        <View style={styles.spinnerContainer}>
          {loadingMessage ? <Text style={styles.spinnerText}>{loadingMessage}</Text> : null}
        </View>
      </ImageBackground>
    </Modal>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  spinnerContainer: {
    flex: 1,
    justifyContent: 'flex-end', 
    alignItems: 'center',
    paddingBottom: 40, 
  },
  spinnerText: {
    color: '#FFFFFF',
    fontFamily: 'kaotika-font-bold',
    fontSize: 25,
    marginTop: 20,
  },
});

export default CustomSpinner;


