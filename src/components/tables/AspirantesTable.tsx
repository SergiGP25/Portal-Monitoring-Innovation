import type { RegistroDetailResponse } from '@/types/api'

interface AspirantesTableProps {
  data: Array<{ id: string; marca: string; sucursal: string; aspirante: string } | RegistroDetailResponse>
  onEdit?: (id: string) => void
  onDelete?: (id: string) => void
}

export function AspirantesTable({ data, onEdit, onDelete }: AspirantesTableProps) {
  return (
    <table className="aspirantes-table">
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
            <td>{'marca_nombre' in item ? item.marca_nombre : item.marca}</td>
            <td>{'sucursal_nombre' in item ? item.sucursal_nombre : item.sucursal}</td>
            <td>{'aspirante_nombre' in item ? item.aspirante_nombre : item.aspirante}</td>
            <td className="aspirantes-table__actions">
              {onEdit && (
                <button type="button" onClick={() => onEdit(String((item as { id: string | number }).id))} aria-label="Editar">
                  ✓
                </button>
              )}
              {onDelete && (
                <button type="button" onClick={() => onDelete(String((item as { id: string | number }).id))} aria-label="Eliminar">
                  −
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
