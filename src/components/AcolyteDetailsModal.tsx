import { useState } from 'react';
import { StyleSheet, ImageSourcePropType, ToastAndroid } from 'react-native';
import FadeInView from '../animations/FadeInView.tsx';
import styled from 'styled-components/native';
import KaotikaText from './KaotikaText.tsx';
import { MAIN_BORDER_COLOR, BLUE_BACKGROUND } from '../constants/constants.tsx';
import { Player } from '../interfaces/Player.ts';
import { Disease } from '../interfaces/potions/Disease.ts';
import { scale } from '../utils/scaling.tsx';
import CureModal from './CureModal.tsx';
import { Modifiers } from '../interfaces/potions/Modifier.ts';
import { capitalizeFirstLetter } from '../utils/utils.tsx';

interface AcolyteDetailsModalProps {
  setSelectedPlayer: Function,
  selectedPlayer: Player,
  diseases: Disease[]
}

interface ButtonProps {
  text: string, 
  onPress: Function, 
  enabled: boolean
}

interface HealButtonProps {
  text: string, 
  source: ImageSourcePropType,
  onPress: Function, 
  enabled: boolean
}

const AcolyteDetailsModal: React.FC<AcolyteDetailsModalProps> = ({selectedPlayer, setSelectedPlayer, diseases}) => {

  const [cureModalShown, setCureModalShown] = useState<boolean>(false);
  
  const suffersEthazium = selectedPlayer.diseases.some(disease => disease.name === 'Ethazium');
  const suffersDisease = selectedPlayer.diseases.length > 0;
  const suffersNormalDisease = selectedPlayer.diseases.filter(disease => disease.name !== 'Ethazium').length > 0;

  const healEthaziumPress = () => {

    console.log("Press Heal Ethazium")

    if (suffersEthazium) {
      console.log("Press Heal Ethazium")
    } else {
      console.log("Press Heal Ethazium")
      ToastAndroid.show("Acolyte does not suffer Ethazium.", ToastAndroid.LONG)
    }
  }

  const healDiseasePress = () => {

  }
  

  return (
    
    <>
      {cureModalShown && (
        <CureModal
          setModalShown={setCureModalShown}
          playerData={selectedPlayer}
          setPlayerData={setSelectedPlayer}
          diseases={diseases}
        />
      )}

      <ModalBackground>

        <FadeInView style={{flex:1, justifyContent: 'center', width: '80%'}}>
          
          <ModalContainer>

            <KaotikaText fontSize={40} color='goldenrod'>{`${selectedPlayer.nickname}`}</KaotikaText>

            <AttributesContainer>
              {renderAttributes(selectedPlayer.attributes)}
            </AttributesContainer>

            {!suffersDisease ?
              <KaotikaText fontSize={30} color='lightgray'>Does not suffer any disease.</KaotikaText>
              :
              (
                <>
                  <KaotikaText fontSize={30} color='lightgray'>
                    Suffers  
                    <KaotikaText color='goldenrod'> {selectedPlayer.diseases.length} </KaotikaText>
                    diseases:
                  </KaotikaText>

                  <DiseaseContainer 
                    persistentScrollbar={true}
                    contentContainerStyle={styles.scrollViewContainer}>
                    {renderDiseases(selectedPlayer.diseases)}
                  </DiseaseContainer>

                  <ButtonContainer>
                    <HealButton 
                      text='Heal Ethazium'
                      source={require('../assets/icons/HealEthaziumIcon.png')}
                      onPress={() => {healEthaziumPress()}}
                      enabled={suffersEthazium}
                    />
                    <HealButton 
                      text='Heal Disease'
                      source={require('../assets/icons/CureRoomIcon.png')}
                      onPress={() => setCureModalShown(true)}
                      enabled={suffersNormalDisease}
                    />
                  </ButtonContainer>

                </>
              )
            }

            <ButtonContainer>  
              <Button text={"Close"} enabled onPress={() => {setSelectedPlayer(undefined)}} />
            </ButtonContainer>

          </ModalContainer>

        </FadeInView>

    </ModalBackground> 

  </>

  )
}

const Button: React.FC<ButtonProps> = ({text, onPress, enabled}) => {
	return (
		<CustomButton disabled={!enabled} onPress={() => onPress()}>
			<ButtonText>{text}</ButtonText>
		</CustomButton>
	);
}

const HealButton: React.FC<HealButtonProps> = ({text, source, onPress, enabled}) => {
	return (
		<HealButtonContainer enabled={enabled} onPress={() => onPress()}>
			<ButtonImage source={source} />
			<HealButtonText>{text}</HealButtonText>
		</HealButtonContainer>
	);
}


// ------------------------- //
// -----   FUNCTIONS   ----- //
// ------------------------- //

const renderAttributes = (attributes: Modifiers) => {

	const attributesKeys = Object.keys(attributes) as (keyof Modifiers)[];

	return (
		attributesKeys.map((attribute => {
			
			const value = attributes[attribute];
			const attributeName = attribute?.split('_')
														.map((word) => capitalizeFirstLetter(word))
														.join(' ');

			return (
				<KaotikaText style={styles.attributeText} key={`${attribute}-text`} color='darkgray'>
					{attributeName}: <KaotikaText color='orange'>{value}</KaotikaText>
				</KaotikaText>)

		}))
	)
}

const renderDiseases = (diseases: Disease[]) => {

  // Make 'Ethazium' disease appear first.
  diseases = diseases.sort((a, b) => (a.name === 'Ethazium' ? -1 : b.name === 'Ethazium' ? 1 : 0));

	return (diseases.map((disease: Disease) => {
    const color = disease.name === 'Ethazium' ? 'slateblue' : 'lightgray';
    return (
      <KaotikaText key={disease.name} color={color}>{disease.name}</KaotikaText>
		)
	}))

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
const DiseaseContainer = styled.ScrollView`
  background: rgba(0,0,0,.5);
  border: 1px solid ${MAIN_BORDER_COLOR};
  height: ${scale(80)}px;
`

const AttributesContainer = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
`

// -----   BUTTONS   ----- //

const ButtonContainer = styled.View`
	justify-content: center;
	flex-direction: row;
  gap: 20px;
`

const CustomButton = styled.TouchableOpacity<{disabled: boolean}>`
	background: ${MAIN_BORDER_COLOR};
	opacity: ${props => props.disabled ? 0.5 : 1};
	justify-content:center;
  align-items: center;
	padding: 2%;
	border-radius: 5px;
`

const HealButtonContainer = styled.TouchableOpacity<{enabled: boolean}>`
  background: rgba(0,0,0,.2);
  border: 1px solid ${MAIN_BORDER_COLOR}; 
  opacity: ${props => props.enabled ? 1 : 0.5};
	justify-content:center;
  align-items: center;
	padding: 3%;
	border-radius: 5px;
`

const ButtonText = styled.Text`
	font-family: kaotika-font-bold;
	font-size: 25px;
`
const HealButtonText = styled.Text`
	font-family: kaotika-font-bold;
	font-size: 18px;
`

const ButtonImage = styled.Image`
  width: ${scale(50)}px;
  height: ${scale(50)}px;
`

const styles = StyleSheet.create({
  attributeText: {
    width: '50%'
  },
  scrollViewContainer: {
    paddingHorizontal: 20,
    paddingVertical: 8
  }
});


export default AcolyteDetailsModal;