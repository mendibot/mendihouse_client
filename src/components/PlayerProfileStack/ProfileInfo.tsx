import { isValidElement, useEffect, useState } from "react";
import styled from "styled-components"
import { ImageBackground, Image, StyleSheet } from "react-native"
import {useWindowDimensions} from 'react-native';
import KaotikaText from "../KaotikaText.tsx";
import { CONTAINER_TYPES, MAIN_BORDER_COLOR } from '../../constants/PlayerProfileConstants.tsx';

export default function ProfileInfo({info, label}) {

    const {width, height} = useWindowDimensions();

    return (
        <Container width={width}> 
            <KaotikaText style={styles.label}>{label}</KaotikaText> 
            <KaotikaText style={styles.info}>{info}</KaotikaText> 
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
    padding: 5px;
`

// 🡇 ADJUST THE FONT SIZES TO BE RESPONSIVE!  
const styles = StyleSheet.create({
    label: {
        fontSize: 20,
    },
    info: {
        fontSize: 22,
    }
})