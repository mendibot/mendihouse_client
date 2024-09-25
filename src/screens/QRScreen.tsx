
import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

function QRScreen({authUser, setAuthUser, isLoggedIn, setIsLoggedIn}) {

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>Scan QR Code.</Text>
            <QRCode value={authUser.email} />
        </View>
    );
}

export default QRScreen;