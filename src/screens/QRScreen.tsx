
import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

function QRScreen({authUser, setAuthUser, isLoggedIn, setIsLoggedIn, socketId, setSocketId}) {

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>Scan QR Code.</Text>
            {socketId ? 
                <QRCode value={socketId} />
            :
                <Text style={{color:"black"}}>There has been an error reading 'socketId' value. Please try restarting the app.</Text>
            }
        </View>
    );
}

export default QRScreen;