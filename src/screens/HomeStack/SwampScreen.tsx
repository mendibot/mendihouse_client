import React, { useEffect, useState } from 'react';
import { View, SafeAreaView, StyleSheet } from 'react-native';
import MapView from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import styled from 'styled-components/native';
import KaotikaText from '../../components/KaotikaText';
import { BLUE_BACKGROUND, MAIN_BORDER_COLOR } from '../../constants/constants';

const SwampScreen = ({ navigation }) => {
  const [isMapReady, setIsMapReady] = useState(false);

  // Ensure MapView renders only after component mounts
  useEffect(() => {
    const initializeMap = async () => {
      // Simulate any async setup if needed
      setIsMapReady(true);
    };
    initializeMap();
  }, []);

  const handleReturnButtonPress = () => {
    navigation.navigate("MapScreen");
  };

  return (
    <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      {/* Return button */}
      <ReturnButton onPress={handleReturnButtonPress}>
        <KaotikaText>Return to Map</KaotikaText>
      </ReturnButton>

      {/* Map */}
      {isMapReady && (
        <MapView style={styles.mapViewStyle}
          initialRegion={{
            latitude: 43.3213,
            longitude: -1.9853,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          }}
        />
      )}

      {/* Ingredients Pouch */}
      <IngredientsPouch>
        <IngredientContainer />
        <IngredientContainer />
        <IngredientContainer />
        <IngredientContainer />
      </IngredientsPouch>
    </SafeAreaView>
  );
};

// ---------------------- //
// -----   STYLES   ----- //
// ---------------------- //

/* ---- Return button ---- */
const ReturnButton = styled.TouchableOpacity`
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 1;
  background: ${BLUE_BACKGROUND};
  padding: 8px;
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 4px;
`;

/* ---- Ingredients Pouch ---- */
const IngredientsPouch = styled.View`
  width: 100%;
  height: 15%;
  background: red;
  flex-direction: row;
`;

const IngredientContainer = styled.View`
  width: 25%;
  height: 100%;
  border: 1px solid ${MAIN_BORDER_COLOR};
  background: ${BLUE_BACKGROUND};
`;

/* ---- Map View ----*/
const styles = StyleSheet.create({
  mapViewStyle: {
    width: "100%",
    height: "85%",
  }
});

export default SwampScreen;