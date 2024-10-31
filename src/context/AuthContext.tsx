import React, { createContext, useState, useContext, useEffect } from 'react';
import auth from '@react-native-firebase/auth';

const AuthContext = createContext();

export function useAuth()
{
  return useContext(AuthContext);
}

export const AuthProvider = ({ children }) => {

  const [authUser, setAuthUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Listener for changes in the state of authentication
    const subscriber = auth().onAuthStateChanged((user) => {
      setAuthUser(user);
      setIsLoggedIn(!!user);
    });

    // Clean the listener when de component is unnoumnted
    return subscriber;
  }, []);

  return (
    <AuthContext.Provider value={{ authUser, setAuthUser, isLoggedIn, setIsLoggedIn }}>
        {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;