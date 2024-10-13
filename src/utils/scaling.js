import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');
const guidelineBaseWidth = 375; // Based on a standard iPhone screen size

const scale = size => (width / guidelineBaseWidth) * size;

export { scale };