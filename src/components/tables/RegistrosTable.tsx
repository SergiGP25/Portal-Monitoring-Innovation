import { useState } from 'react'
import type { RegistroDetailResponse } from '@/types/api'

import iconEditar from '@/assets/icons/Icon_editar.svg'
import iconEliminar from '@/assets/icons/Icon_eliminar.svg'
import iconEditarColor from '@/assets/icons/Icon_editar1.svg'
import iconEliminarColor from '@/assets/icons/Icon_eliminar1.svg'

interface RegistrosTableProps {
  data: RegistroDetailResponse[]
  onEdit?: (registro: RegistroDetailResponse) => void
  onDelete?: (id: number) => void
  loading?: boolean
  editingId?: number
}

export function RegistrosTable({ data, onEdit, onDelete, loading, editingId }: RegistrosTableProps) {
  const [deletingId, setDeletingId] = useState<number | null>(null)

  const handleDelete = (id: number) => {
    setDeletingId(id)
    setTimeout(() => {
      onDelete?.(id)
      setDeletingId(null)
    }, 400)
  }

  if (loading) {
    return (
      <div className="registros-table registros-table--loading">
        <p>Cargando registros...</p>
      </div>
    )
  }

  if (data.length === 0) {
    return (
      <div className="registros-table registros-table--empty">
        <p>No hay registros. Crea uno con el formulario.</p>
      </div>
    )
  }

  return (
    <table className="registros-table">
      <thead>
        <tr>
          <th>Marca</th>
          <th>Sucursal</th>
          <th>Aspirante</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item) => {
          const isBeingEdited = editingId === item.id
          const isDeleting = deletingId === item.id

          return (
            <tr key={item.id} className={isDeleting ? 'row-slide-out' : ''}>
              <td>{item.marca_nombre}</td>
              <td>{item.sucursal_nombre}</td>
              <td>{item.aspirante_nombre}</td>
              <td className="registros-table__actions">
                {onEdit && (
                  <button
                    type="button"
                    className="registros-table__action registros-table__action--edit"
                    onClick={() => onEdit(item)}
                    aria-label="Editar"
                    disabled={editingId !== undefined}
                  >
                    <img
                      src={isBeingEdited ? iconEditarColor : iconEditar}
                      alt=""
                      aria-hidden
                    />
                  </button>
                )}
                {onDelete && (
                  <button
                    type="button"
                    className="registros-table__action registros-table__action--delete"
                    onClick={() => handleDelete(item.id)}
                    aria-label="Eliminar"
                    disabled={editingId !== undefined || isDeleting}
                  >
                    <img
                      src={isBeingEdited ? iconEliminarColor : iconEliminar}
                      alt=""
                      aria-hidden
                    />
                  </button>
                )}
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}
