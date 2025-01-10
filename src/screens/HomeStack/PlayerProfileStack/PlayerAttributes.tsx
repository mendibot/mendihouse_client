import { useState } from "react";
import KaotikaText from "../../../components/KaotikaText";
import KaotikaBackground from "../../../components/KaotikaBackground";
import { usePlayerData } from "../../../context/PlayerDataContext";
import { scale } from "../../../utils/scaling";
import { ToastAndroid } from "react-native";
import { capitalizeFirstLetter, roundNumber } from "../../../utils/utils";
import styled from "styled-components/native";
import { BLUE_BACKGROUND, MAIN_BORDER_COLOR } from "../../../constants/constants";
import DiseasesModal from "../../../components/PlayerProfileStack/DiseasesModal";
import RestModal from "../../../components/PlayerProfileStack/RestModal";
import { Modifiers } from "../../../interfaces/potions/Modifier";
import { Player } from "../../../interfaces/Player";
import React from "react";

const backgroundImage = require('../../../assets/img/backgrounds/HomeBackground.png');

const PlayerAttributes = () => {

  const { playerData} = usePlayerData() as {playerData: Player};
  const [diseaseModalShown, setDiseasesModalShown] = useState<boolean>(false);
  const [restModalShown, setRestModalShown] = useState<boolean>(false);
  const couldHaveDiseases = playerData.role === "ACOLYTE" && !playerData.isBetrayer;
  const canRest = playerData.role === "ACOLYTE" && playerData.attributes?.resistence || 0 > 30;
  const isFullResistence = playerData?.attributes?.resistence === 100;

  const handleOpenRestModal = () => {
    if (isFullResistence) {
      ToastAndroid.show("You can only rest if your resistence is below 100.", ToastAndroid.SHORT);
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
          <KaotikaText fontSize={25}>Rest</KaotikaText>
        </RestButton>
      )}

      <KaotikaText fontSize={55}>{playerData?.nickname}</KaotikaText>
      <KaotikaText fontSize={40} style={{opacity:.9}}>Role: {playerData?.role}</KaotikaText>
      <KaotikaText fontSize={30}>Level: {playerData.level}</KaotikaText>

      {renderAttributes(playerData?.attributes)}

    </KaotikaBackground>
  )

}

const renderAttributes = (attributes: Modifiers) => {

  if (attributes === undefined) return (<KaotikaText style={{opacity: .6}}>Loading attributes...</KaotikaText>)

  const attributesArray = Object.keys(attributes) as (keyof Modifiers)[];

  return attributesArray.map((attribute) => { 

    const attributeText = attribute?.split('_')
                          .map((word) => capitalizeFirstLetter(word))
                          .join(' '); 

    let attributeValue = attributes[attribute] || 0;
    if (typeof attributeValue === "number") {attributeValue = roundNumber(attributeValue)}
    attributeValue = typeof attributeValue !== "number" ? 0 : attributeValue;  

    return (
      <KaotikaText fontSize={40} style={{opacity: .6}} key={attribute}>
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

export default PlayerAttributes;