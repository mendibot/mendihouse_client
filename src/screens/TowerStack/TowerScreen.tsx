import KaotikaBackground from "../../components/KaotikaBackground";
import KaotikaText from "../../components/KaotikaText";
import { scale } from "../../utils/scaling";

export default function TowerScreen() {

  return (
    <KaotikaBackground source={require('../../assets/img/backgrounds/TowerBackground.png')}>
      <KaotikaText fontSize={scale(40)} style={{padding: scale(10)}}>Inside Tower.</KaotikaText>
    </KaotikaBackground>
  )

}       
