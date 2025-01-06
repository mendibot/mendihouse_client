import FadeInView from '../animations/FadeInView.tsx';
import styled from 'styled-components/native';
import KaotikaText from './KaotikaText.tsx';
import { MAIN_BORDER_COLOR, BLUE_BACKGROUND } from '../constants/constants.tsx';
import { scale } from '../utils/scaling.tsx';
import { ActivityIndicator } from 'react-native';
import { ReactNode } from 'react';

interface ConfirmationModalProps {
	children: ReactNode,
  setModalShown: Function,
  confirmFunction: Function,
  rejectFunction: Function,
	loading?: boolean
}

interface ButtonProps {
  text: string, 
  onPress: Function, 
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({children, setModalShown, confirmFunction, rejectFunction, loading }) => {
 
  return (
    
    <ModalBackground style={{zIndex: 5}}>

			<FadeInView style={{flex:1, justifyContent: 'center', width: '80%'}}>
				
        <ModalContainer>

          {children}
          {/* <KaotikaText fontSize={30} style={{paddingTop: 10}}>{label}</KaotikaText> */}
         
          <ButtonContainer>  
            
						{loading ? 
             (<ActivityIndicator size="large" color={MAIN_BORDER_COLOR} />)
              :
              (<> 
								<Button text={"No"} onPress={() => {rejectFunction(); setModalShown(false);}} />
								<Button text={"Yes"} onPress={() => {confirmFunction(); setModalShown(false);}} />
              </>)
            }

          </ButtonContainer>

        </ModalContainer>

			</FadeInView>

	</ModalBackground> 
  )
}

const Button: React.FC<ButtonProps> = ({text, onPress}) => {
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
	z-index: 2;
	justify-content:center;
	align-items:center;
`

const ModalContainer = styled.View`
	background: ${BLUE_BACKGROUND};
	border: 1px solid ${MAIN_BORDER_COLOR};
	border-radius: 5px;
  padding: 10px;
  justify-content:center;
  align-items:center;
  gap: ${scale(20)}px;
`
const ButtonContainer = styled.View`
	justify-content: center;
	flex-direction: row;
	margin-top: 20px;
	margin-bottom: 20px;
  gap: 20px;
`

const CustomButton = styled.TouchableOpacity`
	background: ${MAIN_BORDER_COLOR};
	justify-content:center;
	padding: 2%;
	border-radius: 5px;
`
const ButtonText = styled.Text`
	font-family: kaotika-font-bold;
	font-size: 25px;
`

export default ConfirmationModal;