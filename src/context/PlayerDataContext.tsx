import React, { createContext, useState, useContext } from "react";

//Create context
const PlayerDataContext = createContext();

//Export context
export const usePlayerData = () => {
    return useContext(PlayerDataContext);
};

//Provider component to wrap around your app
export const PlayerDataProvider = ({children}) => {

    const [playerData, setPlayerData] = useState({
        parchment: false,
        parchment_ingredients: false,
    });

     // Función para actualizar `parchment`
     const updateParchmentStatus = (status) => {
        setPlayerData((prevData) => ({
            ...prevData,
            parchment: status,
        }));
    };

    // Función para actualizar `tower_ingredients`
    const updateParchmentIngredientsStatus = (status) => {
        setPlayerData((prevData) => ({
            ...prevData,
            tower_ingredients: status,
        }));
    };

    //set playerData and role
    const updatePlayerData = (data) => {
        setPlayerData(data);
    };

    return (
        <PlayerDataContext.Provider
            value={{
                playerData,
                setPlayerData,
                updatePlayerData,
                updateParchmentStatus,
                updateParchmentIngredientsStatus
            }}
        >
            {children}
        </PlayerDataContext.Provider>
    );
};
