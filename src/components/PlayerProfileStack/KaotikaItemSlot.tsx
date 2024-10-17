import { isValidElement, useEffect, useState } from "react";
import styled from "styled-components"
import {useWindowDimensions} from 'react-native';
import { CONTAINER_TYPES } from '../../constants/constants.tsx';

export default function KaotikaItemSlot({itemImage = null, container}) {

    const {width, height} = useWindowDimensions();
    const [validImage, setValidImage] = useState(true);

    let containerImages = {
        [CONTAINER_TYPES.square]: require('../../assets/img/PlayerProfileStack/Equipment/ItemSlot.png'),
        [CONTAINER_TYPES.circle]: require('../../assets/img/PlayerProfileStack/Equipment/CircularItemSlot.png'),
        [CONTAINER_TYPES.potion]: require('../../assets/img/PlayerProfileStack/Equipment/CircularPotionSlot.png'),
    }

    let slotImage = containerImages[container];

    const fallbackImage = require('../../assets/img/PlayerProfileStack/Equipment/InterrogationSign.png');

    const isValidUri = (uri) => {
        return typeof uri === 'string' && uri.startsWith('http');
    };

    return (
        <ItemSlotParent source={slotImage} width={width} height={height}> 
            {itemImage 
            ? 
            <Item 
                source={
                    validImage && isValidUri(itemImage)
                    ? { uri: String(itemImage) }
                    : fallbackImage 
                }
                
                onError={()=>setValidImage(false)}
                />
            :
            null
            }
        </ItemSlotParent>
    );

}

const ItemSlotParent = styled.ImageBackground`
    width: ${(props) => props.width * 0.2}px;
    justify-content: center;
    align-items: center;
    aspect-ratio: 1/1;
`

const Item = styled.Image`
    height: 75%;
    aspect-ratio: 1/1;
`
