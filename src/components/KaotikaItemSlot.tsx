import { isValidElement, useEffect, useState } from "react";
import styled from "styled-components"
import { ImageBackground, Image } from "react-native"
import {useWindowDimensions} from 'react-native';
import KaotikaText from "./KaotikaText";

export default function KaotikaItemSlot({itemImage, circular = false}) {

    const {width, height} = useWindowDimensions();
    const [validImage, setValidImage] = useState(true);

    let slotImage = !circular ? require('../assets/img/ItemSlot.png') : require('../assets/img/CircularItemSlot.png');

    const fallbackImage = require('../assets/icons/MortimerListIcon.png');

    const isValidUri = (uri) => {
        return typeof uri === 'string' && uri.startsWith('http');
    };

    return (
        <ItemSlotParent source={slotImage} width={width}> 
            <Background>
                <Item 
                    source={
                        validImage && isValidUri(itemImage)
                        ? { uri: String(itemImage) }
                        : fallbackImage
                    }

                    onError={()=>setValidImage(false)}
                    
                />
            </Background>
        </ItemSlotParent>
    );

}

const ItemSlotParent = styled.ImageBackground`
    width: ${(props) => props.width * 0.2}px;
    aspect-ratio: 1/1;
`

const Item = styled.Image`
    width: 75%;
    height: 75%;
`

const Background = styled.View`
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.0);
    justify-content:center;
    align-items:center;
`