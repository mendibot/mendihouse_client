import React from 'react';
import Spinner from 'react-native-loading-spinner-overlay';

// Regular spinner with customized styles.
const CustomSpinner = ({loading}) => {
  return (
    <Spinner
        visible={loading}
        textContent={'Loading...'}
        color="rgb(60, 60, 60)"
        textStyle={{ color: 'rgb(60, 60, 60)' }}
        overlayColor="rgb(242, 242, 242)"
    />
  );
};

export default CustomSpinner;
