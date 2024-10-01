import React from 'react';
import { View, Text, Button, SafeAreaView, Alert } from 'react-native';
import KaotikaText from '../components/KaotikaText';

function LaboratoryScreen() {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <KaotikaText>Acolyte screen inside Laboratory</KaotikaText>
        </View>
    );
}

export default LaboratoryScreen;