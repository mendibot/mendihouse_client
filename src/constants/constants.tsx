// -- App Style -- // 
export const MAIN_BORDER_COLOR = "rgb(205 168 130)";
export const BLUE_BACKGROUND = "#232428";

// -- Responsive Desing -- //
import { Dimensions } from "react-native";
const {width, height} = Dimensions.get('window')

export const WIDTH	 = width;
export const HEIGHT	 = height;

// -- Potion Creation Ingredients wheel -- // 
export const ITEM_WIDTH = width / 2.8;
export const SPACING = 9.5;
export const ITEM_SIZE = ITEM_WIDTH + SPACING;
export const SPACER_ITEM_SIZE = (width - ITEM_SIZE)/2

export const SELECTED_INGREDIENT_WIDTH = width / 4.5;


// -- Item Slot -- // 
export const CONTAINER_TYPES = {
	"info": "info",
	"square": "square",
	"circle": "circle",
	"potion": "potion"
}