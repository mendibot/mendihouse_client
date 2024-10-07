import React, { useState, useEffect, useRef } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { View, Text, Button, Pressable, StyleSheet, Vibration, Animated, Easing, TouchableOpacity, Modal } from 'react-native';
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
import { usePlayerData } from '../context/PlayerDataContext';
import KaotikaBackground from '../components/KaotikaBackground';

import ImageButton from '../components/ImageButton';


function CameraScreen({ navigation }) {

    const [animation] = useState(new Animated.Value(0));
    const { socket } = useSocket();
    const [hasScanned, setHasScanned] = useState(false);
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const { playerData } = usePlayerData();

    // Device config
    const device = useCameraDevice('back');
    const { hasPermission, requestPermission } = useCameraPermission();

    const [isModalVisible, setModalVisible] = useState(false);

    const openModal = () => {
        setModalVisible(true);
    };

    const closeModal = () => {
        setModalVisible(false);
    };


    // This code will be executed each time the screen gets focused.
    useFocusEffect(
        React.useCallback(() => {
            // Each time the user enters the page reset hasScannedRef.
            // hasScannedRef.current = false; 
            setHasScanned(false);
            return () => {
                setHasScanned(true);
            };
        }, [])
    );

    useEffect(() => {
        //startAnimation();
        requestPermission();
    }, []);


    useEffect(() => {
        if (socket) {

            socket.on('acolyteScannedResponse', (response) => {
                console.log("(acolyteScannedResponse) Response received from server:", response);
                // setSuccessMessage('Acolyte scanned succesfully!');

                console.log(response.playerData.isInside);


                if (response.playerData.isInside) {
                    setSuccessMessage(response.success ? "Acolyte " +  response.playerData.nickname + " has entered to the Lab!" : 'There has been an error: ', response.errorMessage);
                } else {
                    setSuccessMessage("Acolyte " +  response.playerData.nickname + " has exited to the Lab!");

                }
                

                setTimeout(() => {
                    setSuccessMessage('');
                    navigation.navigate('Home');
                    closeModal();
                }, 2000);

            });
        }
        return () => {
            if (socket) {
                socket.off('acolyteScannedResponse');
            }
        };
    }, [socket, navigation]);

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
        outputRange: [0, 250], // Animation vertical distance
    });

    // This function will be executed when the scanner is read.
    const codeScanner = useCodeScanner({
        codeTypes: ['qr', 'ean-13'],
        onCodeScanned: (codes) => {

            if (hasScanned) {
                return;
            }

            console.log(`Scanned ${codes.length} codes!`);

            if (codes.length > 0) {

                const email = codes[0].value;

                const data = {
                    email: email,
                };

                // Verify if the socket is available before emitting the event.
                if (socket) {
                    socket.emit('acolyteScanned', data);
                    console.log("Acolyte scanned with email: ", email);
                    setHasScanned(true);
                    
                } else {
                    console.log("The socket is not available");
                }
            }

            // Vibrate after scannning.
            if (Vibration.hasVibrator) {
                Vibration.vibrate(500);
            }
        }
    });


    return (
        <KaotikaBackground source={require('../assets/img/backgrounds/QRBackground.png')}>
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <CustomSpinner loading={loading} />

                {successMessage ? ( // Show success message when scanned.
                    <KaotikaText>{successMessage}</KaotikaText>
                ) : null}

                {device && hasPermission ? (
                    <>
                        {/* Trigger the camera modal */}
                        <ImageButton title="Open Camera" onPress={openModal} />

                        <Modal
                            visible={isModalVisible}
                            animationType="slide"
                            onRequestClose={closeModal}
                            transparent={true}
                        >
                            <View style={styles.modalContainer}>

                                <Camera
                                    photoQualityBalance={"speed"}
                                    style={StyleSheet.absoluteFill}
                                    device={device}
                                    isActive={hasPermission && !hasScanned && isModalVisible}
                                    codeScanner={codeScanner}
                                />

                                {/* Darken background */}
                                <View style={[styles.overlay, styles.topOverlay]} />
                                <View style={[styles.overlay, styles.bottomOverlay]} />
                                <View style={[styles.overlay, styles.leftOverlay]} />
                                <View style={[styles.overlay, styles.rightOverlay]} />

                                {/* QR placeholder square */}
                                <View style={styles.scannerFrame}>
                                    <Animated.View style={[styles.animatedLine, { transform: [{ translateY }] }]} />
                                </View>

                                {/* Close the modal */}
                                <ImageButton title="Close Camera" onPress={closeModal} customStyle={styles.closeButton} />

                                {/* User instruction */}
                                <KaotikaText style={styles.instructionText}>Align the QR code within the frame to scan</KaotikaText>

                                {/* Mostrar el componente SuccessMessage si successMessage tiene valor */}
                                {successMessage ? (
                                    <SuccessMessage message={successMessage} />
                                ) : null}


                            </View>
                        </Modal>
                    </>
                ) : (
                    <>
                        <KaotikaText>Please grant camera permission to scan the acolyte's QR code.</KaotikaText>
                        <Button onPress={requestPermission} title="Grant permission" />
                    </>
                )}
            </View>
        </KaotikaBackground>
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
    closeButton: {
        position: 'absolute',
        top: '15%',
    },
    closeButtonText: {
    },
    successText: {
        position: 'absolute',
        top: '10%',
        fontSize: 20,
        color: 'green',
        fontWeight: 'bold',
    },
    modalContainer: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.85)', // Dark background for the modal
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default CameraScreen;
