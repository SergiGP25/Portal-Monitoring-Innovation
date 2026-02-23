/**
 * MonitoringPage - Vista principal de monitoreo
 * Formulario de entrada + Tabla de registros conectada a la API
 */

import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { RegistroForm } from '@/components/forms'
import { RegistrosTable } from '@/components/tables'
import { registrosService } from '@/services'
import type { RegistroDetailResponse } from '@/types/api'
import logo from '@/assets/images/Imagologo_motion.svg'
import { ManagementFooter } from '@/components/layout/ManagementFooter'

export function MonitoringPage() {
  const [registros, setRegistros] = useState<RegistroDetailResponse[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [editingRegistro, setEditingRegistro] = useState<RegistroDetailResponse | null>(null)

  const fetchRegistros = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await registrosService.listar()
      setRegistros(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar registros')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchRegistros()
  }, [fetchRegistros])

  async function handleDelete(id: number) {
    try {
      await registrosService.eliminar(id)
      await fetchRegistros()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al eliminar')
    }
  }

  async function handleEdit(registro: RegistroDetailResponse) {
    setEditingRegistro(registro)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleCancelEdit() {
    setEditingRegistro(null)
  }

  const handleFormSuccess = () => {
    setEditingRegistro(null)
    fetchRegistros()
  }

  return (
    <div className="monitoring-page-wrapper">
      <header className="monitoring-header">
        <Link to="/" className="monitoring-header__logo">
          <img src={logo} alt="Monitoring Innovation" />
        </Link>
        <h2 className="monitoring-header__title">Gestión de Registros</h2>
        <nav className="monitoring-header__nav">
          <Link to="/monitoring" className="monitoring-header__nav-link monitoring-header__nav-link--active">Registros</Link>
          <Link to="/marcas" className="monitoring-header__nav-link">Marcas</Link>
          <Link to="/sucursales" className="monitoring-header__nav-link">Sucursales</Link>
          <Link to="/aspirantes" className="monitoring-header__nav-link">Aspirantes</Link>
        </nav>
      </header>
      <div className="monitoring-page">
        <aside className="monitoring-page__form">
          <RegistroForm
            onSuccess={handleFormSuccess}
            onCancel={handleCancelEdit}
            initialData={editingRegistro ?? undefined}
          />
        </aside>
        <section className="monitoring-page__table">
          {error && <p className="monitoring-page__error">{error}</p>}
          <RegistrosTable
            data={registros}
            onEdit={handleEdit}
            onDelete={handleDelete}
            loading={loading}
            editingId={editingRegistro?.id}
          />
        </section>
      </div>
      <ManagementFooter />
    </div>
  )
}
