import React, { createContext, useState, useEffect } from "react"
import api from "../utils/axiosapi"

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get("/me")
      .then(() => setUser(true))
      .catch(() => setUser(null))
      .finally(() => setLoading(false))
  }, [])

  const logout = async () => {
    try {
      await api.post("/logout")
    } catch (err) {
      // ignore errors during sign out
    } finally {
      setUser(null)
      window.location.href = "/login"
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
