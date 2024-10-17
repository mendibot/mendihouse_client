// -- App Style -- // 
export const MAIN_BORDER_COLOR = "rgb(205 168 130)";
export const BLUE_BACKGROUND = "#232428";

// -- Responsive Desing -- //
import { Dimensions } from "react-native";
const {width, height} = Dimensions.get('window')

// -- Potion Creation Ingredients wheel -- // 
export const TOP = height * 0.20
export const ITEM_WIDTH = width / 3.2;
export const SPACING = 9.5
export const ITEM_SIZE = ITEM_WIDTH + SPACING;
export const SPACER_ITEM_SIZE = (width - ITEM_SIZE)/2
export const BACKDROP_HEIGHT = height * 0.65
export const WIDTH = width
export const SQUARE_ITEM_SIZE = ITEM_SIZE; // Use the same size for consistency


// -- Item Slot -- // 
export const CONTAINER_TYPES = {
	"info": "info",
	"square": "square",
	"circle": "circle",
	"potion": "potion"
}