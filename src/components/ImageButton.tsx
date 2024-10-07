import React from 'react';
import { ImageBackground, TouchableOpacity, StyleSheet } from 'react-native';
import KaotikaText from './KaotikaText';

const ImageButton = ({ title, onPress, customStyle = {} }) => {
    const imageSource = require('../assets/img/ButtonImage.jpg');
    console.log(styles)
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
        width: 260, // Set desired width
        height: 60, // Set desired height
        // backgroundColor: 'blue', // Uncomment to see the image real size.
    },
    buttonImage: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    imageStyle: {
        resizeMode: 'cover',
        borderRadius: 5,
    },
    text: {
        fontSize: 25,
        color: 'white',
        textAlign: 'center',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 5,
    },
});

export default ImageButton;