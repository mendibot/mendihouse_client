import FadeInView from '../animations/FadeInView.tsx';
import styled from 'styled-components/native';
import { FlatList, ToastAndroid, TouchableOpacity, ActivityIndicator } from 'react-native';
import KaotikaText from './KaotikaText.tsx';
import { MAIN_BORDER_COLOR, BLUE_BACKGROUND } from '../constants/constants.tsx';
import { Player } from '../interfaces/Player.ts';
import { Disease } from '../interfaces/potions/Disease.ts';
import { scale } from '../utils/scaling.tsx';
import { useState } from 'react';
import { SERVER_URL } from '@env';
import { populateDiseases } from '../utils/player.tsx';   

interface CureModalProps {
  setModalShown: Function,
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
  selectedDiseaseId: string|undefined,
  setSelectedDiseaseId: Function,
  playerDiseases: string[],
  nickname: string,
}

const CureModal: React.FC<CureModalProps> = ({setModalShown, playerData, diseases}) => {
 
  const [selectedDiseaseId, setSelectedDiseaseId] = useState<string|undefined>(undefined);
  const [loadingApi, setLoadingApi] = useState<boolean>(false);
  const [playerDiseases, setPlayerDiseases] = useState<string[]>(parseDiseases(playerData?.diseases));
  const selectedDiseaseName = diseases.find(disease => disease._id === selectedDiseaseId)?.name || '';

  const handleCure = async () => {

    try {

      setSelectedDiseaseId(undefined);
      setLoadingApi(true);

      console.log(`Healing ${playerData.email}`)
      
      const selectedDisease = diseases.find(disease => disease._id === selectedDiseaseId);
       
      if (selectedDisease === undefined) {throw new Error("There has been an error. Try with another or restart the app.")}
       
      const reponse = await fetch(`${SERVER_URL}/api/players/healPlayer`, {
        method: 'POST',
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

        setPlayerDiseases(parseDiseases(playerData?.diseases));
 
        ToastAndroid.show(`${playerData.nickname} has been healed from ${selectedDisease.name} successfully`, ToastAndroid.LONG);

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
    
    <ModalBackground style={{zIndex: 3}}>

			<FadeInView style={{flex:1, justifyContent: 'center', width: '80%'}}>
				
        <ModalContainer>

          <KaotikaText fontSize={40} style={{paddingTop: 10}}>{`Cure ${playerData.nickname}`}</KaotikaText>

          {selectedDiseaseId ?
            (<KaotikaText fontSize={20}>Selected Disease: <KaotikaText fontSize={23} color='goldenrod'>{selectedDiseaseName}</KaotikaText></KaotikaText>)
            :
            (<KaotikaText color='lightgray' fontSize={23}>Select a disease from the list</KaotikaText>)
          }

          <DiseaseSelector>
            
            <FlatList 
              data={playerData.diseases}
              renderItem={({ item }) => <DiseaseItem disease={item} selectedDiseaseId={selectedDiseaseId} setSelectedDiseaseId={setSelectedDiseaseId} playerDiseases={playerDiseases} nickname={playerData.nickname} />}
              keyExtractor={item => item._id} 
              persistentScrollbar={true}
              numColumns={1}
            />

          </DiseaseSelector>

          <ButtonContainer>  
             
            {loadingApi ? 
             (<ActivityIndicator size="large" color="goldenrod" />)
              :
              (<> 
                <Button text={"Cure"} disabled={selectedDiseaseId === undefined} onPress={() => handleCure()} />
                <Button text={"Close"} disabled={false} onPress={() => setModalShown(false)} />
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

const DiseaseItem: React.FC<DiseaseItem> = ({disease, selectedDiseaseId, setSelectedDiseaseId, playerDiseases, nickname}) => {
    
  const color = selectedDiseaseId === disease._id 
                ? 'goldenrod' 
                : 'antiquewhite';

  const handlePressCure = () => {
    
    if (selectedDiseaseId === disease._id) {
      setSelectedDiseaseId(undefined)
    } else {
      setSelectedDiseaseId(disease._id)
    }
  }

  return (
    <TouchableOpacity
      onPress={() => handlePressCure()}
      style={{marginBottom: 5, marginTop: 5}}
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
  width: 80%;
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
  padding: 10px;
  justify-content:center;
  align-items:center;
  gap: ${scale(20)}px;
`
const ButtonContainer = styled.View`
	justify-content: center;
	flex-direction: row;
	margin-top: 20px;
	margin-bottom: 20px;
  gap: 20px;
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

export default CureModal;