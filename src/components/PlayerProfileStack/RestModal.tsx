import FadeInView from '../../animations/FadeInView.tsx';
import styled from 'styled-components/native';
import KaotikaText from '../KaotikaText.tsx';
import { MAIN_BORDER_COLOR, BLUE_BACKGROUND } from '../../constants/constants.tsx';
import { usePlayerData } from '../../context/PlayerDataContext.tsx';
import { Player } from '../../interfaces/Player.ts';
import { scale, verticalScale } from '../../utils/scaling.tsx';
import { useState } from 'react';
import { SERVER_URL } from '@env';
import { ActivityIndicator, ToastAndroid } from 'react-native';
import { populateDiseases } from '../../utils/player.tsx';

interface DiseasesModalProps {
  setModalShown: Function
}

const RestModal: React.FC<DiseasesModalProps> = ({setModalShown}) => {

  const { playerData, setPlayerData } = usePlayerData() as {playerData: Player, setPlayerData: Function };
	const [loading, setLoading] = useState<boolean>(false);

	const handleRest = async () => {

		try {

      setLoading(true);

      console.log(`${playerData.nickname} is taking a rest.`)
      
      const reponse = await fetch(`${SERVER_URL}/api/players/rest`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({email: playerData.email}),
      });

      // Parse response
      const reponseJson = await reponse.json();

      if (reponseJson.status === "OK") { 

        let {restedPlayer} = reponseJson as {restedPlayer: Player};
        restedPlayer = await populateDiseases(restedPlayer);
				setPlayerData(restedPlayer);
 
        ToastAndroid.show(`You resistence has been set to 100`, ToastAndroid.LONG);
      }

      if (reponseJson.status === "FAILED") {
        ToastAndroid.show(reponseJson.message, ToastAndroid.LONG);
      }

    } catch (error) {   
      if (error instanceof Error) {      
        ToastAndroid.show(error.message, ToastAndroid.LONG);
      }
    } finally {
      setLoading(false);
			setModalShown(false);
    }
	}


  return (
    
    <ModalBackground>
			<FadeInView style={{width: '80%'}}>
				
				<ModalContainer>

					<KaotikaText fontSize={45} style={{paddingTop: verticalScale(10)}}>Take a rest</KaotikaText>
					<KaotikaText fontSize={28} style={{padding: verticalScale(20)}} color='darkgray'>You are a little tired. Why don't you take a rest to gain resistence?</KaotikaText>

					<ButtonContainer>

						{loading ? 
             (<ActivityIndicator size="large" color="goldenrod" />)
              :
              (<> 
                <Button text={"Close"} onPress={() => setModalShown(false)} />
								<Button text={"Rest"} onPress={() => handleRest()} />
              </>)
            }
						
					</ButtonContainer>

				</ModalContainer>
					
			</FadeInView>
	</ModalBackground> 
  )
}

const Button: React.FC<{text: string, onPress: Function}> = ({text, onPress}) => {
	return (
		<CustomButton onPress={() => onPress()}>
			<ButtonText>{text}</ButtonText>
		</CustomButton>
	);
}

// --------------------------------- //
// -----   STYLED COMPONENTS   ----- //
// --------------------------------- //


const ModalBackground = styled.View`
	background: rgba(0,0,0,0.7);
	position:absolute;
	top: 0px;
	left: 0px;
	width: 100%;
	height: 100%;
	z-index: 1;
	justify-content:center;
	align-items:center;
`

const ModalContainer = styled.View`
	background: ${BLUE_BACKGROUND};
	border: 1px solid ${MAIN_BORDER_COLOR};
	border-radius: 5px;
	justify-content:center;
	align-items:center;
`
const ButtonContainer = styled.View`
	justify-content: center;
	gap: ${scale(30)}px;
	flex-direction: row;
	margin-bottom: ${verticalScale(20)}px;
	position: relative;
`

const CustomButton = styled.TouchableOpacity`
	background: ${MAIN_BORDER_COLOR};
	justify-content:center;
	padding: 2%;
	border-radius: 5px;
`
const ButtonText = styled.Text`
	font-family: kaotika-font-bold;
	font-size: ${verticalScale(25)}px;   
	color: ${BLUE_BACKGROUND};
`


export default RestModal;