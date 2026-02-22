import type { RegistroDetailResponse } from '@/types/api'

import iconEditar from '@/assets/icons/Icon_editar.svg'
import iconEliminar from '@/assets/icons/Icon_eliminar.svg'

interface RegistrosTableProps {
  data: RegistroDetailResponse[]
  onEdit?: (registro: RegistroDetailResponse) => void
  onDelete?: (id: number) => void
  loading?: boolean
}

export function RegistrosTable({ data, onEdit, onDelete, loading }: RegistrosTableProps) {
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
        {data.map((item) => (
          <tr key={item.id}>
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
                >
                  <img src={iconEditar} alt="" aria-hidden />
                </button>
              )}
              {onDelete && (
                <button
                  type="button"
                  className="registros-table__action registros-table__action--delete"
                  onClick={() => onDelete(item.id)}
                  aria-label="Eliminar"
                >
                  <img src={iconEliminar} alt="" aria-hidden />
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
