import KaotikaText from "../../../components/KaotikaText";
import KaotikaBackground from "../../../components/KaotikaBackground";
import { View } from "react-native";
import { usePlayerData } from "../../../context/PlayerDataContext";
import { scale } from "../../../utils/scaling";
import { StyleSheet } from "react-native";

const backgroundImage = require('../../../assets/img/backgrounds/HomeBackground.png');

const PlayerAttributes = () => {

  const {playerData} = usePlayerData();

    const playerAttributtes = playerData?.attributes
    return (
      <KaotikaBackground source={backgroundImage}>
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