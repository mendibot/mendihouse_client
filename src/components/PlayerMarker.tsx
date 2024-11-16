// PlayerMarker.js
import React from 'react';
import { Marker } from 'react-native-maps';
import { Image, View, StyleSheet } from 'react-native';

const PlayerMarker = React.memo(({ player }) => {
    return (
      <Marker
        coordinate={player.coordinates}
        title={player.nickname}
      >
        {player.avatar ? (
          <Image source={{ uri: player.avatar }} style={styles.avatarStyle} />
        ) : (
          <View style={styles.defaultMarkerStyle} />
        )}
      </Marker>
    );
  });
  

const styles = StyleSheet.create({
  avatarStyle: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  defaultMarkerStyle: {
    width: 20,
    height: 20,
    backgroundColor: 'blue',
    borderRadius: 10,
  },
});

export default PlayerMarker;
