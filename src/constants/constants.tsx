export const CONTAINER_TYPES = {
	"info": "info",
	"square": "square",
	"circle": "circle",
	"potion": "potion"
}

export const MAIN_BORDER_COLOR = "rgb(205 168 130)";
export const BLUE_BACKGROUND = "#232428";

import { Dimensions } from "react-native";
const {width, height} = Dimensions.get('window')
export const TOP = height * 0.20
export const SPACING = 10
export const ITEM_SIZE = width * 0.75
export const SPACER_ITEM_SIZE = (width - ITEM_SIZE)/2
export const BACKDROP_HEIGHT = height * 0.65
export const WIDTH = width
