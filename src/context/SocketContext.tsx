import React, { createContext, useState, useContext, useEffect } from 'react';
import { getCurrentRoute } from '../utils/navigationRef';

const socketContext = createContext();

export function useSocket(){
  return useContext(socketContext);
}

export const SocketProvider = ({ children }) => {

  const [socket, setSocket] = useState(null);
  const [socketId, setSocketId] = useState(null);
  
  useEffect(() => {
    
    if (socket) {

      // -- Get the current player screen -- //
      socket.on('playerScreen', (data, callback) => {
        console.log("Event 'playerScreen' received.");

        const currentRoute = getCurrentRoute();
        let success = !!(currentRoute); 

        // Prepare response
        const response = {
          success: success,
          data: {
            route: currentRoute,
          }
        };

        // Send current page name to server.
        callback(response);
      });

    }
  }, [socket]);

  return (
    <socketContext.Provider value={{ socket, setSocket,socketId, setSocketId }}>
        {children}
    </socketContext.Provider>
  );
};
  
export default SocketProvider;