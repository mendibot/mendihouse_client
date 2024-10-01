import React from 'react';
import { StyleSheet, View } from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';
import KaotikaText from './KaotikaText';

// Regular spinner with customized styles.
const CustomSpinner = ({loading}) => {

  return (
    <Spinner
        animation='fade'
        visible={loading}
        textContent={'Loading...'}
        color="rgb(60, 60, 60)"
        textStyle={styles.spinner}
        overlayColor="rgb(242, 242, 242)"
    />
  );
};

const styles = StyleSheet.create({
  spinner: {
    color: 'rgb(60, 60, 60)',
    fontFamily: 'kaotika-font-bold',
  }
});

export default CustomSpinner;
