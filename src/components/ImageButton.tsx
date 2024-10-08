import React from 'react';
import { ImageBackground, TouchableOpacity, StyleSheet } from 'react-native';
import KaotikaText from './KaotikaText';
import { scale } from '../utils/scaling';

const ImageButton = ({ title, onPress, customStyle = {} }) => {
    const imageSource = require('../assets/img/ButtonImage.jpg');

    return (
        <TouchableOpacity onPress={onPress} style={[styles.container, customStyle]}>
            <ImageBackground source={imageSource} style={styles.buttonImage} imageStyle={styles.imageStyle}>
                <KaotikaText style={styles.text} bold>{title}</KaotikaText>
            </ImageBackground>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        width: scale(260), // Scaled width for responsiveness
        height: scale(60), // Scaled height for responsiveness
        // backgroundColor: 'blue', // Uncomment to see the image's real size.
    },
    buttonImage: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    imageStyle: {
        resizeMode: 'cover',
        borderRadius: scale(5), // Adjusting border radius for scaling
    },
    text: {
        fontSize: scale(25), // Scaled font size for responsiveness
        color: 'white',
        textAlign: 'center',
        paddingHorizontal: scale(10), // Scaled padding for responsiveness
        paddingVertical: scale(5), // Scaled padding for responsiveness
        borderRadius: scale(5), // Scaled border radius for responsiveness
    },
});

export default ImageButton;
