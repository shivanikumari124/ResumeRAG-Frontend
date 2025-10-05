import { Routes, Route, NavLink } from "react-router-dom"
import Home from "./pages/Home.jsx"
import Upload from "./pages/Upload.jsx"
import Match from "./pages/Match.jsx"
import Navbar from "./components/Navbar.jsx"
import { AuthProvider } from "./context/AuthContext.jsx"
import Login from "./pages/Login.jsx"
import Signup from "./pages/Signup.jsx"
import PrivateRoute from "./components/PrivateRoute.jsx"

export default function App() {
  return (
    <AuthProvider>
      <div>
        <Navbar />
        <main className="container" style={{ paddingTop: 24 }}>
          <Routes>
            <Route
              path="/"
              element={
                <PrivateRoute>
                  <Home />
                </PrivateRoute>
              }
            />
            <Route
              path="/upload"
              element={
                <PrivateRoute>
                  <Upload />
                </PrivateRoute>
              }
            />
            <Route
              path="/match"
              element={
                <PrivateRoute>
                  <Match />
                </PrivateRoute>
              }
            />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Routes>
        </main>
        <footer className="container" style={{ opacity: 0.6, paddingBottom: 24 }}>
          <hr style={{ borderColor: "#1f2937", margin: "24px 0" }} />
          <div className="row" style={{ justifyContent: "space-between" }}>
            <div>ResumeRAG © {new Date().getFullYear()}</div>
            <div className="row" style={{ gap: 16 }}>
              <NavLink to="/" className="ghost button">
                Home
              </NavLink>
              <NavLink to="/upload" className="ghost button">
                Upload
              </NavLink>
              <NavLink to="/match" className="ghost button">
                Match
              </NavLink>
            </div>
          </div>
        </footer>
      </div>
    </AuthProvider>
  )
}
