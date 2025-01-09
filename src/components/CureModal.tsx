import FadeInView from '../animations/FadeInView.tsx';
import styled from 'styled-components/native';
import { FlatList, ToastAndroid, TouchableOpacity, ActivityIndicator } from 'react-native';
import KaotikaText from './KaotikaText.tsx';
import { MAIN_BORDER_COLOR, BLUE_BACKGROUND } from '../constants/constants.tsx';
import { Player } from '../interfaces/Player.ts';
import { Disease } from '../interfaces/potions/Disease.ts';
import { scale, verticalScale } from '../utils/scaling.tsx';
import { useEffect, useState } from 'react';
import { SERVER_URL } from '@env';
import { populateDiseases } from '../utils/player.tsx';   

interface CureModalProps {
  setModalShown: Function,
  playerData: Player,
  setPlayerData: Function,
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
}

const CureModal: React.FC<CureModalProps> = ({setModalShown, playerData, setPlayerData, diseases}) => {
 
  const [selectedDiseaseId, setSelectedDiseaseId] = useState<string|undefined>(undefined);
  const [loadingApi, setLoadingApi] = useState<boolean>(false);
  const [displayedDiseases, setDisplayedDiseases] = useState<Disease[]>(parseDiseases(playerData?.diseases));
  const selectedDiseaseName = diseases.find(disease => disease._id === selectedDiseaseId)?.name || '';

  useEffect(() => {
    setDisplayedDiseases(parseDiseases(playerData.diseases));
  }, [playerData.diseases]);

  const handleCure = async () => {

    try {

      setSelectedDiseaseId(undefined);
      setLoadingApi(true);

      console.log(`Healing ${playerData.email}`)
      
      const selectedDisease = diseases.find(disease => disease._id === selectedDiseaseId);
       
      if (selectedDisease === undefined) {throw new Error("There has been an error. Try with another or restart the app.")}
       
      const reponse = await fetch(`${SERVER_URL}/api/players/healPlayer`, {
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

        setPlayerData(playerData);
 
        // If the player has no diseases close the modal.
        if (parseDiseases(newPlayerData.diseases).length === 0) {
          setModalShown(false);
          ToastAndroid.show(`${playerData.nickname} doesn't have any disease anymore.`, ToastAndroid.LONG);
        } else {
          ToastAndroid.show(`${playerData.nickname} has been healed from ${selectedDisease.name}`, ToastAndroid.LONG);
        }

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

			<FadeInView style={{justifyContent: 'center', width: '80%'}}>
				
        <ModalContainer>

          <KaotikaText fontSize={40} style={{paddingTop: verticalScale(10)}}>{`Cure ${playerData.nickname}`}</KaotikaText>

          {selectedDiseaseId ?
            (<KaotikaText fontSize={20}>Selected Disease: <KaotikaText fontSize={23} color='goldenrod'>{selectedDiseaseName}</KaotikaText></KaotikaText>)
            :
            (<KaotikaText color='lightgray' fontSize={23}>Select a disease from the list</KaotikaText>)
          }

          {displayedDiseases.length === 0 ?
            (
              <KaotikaText fontSize={25} style={{padding: 10}}>{`${playerData.nickname} does not have any disease.`}</KaotikaText>
            )
            :
            (
              <DiseaseSelector>
                <FlatList 
                    data={displayedDiseases}
                    renderItem={({ item }) => <DiseaseItem disease={item} selectedDiseaseId={selectedDiseaseId} setSelectedDiseaseId={setSelectedDiseaseId} />}
                    keyExtractor={item => item._id} 
                    persistentScrollbar={true}
                    numColumns={1}
                    style={{
                      paddingVertical: verticalScale(10),
                      paddingHorizontal: scale(20)
                    }}
                  />
              </DiseaseSelector>
            )
          }
            
          <ButtonContainer>  
             
            {loadingApi ? 
             (<ActivityIndicator size="large" color="goldenrod" />)
              :
              (<> 
                <Button text={"Close"} disabled={false} onPress={() => setModalShown(false)} />
                <Button text={"Cure"} disabled={selectedDiseaseId === undefined} onPress={() => handleCure()} />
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

const DiseaseItem: React.FC<DiseaseItem> = ({disease, selectedDiseaseId, setSelectedDiseaseId}) => {
    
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

// Remove the diseases that should not be listed.
const parseDiseases = (diseases: Disease[]) => {
  return diseases.filter(disease => disease.name !== 'Ethazium');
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

export default CureModal;