import styled from "styled-components/native";
import KaotikaText from "./KaotikaText";
import { useNavigation } from "@react-navigation/native";
import { BLUE_BACKGROUND, MAIN_BORDER_COLOR } from "../constants/constants";

interface NavigateButtonProps {
  label: string;
  screenName: string;
  onPress?: () => void; // Optional onPress prop
}

const NavigateButton: React.FC<NavigateButtonProps> = ({ label, screenName, onPress = () => {} }) => {
  const navigation = useNavigation();

  const handleReturnButtonPress = () => {
    onPress(); // Call the additional onPress handler if provided
    navigation.navigate(screenName);
  };

  return (
    <ReturnButton onPress={handleReturnButtonPress}>
      <KaotikaText>{label}</KaotikaText>
    </ReturnButton>
  );
};

const ReturnButton = styled.TouchableOpacity`
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 1;
  background: ${BLUE_BACKGROUND};
  padding: 8px;
  border: 1px solid ${MAIN_BORDER_COLOR};
  border-radius: 4px;
`;

export default NavigateButton;
