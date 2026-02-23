import { useState, useEffect, useCallback } from 'react'
import { RegistroForm } from '@/components/forms'
import { RegistrosTable } from '@/components/tables'
import { registrosService } from '@/services'
import type { RegistroDetailResponse } from '@/types/api'
import { ManagementHeader } from '@/components/layout/ManagementHeader'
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
      <ManagementHeader title="Gestión de Registros" />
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
