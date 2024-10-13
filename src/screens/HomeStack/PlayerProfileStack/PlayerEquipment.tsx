import KaotikaText from "../../../components/KaotikaText";
import KaotikaBackground from "../../../components/KaotikaBackground";

const backgroundImage = require('../../../assets/img/backgrounds/HomeBackground.png');

const PlayerEquipment = () => {

    return (
        <KaotikaBackground source={backgroundImage}>
            <KaotikaText>PlayerEquipment</KaotikaText>
        </KaotikaBackground>
    )

}


export default PlayerEquipment;