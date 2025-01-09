import { useState } from 'react';
import { StyleSheet, ImageSourcePropType, ToastAndroid } from 'react-native';
import FadeInView from '../animations/FadeInView.tsx';
import styled from 'styled-components/native';
import KaotikaText from './KaotikaText.tsx';
import { MAIN_BORDER_COLOR, BLUE_BACKGROUND } from '../constants/constants.tsx';
import { Player } from '../interfaces/Player.ts';
import { Disease } from '../interfaces/potions/Disease.ts';
import { scale, verticalScale } from '../utils/scaling.tsx';
import CureModal from './CureModal.tsx';
import { Modifiers } from '../interfaces/potions/Modifier.ts';
import { capitalizeFirstLetter, roundNumber } from '../utils/utils.tsx';
import ConfirmationModal from './ConfirmationModal.tsx';
import { SERVER_URL } from '@env';
import { populateDiseases } from '../utils/player.tsx'; 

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
  source?: ImageSourcePropType,
  onPress: Function,
  enabled: boolean
}

const AcolyteDetailsModal: React.FC<AcolyteDetailsModalProps> = ({ selectedPlayer, setSelectedPlayer, diseases }) => {

  const [cureModalShown, setCureModalShown] = useState<boolean>(false);
  const [ethaziumModalShown, setEthaziumModalShown] = useState<boolean>(false);
  const [poulticeModalShown, setPoulticeModalShown] = useState<boolean>(false);
  const [modalLoading, setModalLoading] = useState<boolean>(false);

  const suffersEthazium = selectedPlayer.diseases.some(disease => disease.name === 'Ethazium');
  const suffersDisease = selectedPlayer.diseases.length > 0;
  const suffersNormalDisease = selectedPlayer.diseases.filter(disease => disease.name !== 'Ethazium').length > 0;

  const healEthaziumPress = () => {
    if (suffersEthazium) {
      setEthaziumModalShown(true);
    } else {
      ToastAndroid.show("Acolyte does not suffer Ethazium curse.", ToastAndroid.LONG)
    }
  }

  const healDiseasePress = () => {
    if (suffersNormalDisease) {
      setCureModalShown(true)
    } else {
      ToastAndroid.show("Acolyte does not suffer any disease.", ToastAndroid.LONG)
    }
  }

  const handleApplyPulticePress = () => {
    if (selectedPlayer.attributes.resistence !== 100) {
      setPoulticeModalShown(true)
    } else {
      ToastAndroid.show("Player has full resistence.", ToastAndroid.LONG)
    }
  } 

  const applyPoultice = async () => {

		try {

      setModalLoading(true);

      console.log(`Appling poultice to ${selectedPlayer.nickname}.`)
      
      const reponse = await fetch(`${SERVER_URL}/api/players/rest`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({email: selectedPlayer.email}),
      });

      // Parse response
      const reponseJson = await reponse.json();

      if (reponseJson.status === "OK") { 

        let {restedPlayer} = reponseJson as {restedPlayer: Player};
        restedPlayer = await populateDiseases(restedPlayer);
				setSelectedPlayer(restedPlayer);
 
        ToastAndroid.show(`${restedPlayer.nickname}'s resistence has been set to 100`, ToastAndroid.LONG);
      }

      if (reponseJson.status === "FAILED") {
        ToastAndroid.show(reponseJson.message, ToastAndroid.LONG);
      }

    } catch (error) {   
      if (error instanceof Error) {      
        ToastAndroid.show(error.message, ToastAndroid.LONG);
      }
    } finally {
      setModalLoading(false);
			setPoulticeModalShown(false);
    }
	}
   
  const cureEthazium = async () => {

    try {

      setModalLoading(true);

      console.log(`Healing ${selectedPlayer.email}`)

      const ethaziumnDisease = diseases.find(disease => disease.name === 'Ethazium');

      if (ethaziumnDisease === undefined) { throw new Error("There has been an error. Try with another or restart the app.") }

      const reponse = await fetch(`${SERVER_URL}/api/players/healPlayer`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: selectedPlayer.email, disease: ethaziumnDisease }),
      });

      // Parse response
      const reponseJson = await reponse.json();

      if (reponseJson.status === "OK") {

        let { playerData: newPlayerData } = reponseJson as { playerData: Player };
        newPlayerData = await populateDiseases(newPlayerData);

        selectedPlayer = {
          ...selectedPlayer,
          attributes: newPlayerData.attributes,
          diseases: newPlayerData.diseases
        }

        setSelectedPlayer(selectedPlayer);

        ToastAndroid.show(`${selectedPlayer.nickname} has been healed from ${ethaziumnDisease.name}`, ToastAndroid.LONG);
      }

      if (reponseJson.status === "FAILED") {
        ToastAndroid.show(reponseJson.message, ToastAndroid.LONG);
      }

    } catch (error) {
      if (error instanceof Error) {
        ToastAndroid.show(error.message, ToastAndroid.LONG);
      }
    } finally {
      setModalLoading(false);
      setEthaziumModalShown(false);
    }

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

      {ethaziumModalShown && (
        <ConfirmationModal
          setModalShown={setEthaziumModalShown}
          confirmFunction={() => { cureEthazium() }}
          rejectFunction={() => { setEthaziumModalShown(false) }}
          loading={modalLoading}
        >
          <KaotikaText fontSize={30} style={{ paddingTop: 10 }}>Are you sure you want to heal from Ethazium curse?</KaotikaText>
        </ConfirmationModal>
      )}

      {poulticeModalShown && (
        <ConfirmationModal
          setModalShown={setPoulticeModalShown}
          confirmFunction={() => { applyPoultice() }}
          rejectFunction={() => { setPoulticeModalShown(false) }}
          loading={modalLoading}
        >
          <KaotikaText fontSize={30} style={{ paddingTop: 10 }}>Are you sure you want to restore player's resistence completely?</KaotikaText>
        </ConfirmationModal>
      )}

      <ModalBackground>

        <FadeInView style={{ flex: 1, justifyContent: 'center', width: '80%' }}>

          <ModalContainer>

            <KaotikaText fontSize={40} color='goldenrod'>{`${selectedPlayer.nickname}`}</KaotikaText>

            <AttributesContainer>
              {renderAttributes(selectedPlayer.attributes)}
            </AttributesContainer>

            <HealButton
              text='Apply Poultice'
              onPress={() => handleApplyPulticePress()}
              enabled={selectedPlayer.attributes.resistence !== 100}
            />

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
                      onPress={() => { healEthaziumPress() }}
                      enabled={suffersEthazium}
                    />
                    <HealButton
                      text='Heal Disease'
                      source={require('../assets/icons/CureRoomIcon.png')}
                      onPress={() => healDiseasePress()}
                      enabled={suffersNormalDisease}
                    />
                  </ButtonContainer>

                </>
              )
            }

            <ButtonContainer>
              <Button text={"Close"} enabled onPress={() => { setSelectedPlayer(undefined) }} />
            </ButtonContainer>

          </ModalContainer>

        </FadeInView>

      </ModalBackground>

    </>

  )
}

