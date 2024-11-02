// src/context/GlobalContext.js
import React, { createContext, useContext, useState } from 'react';

// Crear el contexto
const GlobalContext = createContext();

// Proveedor del contexto
export const GlobalProvider = ({ children }) => {
  const [parchmentStatus, setParchmentStatus] = useState(true);
  const [towerIngredientsStatus, setTowerIngredientsStatus] = useState(true);

  return (
    <GlobalContext.Provider
      value={{
        parchmentStatus,
        setParchmentStatus,
        towerIngredientsStatus,
        setTowerIngredientsStatus,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

// Hook para usar el contexto fácilmente
export const useGlobalContext = () => {
  return useContext(GlobalContext);
};
