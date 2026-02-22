import { apiGet, apiPost, apiPut, apiDelete } from './api'
import type { SucursalResponse, SucursalCreate, SucursalUpdate } from '@/types/api'

export const sucursalesService = {
  listar: () => apiGet<SucursalResponse[]>('/sucursales'),
  obtener: (id: number) => apiGet<SucursalResponse>(`/sucursales/${id}`),
  crear: (data: SucursalCreate) => apiPost<SucursalResponse>('/sucursales', data),
  actualizar: (id: number, data: SucursalUpdate) =>
    apiPut<SucursalResponse>(`/sucursales/${id}`, data),
  eliminar: (id: number) => apiDelete(`/sucursales/${id}`),
}
