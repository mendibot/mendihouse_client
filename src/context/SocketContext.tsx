import React, { createContext, useState, useContext, useEffect } from 'react';

const socketContext = createContext();

export function useSocket(){
    return useContext(socketContext);
}

export const SocketProvider = ({ children }) => {

    const [socket, setSocket] = useState(null);
    const [socketId, setSocketId] = useState(null);
  
 
  
    return (
      <socketContext.Provider value={{ socket, setSocket,socketId, setSocketId }}>
          {children}
      </socketContext.Provider>
    );
  };
  
  export default SocketProvider;