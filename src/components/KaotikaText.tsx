import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { scale, verticalScale } from '../utils/scaling';
import { StyleProp, TextStyle } from 'react-native';

interface KaotikaTextProps {
  children: React.ReactNode,
  fontSize?: number,
  bold?: boolean,
  color?: string,
  style?: StyleProp<TextStyle>,
  numberOfLines?: number,
}

const KaotikaText: React.FC<KaotikaTextProps> = ({ children, fontSize = 25, bold = false, color = 'white', style, numberOfLines }) => {

  // Determine the font family based on the 'bold' prop
  const fontFamily = bold ? 'kaotika-font-bold' : 'kaotika-font';

  return (
    <Text numberOfLines={numberOfLines} style={[styles.textStyle, { fontFamily, fontSize: verticalScale(fontSize), color, textShadowColor: color }, style]}>
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  textStyle: {
    textAlign: 'center',
    textShadowOffset: {width: 0, height: 2},
    textShadowRadius: 5,
  },
});

export default KaotikaText;
