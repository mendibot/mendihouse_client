import React, { createContext, useState, useContext, useEffect} from "react";
import { useNavigation } from "@react-navigation/native";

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
    const [isInside, setIsInside] = useState(false);

    //set playerData and role
    const updatePlayerData = (data) => {
        setPlayerData(data);
        if(data?.role) {
            setRole(data.role);
        }
    };

    const navigation = useNavigation();

    // -- Manage isInside value change -- //
    // useEffect(() => {

    //     // // If PlayerData has no attribute is inside get out useEffect.
    //     if (playerData?.isInside === undefined) {return}

        
    //     // If the player isInside value turn true and is not currently on home LaboratoryScreen, redirect to it.
    //     if (playerData.isInside && navigation.getCurrentRoute()?.name !== 'LaboratoryScreen')
    //     {
    //         navigation.reset({
    //             index: 0,
    //             routes: [{ name: 'LaboratoryScreen', /* params */ }],
    //           });
    //     }
            
    //     // If the player isInside value turn false and is currently on Laboratory page, redirect to home.
    //     if (!playerData.isInside && navigation.getCurrentRoute()?.name === 'LaboratoryScreen') {
    //         navigation.reset({
    //             index: 1,
    //             routes: [{ name: 'HomeStack' /* params */ }],
    //         });
    //     }

    // }, [playerData?.isInside]);

    return (
        <PlayerDataContext.Provider
            value={{
                playerData,
                setPlayerData,
                role,
                setRole,
                socketId,
                setSocketId,
                updatePlayerData,
                isInside,
                setIsInside
            }}
        >
            {children}
        </PlayerDataContext.Provider>
    );
};
