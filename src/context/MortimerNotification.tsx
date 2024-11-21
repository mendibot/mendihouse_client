// src/context/GlobalContext.js
import React, { createContext, useContext, useState } from 'react';

// Crear el contexto
const MortimerNotificationContext = createContext();

// Proveedor del contexto
export const MortimerNotificationProvider = ({ children }) => {
  const [mortimerNotification, setMortimerNotification] = useState(false);
  const [enterHallMortimer, setEnterHallMortimer] = useState(false);

  return (
    <MortimerNotificationContext.Provider
      value={{
        mortimerNotification ,
        setMortimerNotification,
        enterHallMortimer,
        setEnterHallMortimer
      }}
    >
      {children}
    </MortimerNotificationContext.Provider>
  );
};

// Hook para usar el contexto fácilmente
export const useMortimerNotificationContext = () => {
  return useContext(MortimerNotificationContext);
};