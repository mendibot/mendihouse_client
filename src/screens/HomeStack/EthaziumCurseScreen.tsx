
import { ReactNode, useEffect, useState } from "react";
import { FlatList, ScrollView, StyleSheet, ToastAndroid } from "react-native";
import { getAcolyteList } from "../../api/api";
import { useLoading } from "../../context/LoadingContext";
import CustomSpinner from "../../components/CustomSpinner";
import KaotikaBackground from "../../components/KaotikaBackground";
import KaotikaText from "../../components/KaotikaText";
import { scale, verticalScale } from "../../utils/scaling";
import { MAIN_BORDER_COLOR, BLUE_BACKGROUND } from "../../constants/constants";
import styled from "styled-components/native";
import NavigateButton from "../../components/NavigateButton";
import { Player } from "../../interfaces/Player";
import { Disease } from "../../interfaces/potions/Disease";
import { populateDiseases } from "../../utils/player";
import { lethalDiseases } from "../../constants/diseases";
import ConfirmationModal from "../../components/ConfirmationModal";
import { SERVER_URL } from "@env";

// Default Acolyte image in case 'avatar' field of the Player is not a valid image.
const defaultAcolyteImage = require('../../assets/img/Acolyte.png');

interface AcolyteItemProps {
  acolyte: ParsedPlayer,
  onPress: Function,
  isSelected: boolean
}

interface ParsedPlayer {
  email: string;
  avatar: string;
  nickname: string;
  diseases: Disease[];
}

