import React from 'react'
import { createContext, useState, useContext } from "react"


export const AuthContext = createContext()


const AuthProvider = ({children}) => {

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

  const login = (data) => {
    setUser(data);

    localStorage.setItem("user", JSON.stringify(data));
    localStorage.setItem("token", data.accessToken)
  }

  const logout = () => {
    setUser(null);

    localStorage.removeItem("user");
    localStorage.removeItem("token");
  }

  return (
    <AuthContext.Provider value={{user, login, logout}}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider

export const useAuth = () => {
  return useContext(AuthContext);
} 