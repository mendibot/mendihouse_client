// src/context/AngeloCatchContext.js
import React, { createContext, useContext, useState } from 'react';

// Create the context
const AngeloCatchContext = createContext();

// Provider for the context
export const AngeloCatchProvider = ({ children }) => {
  const [isAngeloCaught, setIsAngeloCaught] = useState(false);
  const [catchAttemptInProgress, setCatchAttemptInProgress] = useState(false);

  return (
    <AngeloCatchContext.Provider
      value={{
        isAngeloCaught,
        setIsAngeloCaught,
        catchAttemptInProgress,
        setCatchAttemptInProgress,
      }}
    >
      {children}
    </AngeloCatchContext.Provider>
  );
};

// Hook to easily use the context
export const useAngeloCatchContext = () => {
  return useContext(AngeloCatchContext);
};
