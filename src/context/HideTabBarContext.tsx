import React, { createContext, useState, useContext, useEffect } from 'react';

const HideTabBarContext = createContext();

export function useHideTabBar(){
    return useContext(HideTabBarContext);
}

export const HideTabBarProvider = ({ children }) => {
    const [tabBarHidden, setTabBarHidden] = useState(false);

    return (
        <HideTabBarContext.Provider value={{ tabBarHidden, setTabBarHidden }}>
            {children}
        </HideTabBarContext.Provider>
    );
};

export default HideTabBarProvider;

