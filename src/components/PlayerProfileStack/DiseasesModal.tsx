import FadeInView from '../../animations/FadeInView.tsx';
import styled from 'styled-components/native';
import { StyleSheet, View } from 'react-native';
import KaotikaText from '../KaotikaText.tsx';
import { MAIN_BORDER_COLOR, BLUE_BACKGROUND } from '../../constants/constants.tsx';
import { usePlayerData } from '../../context/PlayerDataContext.tsx';

interface DiseasesModalProps {
  setModalShown: Function
}

const DiseasesModal: React.FC<DiseasesModalProps> = ({setModalShown}) => {

  const { playerData } = usePlayerData();
  const diseases = playerData?.diseases;

  return (
    
    <ModalBackground>
			<FadeInView style={{flex:1, justifyContent: 'center', width: '80%' }}>

				<ModalContainer>
					
					<KaotikaText fontSize={45} style={{paddingTop: 10}}>Diseases</KaotikaText>

          {renderDiseases(diseases)}

					<ButtonContainer>
						<Button text={"Close"} onPress={() => setModalShown(false)} />
					</ButtonContainer>

				</ModalContainer>
			</FadeInView>
	</ModalBackground> 
  )
}

const Button = ({text, onPress}) => {
	return (
		<CustomButton onPress={onPress}>
			<ButtonText>{text}</ButtonText>
		</CustomButton>
	);
}

const renderDiseases = (diseases: Object | undefined) => {

  // <View style={styles.container}>
  //   <KaotikaText style={styles.label}>Potion Type</KaotikaText>
  // </View>

  if (!diseases) {
    return <KaotikaText style={{padding: 20}} fontSize={30}>You do not suffer any disease currently.</KaotikaText>
  }

  

  return <KaotikaText>e</KaotikaText>

}

// --------------------------------- //
// -----   STYLED COMPONENTS   ----- //
// --------------------------------- //


const ModalBackground = styled.View`
	background: rgba(0,0,0,0.7);
	position:absolute;
	top: 0px;
	left: 0px;
	width: 100%;
	height: 100%;
	z-index: 1;
	justify-content:center;
	align-items:center;
`

const ModalContainer = styled.View`
	height: 90%;
	width: 100%;
	background: ${BLUE_BACKGROUND};
	border: 1px solid ${MAIN_BORDER_COLOR};
	border-radius: 5px;
	justify-content:space-evenly;
`

const ButtonContainer = styled.View`
	width:100%;
	height:15%;
	display: flex;
	align-items: center;
	justify-content: center;
	flex-direction: row;
	gap: 10px;
	padding: 10px;
  background: blue;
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
	container: {
		padding: 20,
	},
	label: {
		marginBottom: 10,
		textAlign: 'left',
		zIndex: -2,
	},
});

export default DiseasesModal;