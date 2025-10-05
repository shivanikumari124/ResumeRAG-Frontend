"use client"

import { NavLink } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

export default function Navbar() {
  const { user, logout } = useAuth()
  return (
    <header style={{ borderBottom: "1px solid #1f2937", background: "rgba(0,0,0,0.2)" }}>
      <div className="container row" style={{ justifyContent: "space-between", padding: "12px 16px" }}>
        <NavLink to="/" style={{ fontWeight: 800, letterSpacing: 0.5 }}>
          <span style={{ color: "var(--color-primary)" }}>Resume</span>RAG
        </NavLink>
        <nav className="row" style={{ gap: 12 }}>
          <NavLink to="/upload" className="button ghost">
            Upload Resume
          </NavLink>
          <NavLink to="/match" className="button">
            Job Match
          </NavLink>
          {!user ? (
            <>
              <NavLink to="/login" className="button ghost">
                Login
              </NavLink>
              <NavLink to="/signup" className="button">
                Sign up
              </NavLink>
            </>
          ) : (
            <div className="row" style={{ gap: 8, alignItems: "center" }}>
              <span style={{ opacity: 0.8 }}>{user.name || user.email}</span>
              <button className="button ghost" onClick={logout}>
                Logout
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}
