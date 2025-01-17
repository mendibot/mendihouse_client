
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { getAcolyteList } from "../../api/api";
import { useLoading } from "../../context/LoadingContext";
import CustomSpinner from "../../components/CustomSpinner";
import KaotikaBackground from "../../components/KaotikaBackground";
import KaotikaText from "../../components/KaotikaText";
import { scale, verticalScale } from "../../utils/scaling";
import { MAIN_BORDER_COLOR } from "../../constants/constants";
import styled from "styled-components/native";
import NavigateButton from "../../components/NavigateButton";
import AcolyteDetailsModal from "../../components/AcolyteDetailsModal";
import { Player } from "../../interfaces/Player";
import { Disease } from "../../interfaces/potions/Disease";
import { populateDiseases } from "../../utils/player";
import { lethalDiseases } from "../../constants/diseases";
import { useSocket } from "../../context/SocketContext";

// Default Acolyte image in case 'avatar' field of the Player is not a valid image.
const defaultAcolyteImage = require('../../assets/img/Acolyte.png');
const evilSkullIcon = require('../../assets/icons/EvilSkullIcon.png');
const regularSkullIcon = require('../../assets/icons/RegularSkullIcon.png');
const tiredIcon = require('../../assets/icons/TiredIcon.png');

export default function CureScreen() {

  const { loading, setLoading, setLoadingMessage } = useLoading() as {loading: boolean, setLoading: Function, setLoadingMessage: Function};
  const [acolytes, setAcolytes] = useState<Player[]|undefined>(undefined);
  const [selectedPlayer, setSelectedPlayer] = useState<Player|undefined>(undefined);
  const [diseases, setDiseases] = useState<Disease[]|undefined>(undefined);
  const { socket } = useSocket();

  // The 'acolytes' array is not updated when the selectedPlayer changes, so if one player is healed, the acolytes array wouldnt be updated naturally.
  // With this useEffect, when the selectedPlayer is changed, the acolytes array refreshes.
  useEffect(() => {

    if (!selectedPlayer || !acolytes) return;

    const updatedAcolytes = acolytes.map((acolyte) =>
      acolyte.email === selectedPlayer.email ? selectedPlayer : acolyte
    );

    setAcolytes(updatedAcolytes);

  }, [selectedPlayer])

  // When acoltyes list is refreshed update the selected player modal data.
  useEffect(() => {
    if (!acolytes) {return}
    const newSelectedPlayer = acolytes.find(acolyte => acolyte.email === selectedPlayer?.email);
    setSelectedPlayer(newSelectedPlayer);
  }, [acolytes]);

  // Fetch the needed data: Acolytes and diseases.
  useEffect(() => {
      (async () => {
        setLoading(true);
        setLoadingMessage('Getting the list of acolytes');
        await fetchAcolytesList(setAcolytes);
        setLoadingMessage('Getting the list of ingredients');
        setDiseases(lethalDiseases);
        setLoading(false);
      })();
  }, []);

  useEffect(() => {
    if (socket) {
      socket.on('refreshAcolytesList', async (data: object) => {
        await fetchAcolytesList(setAcolytes);
      })
    }
    return () => {
      if (socket) {
        socket.off("refreshAcolytesList");
      }
    }
  }, [socket]);

  

  if (loading) {
    return <CustomSpinner />
  }
  
  return (
    <KaotikaBackground source={require('../../assets/img/backgrounds/TowerBackground.png')}>

      {(selectedPlayer !== undefined && diseases !== undefined) && (
        <AcolyteDetailsModal
          setSelectedPlayer={setSelectedPlayer}
          selectedPlayer={selectedPlayer}
        />
      )}

      <NavigateButton label='Return to Old School' screenName='Old School' />

      <KaotikaText style={styles.title} fontSize={30}>Select an acolyte to cure a disease</KaotikaText>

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
              numColumns={2}
              persistentScrollbar={true}
            />
          :
          <KaotikaText fontSize={40} style={{padding: scale(10)}}>No acolytes could be found.</KaotikaText>
        }
      </Container>
      
      <InfoContainer>

        <InfoColumn>
          <IndicativeIcon width={50} source={tiredIcon} shown={true} />
          <KaotikaText fontSize={28}>Tired</KaotikaText>
        </InfoColumn>

        <InfoColumn>
          <IndicativeIcon width={50} source={regularSkullIcon} shown={true} />
          <KaotikaText fontSize={28}>Disease</KaotikaText>
        </InfoColumn>

        <InfoColumn>
          <IndicativeIcon width={50} source={evilSkullIcon} shown={true} />
          <KaotikaText fontSize={28}>Ethazium</KaotikaText>
        </InfoColumn>

      </InfoContainer>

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

  const epicDiseasesNames = lethalDiseases
                              .filter(disease => disease.name !== 'Ethazium')
                              .map(disease => disease.name)

  const isTired = typeof acolyte?.attributes?.resistence === 'number' && acolyte?.attributes?.resistence<=30;
  const suffersEpicDisease = acolyte?.diseases?.some(acolyteDisease => epicDiseasesNames.includes(acolyteDisease.name)) ?? false;
  const suffersEthazium = acolyte?.diseases?.some(acolyteDisease => acolyteDisease.name === 'Ethazium') ?? false;

  return (

    <View style={{width: '50%'}}>
      <ItemContainer
        onPress={() => setSelectedPlayer(acolyte)}
      >

        <NameContainer>
          <Avatar 
            source={imageError ? defaultAcolyteImage : { uri: acolyte.avatar }}
            onError={() => setImageError(true)}
          />
          <KaotikaText numberOfLines={1} fontSize={25}>{acolyte.nickname}</KaotikaText>
        </NameContainer>

        <IconsContainer>
          <IndicativeIcon width={40} source={tiredIcon} shown={isTired} />
          <IndicativeIcon width={40} source={regularSkullIcon} shown={suffersEpicDisease} />
          <IndicativeIcon width={40} source={evilSkullIcon} shown={suffersEthazium} />
        </IconsContainer>

      </ItemContainer>
    </View>

  );
};