const Button: React.FC<ButtonProps> = ({ text, onPress, enabled }) => {
  return (
    <CustomButton disabled={!enabled} onPress={() => onPress()}>
      <ButtonText>{text}</ButtonText>
    </CustomButton>
  );
}

const HealButton: React.FC<HealButtonProps> = ({ text, source, onPress, enabled }) => {
  return (
    <HealButtonContainer enabled={enabled} onPress={() => onPress()}>
      {source && <ButtonImage source={source} />}
      <KaotikaText fontSize={20} color='white'>{text}</KaotikaText>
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

      let value = attributes[attribute] || 0;
      if (typeof value === "number") {value = roundNumber(value)}

      const attributeName = attribute?.split('_')
        .map((word) => capitalizeFirstLetter(word))
        .join(' ');

      return (
        <KaotikaText fontSize={22} style={styles.attributeText} key={`${attribute}-text`} color='darkgray'>
          {attributeName}: <KaotikaText fontSize={22} color='orange'>{value}</KaotikaText>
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
  gap: ${verticalScale(20)}px;
`
const DiseaseContainer = styled.ScrollView`
  background: rgba(0,0,0,.5);
  border: 1px solid ${MAIN_BORDER_COLOR};
  height: ${verticalScale(80)}px;
  display: flex;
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

const CustomButton = styled.TouchableOpacity<{ disabled: boolean }>`
	background: ${MAIN_BORDER_COLOR};
	opacity: ${props => props.disabled ? 0.5 : 1};
	justify-content:center;
  align-items: center;
	padding: 2%;
	border-radius: 5px;
`

const HealButtonContainer = styled.TouchableOpacity<{ enabled: boolean }>`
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
  color: ${BLUE_BACKGROUND};
	font-size: ${verticalScale(25)}px;
`

const ButtonImage = styled.Image`
  width: ${verticalScale(60)}px;
  height: ${verticalScale(60)}px;
`

const styles = StyleSheet.create({
  attributeText: {
    width: '50%'
  },
  scrollViewContainer: {
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(8),
  }
});


export default AcolyteDetailsModal;