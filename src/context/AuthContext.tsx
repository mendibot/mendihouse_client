import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export function useAuth()
{
  return useContext(AuthContext);
}

export const AuthProvider = ({ children }) => {

  const [authUser, setAuthUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // When the value of authUser is changed the value of isLoggedIn adjusts to the corresponding value.
  useEffect(() => { 
    // '!!' is to make sure that the evaluation returns a boolean value.
    setIsLoggedIn(!!(authUser && Object.keys(authUser).length > 0));
  }, [authUser]);

  return (
    <AuthContext.Provider value={{ authUser, setAuthUser, isLoggedIn, setIsLoggedIn }}>
        {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
