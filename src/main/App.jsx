import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import Login from './components/pages/Login'
import Home from './components/pages/Home'
import NotFound from './components/pages/NotFound'
import ProtectedRoute from './components/auth/ProtectedRoute'
import Configuracion from './components/pages/Configuracion'
import Usuarios from './components/pages/Usuarios'
import RegistrosSstmon from './components/pages/SstmonRegistros'
import RegistrosEcoreto from './components/pages/EcoretoRegistros'
import Administrar from './components/pages/Administrar'
import Carta from './components/pages/Carta'
import PuntoVenta from './components/pages/PuntoVenta'
import Pedidos from './components/pages/Pedidos'
import Caja from './components/pages/Caja'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('authToken'))

  const handleLoginSuccess = (token) => {
    setIsAuthenticated(true)
    
  }

  const handleLogout = () => {
    localStorage.removeItem('authToken')
    localStorage.removeItem('userEmail')
    setIsAuthenticated(false)
  }

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Routes>
          {/* Ruta de Landing Page - SSTMON Game */}
          <Route 
            path="/" 
            element={<Login onLoginSuccess={handleLoginSuccess} />} 
          />

          {/* Rutas del Dashboard - Protegidas */}
          <Route 
            path="/dashboard/home" 
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/dashboard/configuracion" 
            element={
              <ProtectedRoute>
                <Configuracion />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/dashboard/usuarios" 
            element={
              <ProtectedRoute>
                <Usuarios />
              </ProtectedRoute>
            } 
          />


          <Route 
            path="/dashboard/sstmon-registros" 
            element={
              <ProtectedRoute>
                <RegistrosSstmon />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/dashboard/springpeligros-registros" 
            element={
              <ProtectedRoute>
                <RegistrosEcoreto />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/dashboard/carta"
            element={
              <ProtectedRoute>
                <Carta />
              </ProtectedRoute>
            }
          />

          <Route 
            path="/dashboard/administrar"
            element={
              <ProtectedRoute>
                <Administrar />
              </ProtectedRoute>
            }
          />

          <Route 
            path="/dashboard/punto-venta"
            element={
              <ProtectedRoute>
                <PuntoVenta />
              </ProtectedRoute>
            }
          />

          <Route 
            path="/dashboard/pedidos"
            element={
              <ProtectedRoute>
                <Pedidos />
              </ProtectedRoute>
            }
          />

          
          <Route 
            path="/dashboard/caja"
            element={
              <ProtectedRoute>
                <Caja />
              </ProtectedRoute>
            }
          />
          
          {/* Ruta 404 - Debe estar al final */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
