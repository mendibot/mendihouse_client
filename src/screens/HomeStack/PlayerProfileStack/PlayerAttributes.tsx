import { useState } from "react";
import KaotikaText from "../../../components/KaotikaText";
import KaotikaBackground from "../../../components/KaotikaBackground";
import { usePlayerData } from "../../../context/PlayerDataContext";
import { scale } from "../../../utils/scaling";
import { StyleSheet, ToastAndroid } from "react-native";
import { capitalizeFirstLetter } from "../../../utils/utils";
import styled from "styled-components/native";
import { BLUE_BACKGROUND, MAIN_BORDER_COLOR } from "../../../constants/constants";
import DiseasesModal from "../../../components/PlayerProfileStack/DiseasesModal";
import RestModal from "../../../components/PlayerProfileStack/RestModal";
import { Modifiers } from "../../../interfaces/potions/Modifier";
import { Player } from "../../../interfaces/Player";

const backgroundImage = require('../../../assets/img/backgrounds/HomeBackground.png');

const PlayerAttributes = () => {

  const { playerData} = usePlayerData() as {playerData: Player};
  const [diseaseModalShown, setDiseasesModalShown] = useState<boolean>(false);
  const [restModalShown, setRestModalShown] = useState<boolean>(false);
  const couldHaveDiseases = playerData.role === "ACOLYTE" && !playerData.isBetrayer;
  const canRest = playerData.role === "ACOLYTE" && playerData.attributes.resistence || 0 > 30;
  const isFullResistence = playerData?.attributes.resistence === 100;

  const handleOpenRestModal = () => {
    if (isFullResistence) {
      ToastAndroid.show("You're at full resistance", ToastAndroid.SHORT);
    } else {
      setRestModalShown(true);
    }
  }

  return (
    <KaotikaBackground source={backgroundImage}>
      
      {/* Rest modal */}
      {restModalShown && (
        <RestModal
          setModalShown={setRestModalShown}
        />
      )}

      {/* Diseases modal */}
      {diseaseModalShown && (
        <DiseasesModal
          setModalShown={setDiseasesModalShown}
        />
      )}

      {/* Diseases modal and its button. */}
      {couldHaveDiseases && (
        <>
          {/* Diseases button */}
          <HeartButton
            onPress={() => {setDiseasesModalShown(true)}}
          >
            <HeartImage source={require('../../../assets/icons/HeartIcon.png')} />
          </HeartButton>
        </>
      )}

      {canRest && (
        <RestButton
          enabled={!isFullResistence}
          onPress={() => handleOpenRestModal()}
        >
          <KaotikaText>Rest</KaotikaText>
        </RestButton>
      )}

      <KaotikaText style={styles.title}>{playerData?.nickname}</KaotikaText>
      <KaotikaText style={[styles.text, {opacity:.9}]}>Role: {playerData?.role}</KaotikaText>
      <KaotikaText >Level: {playerData.level}</KaotikaText>

      {renderAttributes(playerData?.attributes)}

    </KaotikaBackground>
  )

}

const renderAttributes = (attributes: Modifiers) => {

  if (attributes === undefined) return (<KaotikaText style={styles.text}>Loading attributes...</KaotikaText>)

  const attributesArray = Object.keys(attributes) as (keyof Modifiers)[];

  return attributesArray.map((attribute) => {
    const attributeText = attribute?.split('_')
                          .map((word) => capitalizeFirstLetter(word))
                          .join(' ');
    let attributeValue = attributes[attribute];
    attributeValue = typeof attributeValue !== "number" ? 0 : attributeValue; 
    return (
      <KaotikaText style={styles.text} key={attribute}>
        {attributeText}: {attributeValue}
      </KaotikaText>
    )
  })
}


// ---------------------- //
// -----   STYLES   ----- //
// ---------------------- //

const RestButton = styled.TouchableOpacity<{enabled: boolean}>`
  opacity: ${props => props.enabled ? 1 : 0.5};
  background: blue;
  position: absolute;
  left: ${scale(20)}px;
  top: ${scale(20)}px;
  padding: 8px;
  border-radius: 4px;
  border: 1px solid ${MAIN_BORDER_COLOR};
  background: ${BLUE_BACKGROUND};
`

const HeartButton = styled.TouchableOpacity`
  background: blue;
  position: absolute;
  right: ${scale(20)}px;
  top: ${scale(20)}px;
  padding: 5px;
  border-radius: 4px;
  border: 1px solid ${MAIN_BORDER_COLOR};
  background: ${BLUE_BACKGROUND};
`

const HeartImage = styled.Image`
  width: ${scale(40)}px;
  height: ${scale(40)}px;
  resize-mode: contain;
`

const styles = StyleSheet.create({
  
  text: {
      fontSize: scale(35),
      opacity: .6,
  },
  title: {
    fontSize: scale(55),
  }
});
export default PlayerAttributes;