import React, { createContext, useState, useContext } from "react";

//Create context
const ArtefatsContext = createContext();

//Export context
export const useArtefats = () => {
    return useContext(ArtefatsContext);
};

//Provider component to wrap around your app
export const ArtefactsProvider = ({children}) => {
    const [artefacts, setArtefacts] = useState(null);
    const [allArtefactsCollected, setAllArtefactsCollected] = useState(false);

    //set playerData and role
    const updateArtefacts = (data) => {
        setArtefacts(data);
    };

    return (
        <ArtefatsContext.Provider
            value={{
                artefacts,
                setArtefacts,
                updateArtefacts,
                allArtefactsCollected
            }}
        >
            {children}
        </ArtefatsContext.Provider>
    );
};
