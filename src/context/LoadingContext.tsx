import React, { createContext, useState, useContext } from 'react';

const LoadingContext = createContext();

export function useLoading(){
    return useContext(LoadingContext);
}

export const LoadingProvider = ({ children }) => {
    const [loading, setLoading] = useState(false);
    const [loadingMessage, setLoadingMessage] = useState('');

    return (
        <LoadingContext.Provider value={{ loading, setLoading,loadingMessage, setLoadingMessage }}>
            {children}
        </LoadingContext.Provider>
    );
};

export default LoadingProvider;

