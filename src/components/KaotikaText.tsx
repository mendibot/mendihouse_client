import React from 'react';
import { Text, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from '../utils/scaling';

const KaotikaText = ({ children, fontSize = 25, bold = false, style }) => {

  // Determine the font family based on the 'bold' prop
  const fontFamily = bold ? 'kaotika-font-bold' : 'kaotika-font';

  return (
    <Text style={[styles.textStyle, { fontFamily, fontSize: scale(fontSize) }, style]}>
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  textStyle: {
    textAlign: 'center',
    color: 'white',
    textShadowColor: 'white',
    textShadowOffset: {width: 0, height: 2},
    textShadowRadius: 5,
  },
});

// Define prop types for the component
KaotikaText.propTypes = {
  children: PropTypes.node.isRequired,
  fontSize: PropTypes.number,
  bold: PropTypes.bool,
  style: PropTypes.oneOfType([
    PropTypes.object,
    PropTypes.array,
  ]),
};


export default KaotikaText;
