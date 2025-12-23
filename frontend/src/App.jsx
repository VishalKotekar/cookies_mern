import { BrowserRouter, Routes, Route } from "react-router-dom"
import { useContext } from "react"
import { AuthProvider, AuthContext } from "./context/authcontext"
import ProtectedRoute from "./context/ProtectedRoute"
import Login from "./Login"

const Home = () => {
  const { logout } = useContext(AuthContext)
  return (
    <div style={{ padding: 24 }}>
      <h1>Home</h1>
      <button onClick={logout} style={{ padding: "8px 12px", marginTop: 12 }}>
        Sign Out
      </button>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Home />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
