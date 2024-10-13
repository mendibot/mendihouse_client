import React from 'react';
import { StyleSheet, View, ImageBackground, Modal } from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';
import { useLoading } from '../context/LoadingContext';

const CustomSpinner = () => {
  const { loading } = useLoading();

  if (!loading) {
    // Don't render anything if not loading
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
        {/* <View style={styles.spinnerContainer}>
          <Spinner
            animation='fade'
            visible={loading}
            textContent={'Loading...'}
            color="rgb(60, 60, 60)"
            textStyle={styles.spinnerText}
            overlayColor="transparent" 
          />
        </View> */}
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  spinnerText: {
    color: 'rgb(60, 60, 60)',
    fontFamily: 'kaotika-font-bold',
  },
});

export default CustomSpinner;


