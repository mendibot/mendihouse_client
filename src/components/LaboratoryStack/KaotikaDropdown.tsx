import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import KaotikaText from '../../components/KaotikaText';
import { MAIN_BORDER_COLOR, BLUE_BACKGROUND } from '../../constants/constants.tsx';
import DropDown from 'react-native-dropdown-picker';

export default function KaotikaDropdown({property, value, setValue, items, setItems, dropDownDirection = 'BOTTOM'}) {

    // https://reactnative.dev/docs/animations

	const [open, setOpen] = useState(false);
    const [zIndex, setZIndex] = useState(0);

    const handleOpen = () => {
        setOpen(!open);
        setZIndex(open ? 0 : 1);
    }

	return (
        <View style={[styles.container, { zIndex }]}>
			<KaotikaText style={styles.label}>{property}</KaotikaText>
			<DropDown
				open={open}
				value={value}
				items={items}
				setOpen={handleOpen}
				setValue={setValue}
				setItems={setItems}
				containerStyle={styles.dropdownContainer}
				style={styles.dropdown}
				dropDownContainerStyle={styles.dropdownList}
				textStyle={styles.textStyle}
				placeholder={`Select an ${property}`}
                dropDownDirection={dropDownDirection}
			/>
		</View>
	);
};
  
const styles = StyleSheet.create({
    container: {
        padding: 20,
        position: 'relative',
    },
    label: {
        marginBottom: 10,
        textAlign: 'left',
    },
    dropdownContainer: {
        color: 'white',
    },
    textStyle: {
        fontFamily: 'kaotika-font-bold',
        fontSize: 20,
        color: 'white',
    },
    dropdown: {
        borderWidth: 1,
        borderColor: MAIN_BORDER_COLOR,
        backgroundColor: BLUE_BACKGROUND,
        fontFamily: 'kaotika-font-bold',
        color: 'white',
    },
    dropdownList: {
        borderWidth: 1,
        borderColor: MAIN_BORDER_COLOR,
        backgroundColor: BLUE_BACKGROUND,
        maxHeight: 300, // Without this doesnt show all options (library has a default max-height).
    },
});