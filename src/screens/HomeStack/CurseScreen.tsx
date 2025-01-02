
import { useEffect, useState } from "react";
import { FlatList, StyleSheet } from "react-native";
import { getAcolyteList } from "../../api/api";
import { useLoading } from "../../context/LoadingContext";
import CustomSpinner from "../../components/CustomSpinner";
import KaotikaBackground from "../../components/KaotikaBackground";
import KaotikaText from "../../components/KaotikaText";
import { scale } from "../../utils/scaling";
import { MAIN_BORDER_COLOR } from "../../constants/constants";
import styled from "styled-components/native";
import NavigateButton from "../../components/NavigateButton";
import CurseModal from "../../components/CurseModal";
import { Player } from "../../interfaces/Player";
import { Disease } from "../../interfaces/potions/Disease";

// Default Acolyte image in case 'avatar' field of the Player is not a valid image.
const defaultAcolyteImage = require('../../assets/img/Acolyte.png');

export default function CurseScreen() {

  const { loading, setLoading, setLoadingMessage } = useLoading();
  const [acolytes, setAcolytes] = useState<Player[]|undefined>(undefined);
  const [selectedPlayer, setSelectedPlayer] = useState<Player|undefined>(undefined);
  const [diseases, setDiseases] = useState<Disease[]|undefined>(undefined);

  useEffect(() => {
      (async () => {
        setLoadingMessage('Fetching the list of acolytes');
        setLoading(true);
        await fetchAcolytesList(setAcolytes);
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

      <Container>
        {
          acolytes && acolytes?.length>0
          ?
            <FlatList
              style={styles.flatList}
              contentContainerStyle={styles.flatListContainer}
              data={acolytes}
              renderItem={({ item }) => <AcolyteItem acolyte={item} setSelectedPlayer={setSelectedPlayer}/>}
              keyExtractor={item => item._id} 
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
            <KaotikaText fontSize={23} color="darkgray"> {acolyte.diseases?.length || 0}</KaotikaText>
          </KaotikaText>
      </ItemContainer>
  );
};

// ------------------------- //
// -----   FUNCTIONS   ----- //
// ------------------------- //

const fetchDiseases = async (setDisases: Function) => {

}

const fetchAcolytesList = async (setAcolytes: Function) => {
  try {
    const acolytes = await getAcolyteList();
    const loyalAcolytes = parseLoyalAcolytes(acolytes);
    const fakeData = [
      {
        nickname: 'Izeta',
        avatar: 'https://lh3.googleusercontent.com/a/ACg8ocIWPV28aeLsP20wDM8j0pzjPVb5EU0vXvmo6Az_Vf8wuMdn=s96-c'
      },
      {
        nickname: 'The Chinese',
        avatar: 'https://lh3.googleusercontent.com/a/ACg8ocK1xYKWS7Mi0u3hC6Yxk1S0WXhQwfZc0NRNAlMP7piNF6i3Hgs=s96-c'
      }, 
      {
        nickname: 'Gastino Il Bitwise',
        avatar: 'https://lh3.googleusercontent.com/a/ACg8ocIWPV28aeLsP20wDM8j0pzjPVb5EU0vXvmo6Az_Vf8wuMdn=s96-c'
      },
      {
        nickname: 'Dr Github',
        avatar: 'https://lh3.googleusercontent.com/a/ACg8ocK1xYKWS7Mi0u3hC6Yxk1S0WXhQwfZc0NRNAlMP7piNF6i3Hgs=s96-c'
      }
    ]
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
  margin-top: ${scale(40)}px;
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 5px;
`

const ItemContainer = styled.TouchableOpacity`
  flex-direction: row;
  align-items:center;
  justify-content:center;
  padding: ${scale(7)}px;
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 5px; 
  width: 100%;
  gap: ${scale(20)}px;
`

const Avatar = styled.Image`
  width: ${scale(50)}px; 
  height: ${scale(50)}px; 
  borderRadius: ${scale(25)}px; 
`

const styles = StyleSheet.create({
  
  flatList: {
    flex:1,
    padding: scale(20),
  },
  flatListContainer: {
    gap: scale(20),
    flexDirection: 'column'
  }

});