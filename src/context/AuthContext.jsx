"use client"

import { createContext, useContext, useEffect, useMemo, useState } from "react"
import { api } from "../api"

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(() => localStorage.getItem("token") || "")

  useEffect(() => {
    if (token) {
      api.setToken(token)
      // Try fetching current user, ignore errors
      api
        .me()
        .then((res) => setUser(res?.user || null))
        .catch(() => setUser(null))
    } else {
      api.setToken("")
      setUser(null)
    }
  }, [token])

  const value = useMemo(
    () => ({
      user,
      token,
      login: async (email, password) => {
        const res = await api.login(email, password)
        localStorage.setItem("token", res.token)
        setToken(res.token)
        setUser(res.user)
        return res
      },
      signup: async (name, email, password) => {
        const res = await api.signup(name, email, password)
        localStorage.setItem("token", res.token)
        setToken(res.token)
        setUser(res.user)
        return res
      },
      logout: () => {
        localStorage.removeItem("token")
        setToken("")
        setUser(null)
      },
    }),
    [user, token],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