export default function EthaziumCurseScreen() {

  const { loading, setLoading, setLoadingMessage } = useLoading();
  const [acolytes, setAcolytes] = useState<ParsedPlayer[]>([]);
  const [selectedPlayers, setSelectedPlayers] = useState<string[]>([]); // Saves the emails of the selected players.
  const [modalShown, setModalShown] = useState<boolean>(false);
  const [modalLoading, setModalLoading] = useState<boolean>(false);
  
  const ethaziumCurse = lethalDiseases.find((disease: Disease) => disease.name === 'Ethazium');
  const sickenAcolytes = acolytes?.filter(acolyte => suffersEthazium(acolyte));
  const healthyAcolytes = acolytes?.filter(acolyte => !suffersEthazium(acolyte));
  
  
  const [modalContent, setModalContent] = useState<ReactNode>();

  useEffect(() => {
      (async () => {
        setLoading(true);
        setLoadingMessage('Getting the list of acolytes');
        await fetchAcolytesList(setAcolytes);
        setLoading(false);
      })();
  }, []);

  const selectPlayer = (acolyte: ParsedPlayer) => {

    const newSelectedPlayers = 
      selectedPlayers?.includes(acolyte.email)
      ? selectedPlayers.filter(email => email !== acolyte.email)
      : [...selectedPlayers, acolyte.email]; 

    setSelectedPlayers(newSelectedPlayers);

  }

  if (loading) {
    return <CustomSpinner loading={loading} />
  }

  const openModal = () => {
    setModalContent(
      <>
        <KaotikaText fontSize={28} style={{paddingTop: verticalScale(10)}}>Are you sure you want to curse with <KaotikaText fontSize={30} color="slateblue">Ethazium</KaotikaText> to the following acolytes?</KaotikaText>
        <FlatList 
          data={getNicksByEmail(selectedPlayers, acolytes)}
          renderItem={({item}) => <KaotikaText color='darkgray' fontSize={25}>{item}</KaotikaText>}
          />
      </>
    );
    setModalShown(true);
  }

  const handleHealing = async () => {

    try {

      if (ethaziumCurse === undefined) {throw new Error("There has been an error. Try with another or restart the app.")}
      
      setModalLoading(true);

      setModalContent(
        <>
          <KaotikaText fontSize={28} style={{paddingTop: verticalScale(10)}}>Cursing the following acolytes...</KaotikaText>
          <FlatList 
            data={getNicksByEmail(selectedPlayers, acolytes)}
            renderItem={({item}) => <KaotikaText color='darkgray' fontSize={25}>{item}</KaotikaText>}
            />
        </>
      );

      // Create a variable to update the acolytes list when the sicken process ends. 
      let newAcoltyes =  [...acolytes];

      // Make a request to the API for each selected player.
      for (const playerEmail of selectedPlayers) {

        console.log(`Sickening ${playerEmail}`)
        
        const reponse = await fetch(`${SERVER_URL}/api/players/sickenPlayer`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({email: playerEmail, disease: ethaziumCurse}),
        });

        // Parse response
        const reponseJson = await reponse.json();

        if (reponseJson.status === "OK") { 

          let {playerData: newPlayerData} = reponseJson as {playerData: Player};
          newPlayerData = await populateDiseases(newPlayerData);
  
          newAcoltyes = newAcoltyes.map(acolyte => {
            return acolyte.email === newPlayerData.email ? mapAcolyteAttributes(newPlayerData) : acolyte;
          });

          ToastAndroid.show(`${newPlayerData.nickname} has been sicken with ${ethaziumCurse.name} curse successfully`, ToastAndroid.SHORT);

        }

        if (reponseJson.status === "FAILED") {
          ToastAndroid.show(reponseJson.message, ToastAndroid.LONG);
          return;
        }
        
        console.log(`Finished sickening ${playerEmail}`)
      }

      setAcolytes(newAcoltyes);

    } catch (error) {   
      if (error instanceof Error) {      
        ToastAndroid.show(error.message, ToastAndroid.LONG);
      }
    } finally {
      setSelectedPlayers([]);
      setModalLoading(false);
      setModalShown(false);
    }

  }
  
  return (
    <KaotikaBackground source={require('../../assets/img/backgrounds/TowerBackground.png')}>
      
      {modalShown && (

        <ConfirmationModal 
          setModalShown={setModalShown}
          confirmFunction={() => handleHealing()}
          rejectFunction={() => setModalShown(false)}
          loading={modalLoading}
        >
          {modalContent}
          
        </ConfirmationModal>
      )}

      <NavigateButton label='Return to Old School' screenName='Old School' />

      <KaotikaText style={styles.title} fontSize={28}>Select acolytes to apply <KaotikaText color="slateblue">Ethazium</KaotikaText> curse</KaotikaText>

      <Container height="55%">
        {healthyAcolytes.length === 0 ? 
          (<KaotikaText fontSize={28}>All the acolytes suffer Ethazium curse.</KaotikaText>)
          :
          (
            <>
              <ScrollView>
                {renderHealthyAcolytes(healthyAcolytes, selectPlayer, selectedPlayers)}
              </ScrollView>
              <Button 
                text={`Apply ${selectedPlayers.length ? `(${selectedPlayers.length})` : ''}`}
                onPress={() => (selectedPlayers.length > 0 && openModal())}
                enabled={selectedPlayers.length > 0}
              />  
            </>
          )
        }
      </Container>

      <Container height="25%">
        {sickenAcolytes.length===0 ?
          (<KaotikaText fontSize={28}>No acolyte suffers from the Ethazium curse.</KaotikaText>)
          :
          (
            <>
              <KaotikaText style={{textAlign: 'left'}}>Suffers Ethazium</KaotikaText>
              <ScrollView 
                style={{width: '100%'}}
                persistentScrollbar={true}
              >
                <AvatarsContainer>
                  {renderSickenAcolytes(sickenAcolytes)}
                </AvatarsContainer>
              </ScrollView>
            </>
          )
        }
      </Container>

      
    </KaotikaBackground>
  );

}

const AcolyteItem: React.FC<AcolyteItemProps> = ({ acolyte, onPress, isSelected }) => {

  const [imageError, setImageError] = useState(false);
  return (

      <ItemContainer
        onPress={() => onPress(acolyte)}
        isSelected={isSelected}
      >
          <Avatar 
            source={imageError ? defaultAcolyteImage : { uri: acolyte.avatar }}
            onError={() => setImageError(true)}
          />
          <KaotikaText fontSize={25}>{acolyte.nickname}</KaotikaText>

      </ItemContainer>
  );
};

