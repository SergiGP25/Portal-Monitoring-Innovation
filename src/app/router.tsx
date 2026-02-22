/**
 * Router - Configuración de rutas de la aplicación
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { WelcomePage } from '@/pages/WelcomePage'
import { MonitoringPage } from '@/pages/MonitoringPage'
import { MarcasPage } from '@/pages/MarcasPage'
import { SucursalesPage } from '@/pages/SucursalesPage'
import { AspirantesPage } from '@/pages/AspirantesPage'

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/monitoring" element={<MonitoringPage />} />
        <Route path="/marcas" element={<MarcasPage />} />
        <Route path="/sucursales" element={<SucursalesPage />} />
        <Route path="/aspirantes" element={<AspirantesPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
