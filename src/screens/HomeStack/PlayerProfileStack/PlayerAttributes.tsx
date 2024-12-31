import { useState } from "react";
import KaotikaText from "../../../components/KaotikaText";
import KaotikaBackground from "../../../components/KaotikaBackground";
import { usePlayerData } from "../../../context/PlayerDataContext";
import { scale } from "../../../utils/scaling";
import { StyleSheet } from "react-native";
import { capitalizeFirstLetter } from "../../../utils/utils";
import styled from "styled-components/native";
import { BLUE_BACKGROUND, MAIN_BORDER_COLOR } from "../../../constants/constants";
import DiseasesModal from "../../../components/PlayerProfileStack/DiseasesModal";

const backgroundImage = require('../../../assets/img/backgrounds/HomeBackground.png');

const PlayerAttributes = () => {

  const {playerData} = usePlayerData();
  const [diseaseModalShown, setDiseasesModalShown] = useState<boolean>(false);

  return (
    <KaotikaBackground source={backgroundImage}>
      
      {diseaseModalShown && (
        <DiseasesModal
          setModalShown={setDiseasesModalShown}
        />
      )}

      <HeartButton
        onPress={() => {setDiseasesModalShown(true)}}
      >
        <HeartImage source={require('../../../assets/icons/HeartIcon.png')} />
      </HeartButton>

      <KaotikaText style={styles.title}>{playerData?.nickname}</KaotikaText>
      <KaotikaText style={[styles.text, {opacity:.9}]}>Role: {playerData?.role}</KaotikaText>
      <KaotikaText >Level: {playerData.level}</KaotikaText>

        <KaotikaText style={styles.text}>Charisma: {playerAttributtes.charisma}</KaotikaText>
        <KaotikaText style={styles.text}>Constitution: {playerAttributtes.constitution}</KaotikaText>
        <KaotikaText style={styles.text}>Dexterity: {playerAttributtes.dexterity}</KaotikaText>
        <KaotikaText style={styles.text}>Insanity: {playerAttributtes.insanity}</KaotikaText>
        <KaotikaText style={styles.text}>Intelligence: {playerAttributtes.intelligence}</KaotikaText>
        <KaotikaText style={styles.text}>Strength: {playerAttributtes.strength}</KaotikaText>
      </KaotikaBackground>
    )

}

const renderAttributes = (attributes) => {

  const attributesArray = Object.keys(attributes);

  return attributesArray.map((attribute) => {
    const attributeText = capitalizeFirstLetter(attribute);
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