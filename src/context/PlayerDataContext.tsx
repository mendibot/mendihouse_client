import React, { createContext, useState, useContext, ReactNode, Dispatch, SetStateAction } from "react";
import { Player } from "../interfaces/Player";

//Create context

interface PlayerDataContextProps {
    playerData: Player | undefined;
    setPlayerData: Dispatch<SetStateAction<Player | undefined>>;
  }

const PlayerDataContext = createContext<PlayerDataContextProps|undefined>(undefined);

//Export context
export const usePlayerData = () => {
    return useContext(PlayerDataContext);
};

//Provider component to wrap around your app
export const PlayerDataProvider: React.FC<{children: ReactNode}> = ({children}) => {

    const [playerData, setPlayerData] = useState<Player|undefined>(undefined);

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
