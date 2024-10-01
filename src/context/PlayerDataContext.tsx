import React, { createContext, useState, useContext} from "react";
import PlayerData from "../components/PlayerData";

//Create context
const PlayerDataContext = React.createContext();

//Export context
export const usePlayerData = () => {
    return useContext(PlayerDataContext);
  };

//Provider component to wrap around your app
export const PlayerDataProvider = ({children}) => {
    const [playerData, setPlayerData] = useState(null);
    const [role, setRole] = useState(null);
    const [socketId, setSocketId] = useState(null);

    //set playerData and role
    const updatePlayerData = (data) => {
        setPlayerData(data);
        if(data?.role) {
            setRole(data.role);
        }
    };

    return (
        <PlayerDataContext.Provider
            value={{
                playerData,
                setPlayerData,
                role,
                setRole,
                socketId,
                setSocketId,
                updatePlayerData
            }}
        >
            {children}
        </PlayerDataContext.Provider>
    );
};
