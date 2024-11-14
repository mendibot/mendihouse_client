import React, { createContext, useState, useContext, useEffect } from "react";

//Create context
const PlayerDataContext = createContext();

//Export context
export const usePlayerData = () => {
    return useContext(PlayerDataContext);
};

//Provider component to wrap around your app
export const PlayerDataProvider = ({children}) => {

    const [playerData, setPlayerData] = useState(null);

    return (
        <PlayerDataContext.Provider
            value={{
                playerData,
                setPlayerData,
            }}
        >
            {children}
        </PlayerDataContext.Provider>
    );
};
