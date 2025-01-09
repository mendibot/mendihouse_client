import { isValidElement, useEffect, useState } from "react";
import styled from "styled-components"
import { ImageBackground, Image, StyleSheet } from "react-native"
import {useWindowDimensions} from 'react-native';
import KaotikaText from "../KaotikaText.tsx";
import { CONTAINER_TYPES, MAIN_BORDER_COLOR } from '../../constants/constants.tsx';

export default function ProfileInfo({info, label}) {

    const {width, height} = useWindowDimensions();

    return (
        <Container width={width}> 
            <KaotikaText fontSize={20}>{label}</KaotikaText> 
            <KaotikaText fontSize={25}>{info}</KaotikaText> 
        </Container>
    );
}

const Container = styled.View`
    width: ${(props) => props.width * 0.2}px;
    background: rgba(0,0,0, 0.4);
    border: 1px solid ${MAIN_BORDER_COLOR};
    border-radius: 5px;
    justify-content:center;
    align-items:center;
`