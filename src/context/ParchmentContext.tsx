// src/context/GlobalContext.js
import React, { createContext, useContext, useState } from 'react';

// Crear el contexto
const ParchmentContext = createContext();

// Proveedor del contexto
export const ParchmentProvider = ({ children }) => {
  const [parchmentStatus, setParchmentStatus] = useState(false);
  const [towerIngredientsStatus, setTowerIngredientsStatus] = useState(false);

  return (
    <ParchmentContext.Provider
      value={{
        parchmentStatus,
        setParchmentStatus,
        towerIngredientsStatus,
        setTowerIngredientsStatus,
      }}
    >
      {children}
    </ParchmentContext.Provider>
  );
};

// Hook para usar el contexto fácilmente
export const useParchmentContext = () => {
  return useContext(ParchmentContext);
};
