import React from "react";
import { ImageBackground, View, StyleSheet } from "react-native";

export default function KaotikaBackground({children, source}) {

    return (
        <ImageBackground source={source} style={styles.background}>
            <View style={styles.view}>
                {children}
            </View>
        </ImageBackground>
    );

}

const styles = StyleSheet.create({
    background: {
        flex:1,
        justifyContent: 'center',
        resizeMode: 'cover', 
    },
    view: {
        flex:1,
        justifyContent: 'center', 
        alignItems: 'center',
        resizeMode: 'cover',
        width: '100%',
        height: '100%',
        // backgroundColor: 'rgba(0,0,0,0.2)', // We can uncomment this to get a darker background image.
    }
});
