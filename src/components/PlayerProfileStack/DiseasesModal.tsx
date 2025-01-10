import FadeInView from '../../animations/FadeInView.tsx';
import styled from 'styled-components/native';
import { StyleSheet, View } from 'react-native';
import KaotikaText from '../KaotikaText.tsx';
import { MAIN_BORDER_COLOR, BLUE_BACKGROUND } from '../../constants/constants.tsx';
import { usePlayerData } from '../../context/PlayerDataContext.tsx';
import { Disease } from '../../interfaces/potions/Disease.ts';
import { Modifiers } from '../../interfaces/potions/Modifier.ts';
import { capitalizeFirstLetter } from '../../utils/utils.tsx';
import { Player } from '../../interfaces/Player.ts';
import { scale } from '../../utils/scaling.tsx';

interface DiseasesModalProps {
  setModalShown: Function
}

const DiseasesModal: React.FC<DiseasesModalProps> = ({setModalShown}) => {

  const { playerData } = usePlayerData() as {playerData: Player };
  const diseases = playerData?.diseases;

  return (
    
    <ModalBackground>
			<FadeInView style={{flex:1, justifyContent: 'center', width: '80%', height: '30%'}}>
				
				<View style={{height: '80%'}}>

					<ModalContainer
						persistentScrollbar={true}
						contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-evenly' }}
					>

						<KaotikaText fontSize={45} style={{paddingTop: 10}}>Diseases</KaotikaText>

						{renderDiseases(diseases)}

						<ButtonContainer>
							<Button text={"Close"} onPress={() => setModalShown(false)} />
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

const renderDiseases = (diseases: Disease[] | undefined) => {

  if (!diseases || diseases.length === 0) {
    return <KaotikaText color='darkgray' style={{padding: 20}} fontSize={30}>You do not suffer any disease currently.</KaotikaText>
  }

  // Display the diseases
	return (diseases.map((disease: Disease) => {

    return (
			<View key={`${disease.name}-container`} style={styles.container}>

				{/* Disease Name */}
			  <KaotikaText key={disease.name} style={styles.label}>{disease.name}</KaotikaText>
			
				{/* Modifiers */}
				<DiseaseTextContainer>
					{renderModifiers(disease.modifiers)}
				</DiseaseTextContainer>
			</View>
		)
	}))

}

const renderModifiers = (modifiers: Modifiers) => {

	if (!modifiers) {return}

	const attributes = Object.keys(modifiers) as (keyof Modifiers)[];

	return (
		attributes.map((attribute => {
			
			const value = modifiers[attribute];
			const attributeName = attribute?.split('_')
														.map((word) => capitalizeFirstLetter(word))
														.join(' ');

			// If the value of the modifier is 0 or if its not either string or number do not print anything.
			if (value === 0 || !["string", "number"].includes(typeof value)) return

			return (
				<KaotikaText fontSize={22} style={styles.attributeText} key={`${attribute}-text`} color='darkgray'>
					{attributeName}: <KaotikaText fontSize={20} color='orange'>{value}</KaotikaText>
				</KaotikaText>)

		}))
	)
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

const ModalContainer = styled.ScrollView`
	background: ${BLUE_BACKGROUND};
	border: 1px solid ${MAIN_BORDER_COLOR};
	border-radius: 5px;
`
const ButtonContainer = styled.View`
	justify-content: center;
	flex-direction: row;
	margin-top: ${scale(20)}px;
	margin-bottom: ${scale(20)}px;
	position: relative;
`

const CustomButton = styled.TouchableOpacity`
	background: ${MAIN_BORDER_COLOR};
	justify-content:center;
	padding: 2%;
	border-radius: 5px;
`
const ButtonText = styled.Text`
	font-family: kaotika-font-bold;
	font-size: ${scale(25)}px;
`

const DiseaseTextContainer = styled.View`
	flex-direction: row;
  flex-wrap: wrap;
	justify-content: center;
`

const styles = StyleSheet.create({
	container: {
		marginTop: 30,
	},
	label: {
		marginBottom: 10,
		textAlign: 'center',
		textDecorationLine: 'underline'
	},
	attributeText: {
		width: '49%',
	}
});

export default DiseasesModal;