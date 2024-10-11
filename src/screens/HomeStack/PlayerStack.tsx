// PlayerAttributes.js

import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function PlayerAttributes({ navigation }) {
  return (
    <View style={styles.container}>
      <Text>Player Attributes Screen</Text>
      <Button
        title="Go to Equipment"
        onPress={() => navigation.navigate('Equipment')}
      />
      <Button
        title="Go to Inventory"
        onPress={() => navigation.navigate('Inventory')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
