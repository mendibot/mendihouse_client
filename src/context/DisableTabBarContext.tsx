import React, { createContext, useState, useContext, useEffect } from 'react';

const DisableTabBarContext = createContext();

export function useDisableTabBar(){
    return useContext(DisableTabBarContext);
}

export const HideTabBarProvider = ({ children }) => {
    const [tabBarDisabled, setTabBarDisabled] = useState(false);

    return (
        <DisableTabBarContext.Provider value={{ tabBarDisabled, setTabBarDisabled }}>
            {children}
        </DisableTabBarContext.Provider>
    );
};

export default HideTabBarProvider;

