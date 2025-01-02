import FadeInView from '../animations/FadeInView.tsx';
import styled from 'styled-components/native';
import { StyleSheet, View } from 'react-native';
import KaotikaText from './KaotikaText.tsx';
import { MAIN_BORDER_COLOR, BLUE_BACKGROUND } from '../constants/constants.tsx';
import { Player } from '../interfaces/Player.ts';
import { Disease } from '../interfaces/potions/Disease.ts';

interface CurseModalProps {
  setSelecedPlayer: Function,
  playerData: Player,
  diseases: Disease[]
}

const CurseModal: React.FC<CurseModalProps> = ({setSelecedPlayer, playerData, diseases}) => {

  return (
    
    <ModalBackground
      onPress={() => {setSelecedPlayer(undefined)}}
    >

			<FadeInView style={{flex:1, justifyContent: 'center', width: '80%', height: '30%'}}>
				
				<View style={{height: '80%'}}>

					<ModalContainer
           
						persistentScrollbar={true}
						contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-evenly' }}
					>

						<KaotikaText fontSize={45} style={{paddingTop: 10}}>Diseases</KaotikaText>


						<ButtonContainer>
							<Button text={"Close"} onPress={() => setSelecedPlayer(undefined)} />
						</ButtonContainer>

					</ModalContainer>
						
				</View>

			</FadeInView>

	</ModalBackground> 
  )
}

const Button: React.FC<{text: string, onPress: Function}> = ({text, onPress}) => {
	return (
		<CustomButton onPress={() => onPress()}>
			<ButtonText>{text}</ButtonText>
		</CustomButton>
	);
}

// --------------------------------- //
// -----   STYLED COMPONENTS   ----- //
// --------------------------------- //


const ModalBackground = styled.TouchableOpacity`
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

const ModalContainer = styled.ScrollView`
	background: ${BLUE_BACKGROUND};
	border: 1px solid ${MAIN_BORDER_COLOR};
	border-radius: 5px;
`
const ButtonContainer = styled.View`
	justify-content: center;
	flex-direction: row;
	margin-top: 20px;
	margin-bottom: 20px;
`

const CustomButton = styled.TouchableOpacity`
	background: ${MAIN_BORDER_COLOR};
	justify-content:center;
	padding: 2%;
	border-radius: 5px;
`
const ButtonText = styled.Text`
	font-family: kaotika-font-bold;
	font-size: 25px;
`

const styles = StyleSheet.create({
	
});

export default CurseModal;