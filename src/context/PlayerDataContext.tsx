import React, { createContext, useState, useContext } from "react";

//Create context
const PlayerDataContext = createContext();

//Export context
export const usePlayerData = () => {
    return useContext(PlayerDataContext);
};

//Provider component to wrap around your app
export const PlayerDataProvider = ({children}) => {

    const [playerData, setPlayerData] = useState(null);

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
            }}
        >
            {children}
        </PlayerDataContext.Provider>
    );
};
