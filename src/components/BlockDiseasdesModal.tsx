import React from 'react';
import { Modal, View, StyleSheet} from 'react-native';
import { usePlayerData } from '../context/PlayerDataContext';
import { Player } from '../interfaces/Player';
import KaotikaText from './KaotikaText';
import KaotikaBackground from './KaotikaBackground';
import { Disease } from '../interfaces/potions/Disease';

const DiseasesCurse = () => {
  const { playerData } = usePlayerData() as { playerData: Player };
  const playerDiseases = playerData?.diseases || [];
  const playerAttributes = playerData?.attributes;
  const resistence = playerAttributes?.resistence;
  const isBetrayer = playerData?.isBetrayer
  const role = playerData?.role;

  const isTired = Number(resistence) <= 30;

  const hasEthazium = playerDiseases.some(
    (disease) => disease.name === 'Ethazium'
  );

  const hasEpicWeakness = playerDiseases.some(
    (disease) => disease.name === 'Epic Weakness'
  );

  const hasPugridPlague = playerDiseases.some(
    (disease) => disease.name === 'Putrid Plague'
  );

  const hasMedularApocalypse = playerDiseases.some(
    (disease) => disease.name === 'Medular Apocalypse'
  );

  const hasDisease = hasEpicWeakness || hasPugridPlague || hasMedularApocalypse;


  if (playerDiseases.length === 0 || isTired || hasEthazium || isBetrayer || role != 'ACOLYTE') {
    return null;
  }

  return (
    <Modal
      transparent
      animationType="none"
      visible={hasDisease}
    >
      <KaotikaBackground
        source={require('../assets/img/backgrounds/Diseases.png')}
      >
        <View style={styles.container}>
          <View style={styles.topContainer}>
            <KaotikaText style={styles.title}>You are sick!</KaotikaText>
            <KaotikaText style={styles.description}>
              Until Mortimer heals you, the screen will remain blocked.
            </KaotikaText>
          </View>

          <View style={styles.bottomContainer}>
            <KaotikaText style={styles.diseasesTitle}>Disease:</KaotikaText> 
            {renderDisease(playerDiseases)}
            
          </View>
        </View>
      </KaotikaBackground>
    </Modal>
  );
};


const renderDisease = (playerDiseases: Disease[]) => {
   
  const playerDiseaseNames = playerDiseases.map(disease => disease.name);
  const epicDiseaseNames = ['Putrid Plague', 'Medular Apocalypse', 'Epic Weakness'];
  
  let displayedName = "";

  for (let epicDiseaseName of epicDiseaseNames)  {
    if (playerDiseaseNames.includes(epicDiseaseName)) {
      displayedName = epicDiseaseName;
      break;  
    }
  }

  return (
    <KaotikaText style={styles.diseaseName}>
      {displayedName}
    </KaotikaText>
  )
}

export default DiseasesCurse;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 20,
    paddingVertical: 50,
    justifyContent: 'space-between', 
    alignItems: 'center',
  },
  topContainer: {
    alignItems: 'center',
  },
  bottomContainer: {
    alignItems: 'center',
  },
  title: {
    fontSize: 58,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  description: {
    fontSize: 30,
    textAlign: 'center',
    marginTop: 20, 
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  diseasesTitle: {
    fontSize: 50,
    textAlign: 'center',
    marginBottom: 10, 
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  diseaseName: {
    fontSize: 34,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
});