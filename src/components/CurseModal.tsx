import FadeInView from '../animations/FadeInView.tsx';
import styled from 'styled-components/native';
import { FlatList, ToastAndroid, TouchableOpacity, ActivityIndicator } from 'react-native';
import KaotikaText from './KaotikaText.tsx';
import { MAIN_BORDER_COLOR, BLUE_BACKGROUND } from '../constants/constants.tsx';
import { Player } from '../interfaces/Player.ts';
import { Disease } from '../interfaces/potions/Disease.ts';
import { scale, verticalScale } from '../utils/scaling.tsx';
import { useState } from 'react';
import { SERVER_URL } from '@env';
import { populateDiseases } from '../utils/player.tsx';   

interface CurseModalProps {
  setSelecedPlayer: Function,
  playerData: Player,
  diseases: Disease[]
}

interface ButtonProps {
  text: string, 
  onPress: Function, 
  disabled: boolean
}

interface DiseaseItem {
  disease: Disease,
  selectedCurse: string|undefined,
  setSelectedCurse: Function,
  playerDiseases: string[],
  nickname: string,
}

const CurseModal: React.FC<CurseModalProps> = ({setSelecedPlayer, playerData, diseases}) => {
 
  const [selectedCurse, setSelectedCurse] = useState<string|undefined>(undefined); // Save the selected course id.
  const [loadingApi, setLoadingApi] = useState<boolean>(false);
  const selectedCurseName = diseases.find(disease => disease._id === selectedCurse)?.name || '';
  const [playerDiseases, setPlayerDiseases] = useState<string[]>(parseDiseases(playerData?.diseases));

  const handleSickenPress = async () => {

    try {

      setSelectedCurse(undefined);
      setLoadingApi(true);

      console.log(`Sickening ${playerData.email}`)
      
      const selectedDisease = diseases.find(disease => disease._id === selectedCurse);
       
      if (selectedDisease === undefined) {throw new Error("There has been an error. Try with another or restart the app.")}
       
      const reponse = await fetch(`${SERVER_URL}/api/players/sickenPlayer`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({email: playerData.email, disease: selectedDisease}),
      });

      // Parse response
      const reponseJson = await reponse.json();

      if (reponseJson.status === "OK") { 

        let {playerData: newPlayerData} = reponseJson as {playerData: Player};
        newPlayerData = await populateDiseases(newPlayerData);
 
        playerData = {
          ...playerData,
          attributes: newPlayerData.attributes,
          diseases: newPlayerData.diseases
        }

        setSelecedPlayer(playerData);
        setPlayerDiseases(parseDiseases(playerData?.diseases));
 
        ToastAndroid.show(`${playerData.nickname} has been sicken with ${selectedDisease.name} successfully`, ToastAndroid.LONG);

      }

      if (reponseJson.status === "FAILED") {
        ToastAndroid.show(reponseJson.message, ToastAndroid.LONG);
      }

    } catch (error) {   
      if (error instanceof Error) {      
        ToastAndroid.show(error.message, ToastAndroid.LONG);
      }
    } finally {
      setLoadingApi(false);
    }

  }

  return (
    
    <ModalBackground>

			<FadeInView style={{justifyContent: 'center', width: '80%'}}>
				
        <ModalContainer>

          <KaotikaText fontSize={40}>{`Curse ${playerData.nickname}`}</KaotikaText>

          {selectedCurse ?
            (<KaotikaText fontSize={20}>Selected Disease: <KaotikaText fontSize={23} color='goldenrod'>{selectedCurseName}</KaotikaText></KaotikaText>)
            :
            (<KaotikaText color='lightgray' fontSize={23}>Select a disease from the list</KaotikaText>)
          }

          <DiseaseSelector>
            
            <FlatList 
              data={diseases.filter(disease => disease.name !== 'Ethazium')}
              renderItem={({ item }) => <DiseaseItem disease={item} selectedCurse={selectedCurse} setSelectedCurse={setSelectedCurse} playerDiseases={playerDiseases} nickname={playerData.nickname} />}
              keyExtractor={item => item._id} 
              persistentScrollbar={true}
              numColumns={1}  
              style={{
                paddingVertical: verticalScale(10),
                paddingHorizontal: scale(20)
              }}
            />

          </DiseaseSelector>

          <ButtonContainer>  
             
            {loadingApi ? 
             (<ActivityIndicator size="large" color="goldenrod" />)
              :
              (<> 
                <Button text={"Close"} disabled={false} onPress={() => setSelecedPlayer(undefined)} />
                <Button text={"Sicken"} disabled={selectedCurse === undefined} onPress={() => handleSickenPress()} />
              </>)
            }
            
          </ButtonContainer>

        </ModalContainer>

			</FadeInView>

	</ModalBackground> 
  )
}

const Button: React.FC<ButtonProps> = ({text, onPress, disabled}) => {
	return (
		<CustomButton disabled={disabled} onPress={() => onPress()}>
			<ButtonText>{text}</ButtonText>
		</CustomButton>
	);
}

const DiseaseItem: React.FC<DiseaseItem> = ({disease, selectedCurse, setSelectedCurse, playerDiseases, nickname}) => {
    
  const color = 
    playerDiseases.includes(disease.name) 
    ? 'darkgray' 
    : selectedCurse === disease._id ?
    'goldenrod' 
    : 'antiquewhite';

  const handlePressCurse = () => {
    
    if (playerDiseases.includes(disease.name)) {
      ToastAndroid.show(`${nickname} already suffers ${disease.name}`, ToastAndroid.SHORT); 
      return; 
    }

    if (selectedCurse === disease._id) {
      setSelectedCurse(undefined)
    } else {
      setSelectedCurse(disease._id)
    }
  }

  return (
    <TouchableOpacity
      onPress={() => handlePressCurse()}
      key={disease._id}
    >
      <KaotikaText
        color={color}
      >
        {disease.name}
      </KaotikaText>
    </TouchableOpacity>
  )
  
}

// ------------------------- //
// -----   FUNCTIONS   ----- //
// ------------------------- //

// Receive diseases array and return disease names.
const parseDiseases = (diseases: Disease[] | undefined) => {
  if (diseases === undefined) {return []}
  return diseases.map(disease => disease.name);
}

// --------------------------------- //
// -----   STYLED COMPONENTS   ----- //
// --------------------------------- //

const DiseaseSelector = styled.View`
  height: 45%;
  background: rgba(0, 0, 0, .5);
  border: 1px solid ${MAIN_BORDER_COLOR};
`

const ModalBackground = styled.View`
	background: rgba(0,0,0,0.7);
	position:absolute;
	top: 0px;
	left: 0px;
	width: 100%;
	height: 100%;
	z-index: 2;
	justify-content:center;
	align-items:center;
`

const ModalContainer = styled.View`
	background: ${BLUE_BACKGROUND};
	border: 1px solid ${MAIN_BORDER_COLOR};
	border-radius: 5px;
  justify-content:center;
  align-items:center;
  gap: ${verticalScale(20)}px;
`
const ButtonContainer = styled.View`
	justify-content: center;
	flex-direction: row;
  gap: ${scale(20)}px;
`

const CustomButton = styled.TouchableOpacity<{disabled: boolean}>`
	background: ${MAIN_BORDER_COLOR};
	opacity: ${props => props.disabled ? 0.5 : 1};
	justify-content:center;
	padding: 2%;
	border-radius: 5px;
`
const ButtonText = styled.Text`
	font-family: kaotika-font-bold;
	font-size: 25px;
`

export default CurseModal;