// ------------------------- //
// -----   FUNCTIONS   ----- //
// ------------------------- //

const fetchAcolytesList = async (setAcolytes: Function) => {
  try {
    console.log("EJECUTANDO fetchAcolytesList()");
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
      attributes: acolyte.attributes,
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
  height: 65%;
  background: rgba(35, 36, 40, .9);
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 3px;
  margin-top: ${verticalScale(10)}px;
`

const ItemContainer = styled.TouchableOpacity`
  flex-direction: row;
  flex-wrap: wrap;
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 5px; 
  margin: ${scale(10)}px;
`
  
const NameContainer = styled.View`
  width: 100%;
  align-items:center;
  justify-content:center;
  gap: ${scale(5)}px;
  padding: ${verticalScale(10)}px;
`

const Avatar = styled.Image`
  width: ${verticalScale(50)}px; 
  height: ${verticalScale(50)}px; 
  border-radius:999px; 
`

const IconsContainer = styled.View`
  flex-direction: row;
  width: 100%;
  justify-content: space-evenly;
  padding: ${verticalScale(5)}px;
  background: rgba(205, 168, 130,.1);
  border: 1px solid rgba(205, 168, 130,.5);
`

const IndicativeIcon = styled.Image<{width: number, shown?: boolean}>`
  width: ${props => verticalScale(props.width)}px;
  height: ${props => verticalScale(props.width)}px;
  opacity: ${props => props.shown ? '1' : '0.3'};
`

const InfoContainer = styled.View`
  margin-top: ${verticalScale(10)}px;
  padding: ${verticalScale(8)}px;
  height: 15%;
  width: 85%;
  flex-direction: row;
  background: rgba(35, 36, 40, .9);
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 3px;
`

const InfoColumn = styled.View`
  width: 33%;
  flex-direction: column;
  justify-content: center;
  align-items:center;
`

const styles = StyleSheet.create({
  title: {
    marginTop: verticalScale(40),
  },
  flatList: {
    flex:1,
  },
  flatListContainer: {
    justifyContent: 'center',
  }

});