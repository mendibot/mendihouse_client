import React from 'react';
import { StyleSheet, View, ImageBackground, Modal , Text, ActivityIndicator} from 'react-native';
import { useLoading } from '../context/LoadingContext';
import KaotikaText from './KaotikaText';
import { scale } from '../utils/scaling';

const CustomSpinner = () => {
  const { loading, loadingMessage } = useLoading() as {loading: boolean, loadingMessage: string};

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
        source={require('../assets/img/backgrounds/EpicLoading.png')} 
        style={styles.background}
      >
        <View style={styles.spinnerContainer}>
          <ActivityIndicator size="large" color="white" />
        </View>
        <View style={styles.textContainer}>
          {loadingMessage ? <KaotikaText>{loadingMessage}</KaotikaText> : null}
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
    height: '90%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    height: '10%',
    alignItems: 'center',
    paddingHorizontal: scale(50),
    marginBottom: scale(10),
  },
});

export default CustomSpinner;


