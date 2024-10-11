import KaotikaText from "../../../components/KaotikaText";
import KaotikaBackground from "../../../components/KaotikaBackground";
import { View } from "react-native";

const backgroundImage = require('../../../assets/img/backgrounds/HomeBackground.png');

const PlayerAttributes = () => {

    return (
      <KaotikaBackground source={backgroundImage}>
        <KaotikaText>PlayerAttributes</KaotikaText>
      </KaotikaBackground>
    )

}


export default PlayerAttributes;