const Button: React.FC<{text: string, onPress: Function, enabled: boolean}> = ({text, onPress, enabled}) => {

  const handleDisabledPress = () => {
    if (!enabled) {
      ToastAndroid.show("Select an acolyte to apply the Ethazium curse.", ToastAndroid.SHORT);
    }
  }

  return (
		<CustomButton onPress={() => {onPress(); handleDisabledPress()}} enabled={enabled}>
			<ButtonText>{text}</ButtonText>
		</CustomButton>
	);
}

// ------------------------- //
// -----   FUNCTIONS   ----- //
// ------------------------- //

const renderHealthyAcolytes = (acolytes: ParsedPlayer[] | undefined, onPress: Function, selectedPlayers: string[]) => {

  if (!acolytes || acolytes.length === 0) return;

  return acolytes.map(acolyte => {
    const isSelected = selectedPlayers.includes(acolyte.email) || false;
    return <AcolyteItem key={acolyte.email} acolyte={acolyte} onPress={() => onPress(acolyte)} isSelected={isSelected} />;
  })

}

const renderSickenAcolytes = (acolytes: ParsedPlayer[] | undefined) => {

  if (!acolytes || acolytes.length === 0) return;
  
  return acolytes.map(acolyte => {
    return (
      <Avatar 
        key={acolyte.email}
        source={{ uri: acolyte.avatar }}
      />
    )
  })
}


const getNicksByEmail = (acolytesEmails: string[], acolytes: ParsedPlayer[]) => {
  return acolytesEmails.map(email => acolytes.find(acolyte => acolyte.email === email)?.nickname);
}

const suffersEthazium = (acolyte: ParsedPlayer) => {
  return acolyte.diseases.some((disease: Disease) => disease.name === 'Ethazium');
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

const mapAcolyteAttributes = (acolyte: Player) => {
  return {
    email: acolyte.email,
    avatar: acolyte.avatar,
    nickname: acolyte.nickname,
    diseases: acolyte.diseases
  };
};

const parseLoyalAcolytes = (acolytesList: Player[]): ParsedPlayer[] => {
  const loyalAcolytes = acolytesList.filter(acolyte => !acolyte.isBetrayer);
  return loyalAcolytes.map(acolyte => mapAcolyteAttributes(acolyte));
};

// ---------------------- //
// -----   STYLES   ----- //
// ---------------------- //

const Container = styled.View<{height?: string}>`
  width: 85%;
  background: rgba(35, 36, 40, .9);
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 5px;
  margin-top: ${verticalScale(10)}px;
  padding: ${verticalScale(10)}px;
  justify-content: center;
  align-items:center;
`
const ItemContainer = styled.TouchableOpacity<{isSelected: boolean}>`
  background: ${props => props.isSelected ? '#37288a' : BLUE_BACKGROUND};
  border: 1px solid ${props => props.isSelected ? 'slateblue' : MAIN_BORDER_COLOR};
  flex-direction: row;
  align-items:center;
  justify-content:center;
  padding: ${verticalScale(7)}px;
  border-radius: 5px; 
  width: 100%;
  gap: ${verticalScale(20)}px;
  margin-top: ${verticalScale(3)}px;
  margin-bottom: ${verticalScale(3)}px;
`
const Avatar = styled.Image`
  width: ${verticalScale(55)}px; 
  height: ${verticalScale(55)}px; 
  border-radius: 99px; 
`
const AvatarsContainer = styled.View`
  justify-content: center;
  align-items: center;
  flex-direction: row;
  flex-wrap: wrap;
  gap: ${scale(10)}px;
  width: 100%;
  padding: ${scale(10)}px;
`

const CustomButton = styled.TouchableOpacity<{enabled: boolean}>`
  opacity: ${props => props.enabled ? '1' : '.5'};
	background: ${MAIN_BORDER_COLOR}; 
	justify-content:center;
	padding: 2%;
	border-radius: 5px;
  width: 50%;
  margin-top: 10px;
`
const ButtonText = styled.Text`
	font-family: kaotika-font-bold;
	font-size: ${verticalScale(25)}px;
  text-align:center;
  color: ${BLUE_BACKGROUND};
`

const styles = StyleSheet.create({
  title: {
    marginTop: verticalScale(40),
  },
});