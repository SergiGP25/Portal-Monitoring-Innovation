import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { WelcomePage } from '@/pages/WelcomePage'
import { LoginPage } from '@/pages/LoginPage'
import { RegisterPage } from '@/pages/RegisterPage'
import { MonitoringPage } from '@/pages/MonitoringPage'
import { MarcasPage } from '@/pages/MarcasPage'
import { SucursalesPage } from '@/pages/SucursalesPage'
import { AspirantesPage } from '@/pages/AspirantesPage'
import { authService } from '@/services/auth'

/**
 * Componente para proteger rutas que requieren autenticación
 */
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  if (!authService.isLoggedIn()) {
    return <Navigate to="/login" replace />
  }
  return <>{children}</>
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route path="/monitoring" element={
          <ProtectedRoute>
            <MonitoringPage />
          </ProtectedRoute>
        } />
        <Route path="/marcas" element={
          <ProtectedRoute>
            <MarcasPage />
          </ProtectedRoute>
        } />
        <Route path="/sucursales" element={
          <ProtectedRoute>
            <SucursalesPage />
          </ProtectedRoute>
        } />
        <Route path="/aspirantes" element={
          <ProtectedRoute>
            <AspirantesPage />
          </ProtectedRoute>
        } />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
