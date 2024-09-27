import React, { useState, useEffect } from 'react';
import { View, Text, Button, PermissionsAndroid, StyleSheet } from 'react-native';
import {
    Camera,
    useCameraDevice,
    useCameraPermission,
    useCodeScanner,
} from 'react-native-vision-camera';

function CameraScreen({ authUser, setAuthUser, isLoggedIn, setIsLoggedIn }) {

    const device = useCameraDevice('back');
    const { hasPermission, requestPermission } = useCameraPermission();

    

    useEffect(() => {
        requestPermission();
    }, []);

    const codeScanner = useCodeScanner({
        codeTypes: ['qr', 'ean-13'],
        onCodeScanned: (codes) => {
            console.log(`Scanned ${codes.length} codes!`);
            console.log(codes[0].value);
        }
    });

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            {hasPermission ? (
                <>
                      <Camera
                        style={StyleSheet.absoluteFill}
                        device={device}
                        isActive={hasPermission}
                        codeScanner={codeScanner}
                    />
                    {/* Áreas opacas alrededor del cuadrado de escaneo */}
                    <View style={[styles.overlay, styles.topOverlay]} />
                    <View style={[styles.overlay, styles.bottomOverlay]} />
                    <View style={[styles.overlay, styles.leftOverlay]} />
                    <View style={[styles.overlay, styles.rightOverlay]} />

                    {/* Cuadrado rojo para la región de escaneo */}
                    <View style={styles.scannerFrame}>
                        <View style={styles.redBorder} />
                    </View>
                </>
            ) : (
                <>
                    <Text style={{ color: "black" }}>Please grant camera permission to scan the acolyte's QR code.</Text>
                    <Button onPress={requestPermission} title='Grant permission' />
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    scannerFrame: {
        position: 'absolute',
        width: '80%',
        height: '40%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    redBorder: {
        width: '100%',
        height: '100%',
        borderWidth: 4,
        borderColor: 'red',
        borderRadius: 10,
    },
    overlay: {
        position: 'absolute',
        backgroundColor: 'rgba(0, 0, 0, 0.6)', 
    },
    topOverlay: {
        top: 0,
        left: 0,
        right: 0,
        height: '30%',
    },
    bottomOverlay: {
        bottom: 0,
        left: 0,
        right: 0,
        height: '30%',
    },
    leftOverlay: {
        top: '30%',
        bottom: '30%',
        left: 0,
        width: '10%',
    },
    rightOverlay: {
        top: '30%',
        bottom: '30%',
        right: 0,
        width: '10%',
    },
});

export default CameraScreen;