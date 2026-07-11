import React, { createContext, useContext, useState } from 'react'

const AuthContext = createContext();

const AuthProvider = ({children}) => {

  const [user, setUser] = useState(null);

  const login = () => {
    setUser({
      name: "Mana",
      email: "mana@gmail.com"
    })
  };

  const logout = () => {
    setUser(null);
  }

  return (
    <AuthContext.Provider
    value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider;

export const useAuth = () => useContext(AuthContext);