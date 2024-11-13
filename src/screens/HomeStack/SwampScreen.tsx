import React, { useEffect } from 'react';
import { View } from 'react-native';
import styled from 'styled-components/native';
import KaotikaText from '../../components/KaotikaText';
import { BLUE_BACKGROUND, MAIN_BORDER_COLOR } from '../../constants/constants';
import { getArtefacts } from '../../../api';
import { useArtefats } from '../../context/Artefats';
import { useLoading } from '../../context/LoadingContext';
import CustomSpinner from '../../components/CustomSpinner';

const SwampScreen = ({navigation}) => {

const { artefacts, setArtefacts } = useArtefats();
const {loading,setLoading ,setLoadingMessage} = useLoading();

useEffect(() => {
  const fetchArtefacts = async () => {
    try {
      setLoadingMessage("Loading artefacts...");
      setLoading(true);
      await getArtefacts(setArtefacts);     
    } catch (error) {
      console.error("Error in obtaining artefacts:", error);
      setLoadingMessage("Error when loading artefacts");
    } finally {
      setLoading(false);
    }
  };

  fetchArtefacts();
}, [setArtefacts, setLoading, setLoadingMessage]);


  const handleReturnButtonPress = () => {
    navigation.navigate("MapScreen");
  }

  if (loading) {
    return <CustomSpinner loading={loading} />;
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
     
      {/* Return button */}
      <ReturnButton onPress={handleReturnButtonPress}>
        <KaotikaText>Return to Map</KaotikaText>
      </ReturnButton>

      {/* Map */}
      <MapView></MapView>

      {/* Ingredients Pouch */}
      <IngredientsPouch>
        <IngredientContainer />
        <IngredientContainer />
        <IngredientContainer />
        <IngredientContainer />
      </IngredientsPouch>
    </View>
  );
}

// ---------------------- //
// -----   STYLES   ----- //
// ---------------------- //

/* ---- Return button ---- */

const ReturnButton = styled.TouchableOpacity`
  position:absolute;
  top:10px;
  right:10px;
  z-index:1;
  background: ${BLUE_BACKGROUND};
  padding: 8px;
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 4px; 
`

/* ---- Map ---- */

const MapView = styled.View`
  width: 100%;
  height: 85%;
  background: blue;
`

/* ---- Ingredients Pouch ---- */

const IngredientsPouch = styled.View`
  width: 100%;
  height: 15%;
  background: red;
  flex:1;
  flex-direction:row;
`

const IngredientContainer = styled.View`
  width: 25%;
  height: 100%;
  border: 1px solid ${MAIN_BORDER_COLOR};
  background: ${BLUE_BACKGROUND};
`



export default SwampScreen;
