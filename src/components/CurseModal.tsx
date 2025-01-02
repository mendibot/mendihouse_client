import FadeInView from '../animations/FadeInView.tsx';
import styled from 'styled-components/native';
import { FlatList, ToastAndroid, TouchableOpacity } from 'react-native';
import KaotikaText from './KaotikaText.tsx';
import { MAIN_BORDER_COLOR, BLUE_BACKGROUND } from '../constants/constants.tsx';
import { Player } from '../interfaces/Player.ts';
import { Disease } from '../interfaces/potions/Disease.ts';
import { scale } from '../utils/scaling.tsx';
import { useState } from 'react';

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

  const [selectedCurse, setSelectedCurse] = useState<string|undefined>(undefined);
  const selectedCurseName = diseases.find(disease => disease._id === selectedCurse)?.name || '';

  return (
    
    <ModalBackground>
      
			<FadeInView style={{flex:1, justifyContent: 'center', width: '80%'}}>
				
        <ModalContainer>

          <KaotikaText fontSize={40} style={{paddingTop: 10}}>{`Curse ${playerData.nickname}`}</KaotikaText>

          {selectedCurse ?
            (<KaotikaText fontSize={20}>Selected Disease: <KaotikaText fontSize={23} color='goldenrod'>{selectedCurseName}</KaotikaText></KaotikaText>)
            :
            (<KaotikaText color='lightgray' fontSize={23}>Select a disease from the list</KaotikaText>)
          }

          <DiseaseSelector>
            
            <FlatList 
              data={diseases}
              renderItem={({ item }) => <DiseaseItem disease={item} selectedCurse={selectedCurse} setSelectedCurse={setSelectedCurse} playerDiseases={parseDiseases(playerData?.diseases)} nickname={playerData.nickname} />}
              keyExtractor={item => item._id} 
              persistentScrollbar={true}
              numColumns={1}
            />

          </DiseaseSelector>

          <ButtonContainer>
            <Button text={"Sicken"} disabled={selectedCurse === undefined} onPress={() => setSelecedPlayer(undefined)} />
            <Button text={"Close"} disabled={false} onPress={() => setSelecedPlayer(undefined)} />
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
    
  console.log(playerDiseases);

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
  height: 55%;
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

export default CurseModal;