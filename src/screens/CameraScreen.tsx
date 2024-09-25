

import React, { useState, useEffect } from 'react';
import { View, Text, Button, PermissionsAndroid, StyleSheet } from 'react-native';

import {
    Camera,
    useCameraDevice,
    useCameraPermission,
    useCodeScanner,
  } from 'react-native-vision-camera';

function CameraScreen({authUser, setAuthUser, isLoggedIn, setIsLoggedIn}) {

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
            <Camera
                style={StyleSheet.absoluteFill}
                device={device}
                isActive={hasPermission}
                codeScanner={codeScanner}
              /> 
            ) : (
              <>
                <Text style={{color:"black"}}>Please grant camera permission to be able to scan de acolyte's QR code.</Text>
                <Button onPress={requestPermission} title='Grant permission' />
              </>
            )
          }
        </View>
    );

}

export default CameraScreen;