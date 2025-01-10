
import { useEffect, useState } from "react";
import { FlatList, StyleSheet } from "react-native";
import { getAcolyteList, getDiseases } from "../../api/api";
import { useLoading } from "../../context/LoadingContext";
import CustomSpinner from "../../components/CustomSpinner";
import KaotikaBackground from "../../components/KaotikaBackground";
import KaotikaText from "../../components/KaotikaText";
import { scale, verticalScale } from "../../utils/scaling";
import { MAIN_BORDER_COLOR } from "../../constants/constants";
import styled from "styled-components/native";
import NavigateButton from "../../components/NavigateButton";
import CurseModal from "../../components/CurseModal";
import { Player } from "../../interfaces/Player";
import { Disease } from "../../interfaces/potions/Disease";
import { populateDiseases } from "../../utils/player";

// Default Acolyte image in case 'avatar' field of the Player is not a valid image.
const defaultAcolyteImage = require('../../assets/img/Acolyte.png');

export default function CurseScreen() {

  const { loading, setLoading, setLoadingMessage } = useLoading();
  const [acolytes, setAcolytes] = useState<Player[]|undefined>(undefined);
  const [selectedPlayer, setSelectedPlayer] = useState<Player|undefined>(undefined);
  const [diseases, setDiseases] = useState<Disease[]|undefined>(undefined);

  // The 'acolytes' array is not updated when the selectedPlayer changes, so if one player is cursed, the acolytes array wouldnt be updated naturally.
  // With this useEffect, when the selectedPlayer is changed, the acolytes array refreshes.
  useEffect(() => {

    if (!selectedPlayer || !acolytes) return;

    const updatedAcolytes = acolytes.map((acolyte) =>
      acolyte.email === selectedPlayer.email ? selectedPlayer : acolyte
    );

    setAcolytes(updatedAcolytes);

  }, [selectedPlayer])

  useEffect(() => {
      (async () => {
        setLoading(true);
        setLoadingMessage('Getting the list of acolytes');
        await fetchAcolytesList(setAcolytes);
        setLoadingMessage('Getting the list of ingredients');
        await fetchDiseases(setDiseases);
        setLoading(false);
      })();
  }, []);

  if (loading) {
    return <CustomSpinner loading={loading} />
  }
  
  return (
    <KaotikaBackground source={require('../../assets/img/backgrounds/TowerBackground.png')}>

      {(selectedPlayer !== undefined && diseases !== undefined) && (
        <CurseModal
          setSelecedPlayer={setSelectedPlayer}
          playerData={selectedPlayer}
          diseases={diseases}
        />
      )}

      <NavigateButton label='Return to Old School' screenName='Old School' />

      <KaotikaText style={styles.title} fontSize={30}>Select an acolyte to apply a curse</KaotikaText>

      <Container>
        {
          acolytes && acolytes?.length>0
          ?
            <FlatList
              style={styles.flatList}
              contentContainerStyle={styles.flatListContainer}
              data={acolytes}
              renderItem={({ item }) => <AcolyteItem acolyte={item} setSelectedPlayer={setSelectedPlayer}/>}
              keyExtractor={item => item.nickname} 
              numColumns={1}
              persistentScrollbar={true}
            />
          :
          <KaotikaText fontSize={40} style={{padding: scale(10)}}>No acolytes could be found.</KaotikaText>
        }
      </Container>
      
    </KaotikaBackground>
  );

}

// Component for each item of the list
interface AcolyteItemProps {
  acolyte: Player,
  setSelectedPlayer: Function
}

const AcolyteItem: React.FC<AcolyteItemProps> = ({ acolyte, setSelectedPlayer }) => {

  const [imageError, setImageError] = useState(false);

  return (

      <ItemContainer
        onPress={() => setSelectedPlayer(acolyte)}
      >
          <Avatar 
            source={imageError ? defaultAcolyteImage : { uri: acolyte.avatar }}
            onError={() => setImageError(true)}
          />

          <KaotikaText fontSize={25}> 
            {acolyte.nickname} 

            <KaotikaText fontSize={23} color="darkgray">
            {' '}{acolyte.diseases?.length || 0}
            </KaotikaText>
            
          </KaotikaText>

      </ItemContainer>
  );
};

// ------------------------- //
// -----   FUNCTIONS   ----- //
// ------------------------- //

const fetchDiseases = async (setDiseases: Function) => { 
  const hiddenDiseasesNames = ["Putrid Plague", "Epic Weakness", "Medular Apocalypse"];
  let diseases = await getDiseases();  
  diseases = diseases?.filter((disease: Disease) => !hiddenDiseasesNames.includes(disease.name)); 
  setDiseases(diseases);
}

const fetchAcolytesList = async (setAcolytes: Function) => {
  try {

    let acolytes: Player[] = await getAcolyteList();
    acolytes = await Promise.all(acolytes.map(async (acolyte) => {
      const populatedPlayer = await populateDiseases(acolyte); 
      return populatedPlayer;
    }));
    
    const loyalAcolytes = parseLoyalAcolytes(acolytes);
    setAcolytes(loyalAcolytes);
  } catch (error) {
    console.log(`Error in 'fetchAcolytesList(): `, error);
  }
}

const parseLoyalAcolytes = (acolytesList: Player[]) => {

  // We only need acolytes that are not betrayers.
  const loyalAcolytes = acolytesList.filter(acoylte => !acoylte.isBetrayer);

  // Just save the needed data to have a better readability in the console.
  const parsedData = loyalAcolytes.map(((acolyte: Player) => {
    return {
      email: acolyte.email,
      avatar: acolyte.avatar,
      nickname: acolyte.nickname,
      diseases: acolyte.diseases
    }
  }));

  return parsedData;
}


// ---------------------- //
// -----   STYLES   ----- //
// ---------------------- //

const Container = styled.View`
  width: 85%;
  height: 80%;
  background: rgba(35, 36, 40, .9);
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 5px;
  margin-top: ${verticalScale(10)}px;
`

const ItemContainer = styled.TouchableOpacity`
  flex-direction: row;
  align-items:center;
  justify-content:center;
  padding: ${scale(7)}px;
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 5px; 
  width: 100%;
  gap: ${verticalScale(20)}px;
  margin-top: ${verticalScale(10)}px;
  margin-bottom: ${verticalScale(5)}px;
   
`
const Avatar = styled.Image`
  width: ${verticalScale(55)}px; 
  height: ${verticalScale(55)}px; 
  border-radius: 99px;
`

const styles = StyleSheet.create({
  title: {
    marginTop: verticalScale(40),
  },
  flatList: {
    flex:1,
    paddingHorizontal: scale(20),
  },
  flatListContainer: {
    flexDirection: 'column'
  }

});