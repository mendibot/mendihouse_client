import React, { useState, useEffect } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { View, Text, Button, PermissionsAndroid, StyleSheet, Vibration, Animated, Easing, TouchableOpacity } from 'react-native';
import {
    Camera,
    useCameraDevice,
    useCameraPermission,
    useCodeScanner,
} from 'react-native-vision-camera';
import { io } from 'socket.io-client';
import { useSocket } from '../context/SocketContext';
import CustomSpinner from '../components/CustomSpinner';
import KaotikaText from '../components/KaotikaText';
import { useNavigation } from '@react-navigation/native';
import SuccessMessage from '../components/SuccesfullyScanned';


function CameraScreen() {

    const device = useCameraDevice('back');
    const { hasPermission, requestPermission } = useCameraPermission();
    const [animation] = useState(new Animated.Value(0));
    const { socket } = useSocket();
    const [loading, setLoading] = useState(false);
    const [hasScanned, setHasScanned] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const navigation = useNavigation();
    const [enableCamera, setEnableCamera] = useState(false);

    // useFocusEffect can be used to execute code only when the tab is being focused.
    // useFocusEffect(
    // );

    useEffect(() => {
        startAnimation();
        requestPermission();
        setEnableCamera(true);

        return () => {
            setEnableCamera(false);
        };
    }, []);

    useEffect(() => {

        if (socket) {
            socket.on('acoliteScannedResponse', (response) => {
                console.log("Respuesta recibida del servidor:", response.message);
                // setLoading(false); 
                setSuccessMessage('Acolite scanned successfully!');     
                setTimeout(() => {
                    setHasScanned(false);
                    setSuccessMessage('');
                    navigation.navigate('Home');
                }, 2000);  
            });
        }
        return () => {
            if (socket) {
                socket.off('acoliteScannedResponse');
            }
        };
    }, [socket]);

    const startAnimation = () => {
        Animated.loop(
            Animated.timing(animation, {
                toValue: 1,
                duration: 2000,
                easing: Easing.linear,
                useNativeDriver: true
            })
        ).start();
    };

    const translateY = animation.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 250], // Distancia de animación vertical
    });

    const codeScanner = useCodeScanner({
        codeTypes: ['qr', 'ean-13'],
        onCodeScanned: (codes) => {
            
            if (hasScanned) {
                return;
            }
            setHasScanned(true);
            console.log(`Scanned ${codes.length} codes!`);

            if (codes.length > 0) {
                const data = {
                    message: "Acolite scanned",
                    socket: codes[0].value
                };

                // Verificar si el socket está disponible antes de emitir el evento
                if (socket && !hasScanned) {
                    socket.emit('acoliteScanned', data);
                    console.log("Acolite scanned con el sockedId:", codes[0].value);
                    // setLoading(true);
                   
                } else {
                    console.log("El socket no está disponible");
                }
            }

            // Hacer vibrar el dispositivo cuando se detecte un código
            if (Vibration.hasVibrator) {
                Vibration.vibrate(500);
            }
        }
    });


    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <CustomSpinner loading={loading} />

            {enableCamera && device && hasPermission ? (
                <>
                    <Camera
                        photoQualityBalance={"speed"}
                        style={StyleSheet.absoluteFill}
                        device={device}
                        isActive={enableCamera && hasPermission && !hasScanned}
                        codeScanner={codeScanner}
                    />
                    {/* Áreas opacas alrededor del cuadrado de escaneo */}
                    <View style={[styles.overlay, styles.topOverlay]} />
                    <View style={[styles.overlay, styles.bottomOverlay]} />
                    <View style={[styles.overlay, styles.leftOverlay]} />
                    <View style={[styles.overlay, styles.rightOverlay]} />

                    {/* Cuadrado de escaneo con borde animado */}
                    <View style={styles.scannerFrame}>
                        <Animated.View style={[styles.animatedLine, { transform: [{ translateY }] }]} />
                    </View>

                    {/* Instrucción al usuario */}
                    <KaotikaText style={styles.instructionText}>Align the QR code within the frame to scan</KaotikaText>

                    {/* Mostrar el componente SuccessMessage si successMessage tiene valor */}
                    {successMessage ? (
                        <SuccessMessage message={successMessage} />
                    ) : null}

                </>
            ) : (
                <>
                    <KaotikaText>Please grant camera permission to scan the acolyte's QR code.</KaotikaText>
                    <Button onPress={requestPermission} title="Grant permission" />
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    scannerFrame: {
        position: 'absolute',
        width: '82%',
        height: '41%',
        borderWidth: 4,
        borderColor: 'white',
        borderRadius: 12,
        overflow: 'hidden', // Para que la animación no salga del marco
        justifyContent: 'center',
        alignItems: 'center',
    },
    animatedLine: {
        width: '100%',
        height: 2,
        backgroundColor: 'red',
        position: 'absolute',
        top: 0,
    },
    overlay: {
        position: 'absolute',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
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
    instructionText: {
        position: 'absolute',
        bottom: '15%',
        color: 'white',
        fontSize: 18,
        textAlign: 'center',
        paddingHorizontal: 20,
    },
    successText: {
        position: 'absolute',
        top: '10%',
        fontSize: 20,
        color: 'green',
        fontWeight: 'bold',
    },
});

export default CameraScreen;
