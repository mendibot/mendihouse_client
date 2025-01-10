import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { getCurrentRoute } from '../utils/navigationRef';
import { usePlayerData } from './PlayerDataContext';
import { populateDiseases } from '../utils/player';

const socketContext = createContext();

export function useSocket() {
  return useContext(socketContext);
}

export const SocketProvider: React.FC<{ children: ReactNode }> = ({ children }) => {

  const [socket, setSocket] = useState(null);
  const [socketId, setSocketId] = useState(null);
  const { setPlayerData } = usePlayerData() as { setPlayerData: Function }

  useEffect(() => {

    if (socket) {

      socket.on('updatePlayerData', async (data) => {

        const { playerData } = data;

        if (playerData && typeof playerData === 'object') {
          const populatedPlayerData = await populateDiseases(playerData);
          setPlayerData(populatedPlayerData);
          console.log(populatedPlayerData.diseases);
        }
        
      })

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
    <socketContext.Provider value={{ socket, setSocket, socketId, setSocketId }}>
      {children}
    </socketContext.Provider>
  );
};

export default SocketProvider;