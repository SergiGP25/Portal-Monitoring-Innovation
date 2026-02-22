import { apiGet, apiPost, apiPut, apiDelete } from './api'
import type { AspiranteResponse, AspiranteCreate, AspiranteUpdate } from '@/types/api'

export const aspirantesService = {
  listar: () => apiGet<AspiranteResponse[]>('/aspirantes'),
  obtener: (id: number) => apiGet<AspiranteResponse>(`/aspirantes/${id}`),
  crear: (data: AspiranteCreate) => apiPost<AspiranteResponse>('/aspirantes', data),
  actualizar: (id: number, data: AspiranteUpdate) =>
    apiPut<AspiranteResponse>(`/aspirantes/${id}`, data),
  eliminar: (id: number) => apiDelete(`/aspirantes/${id}`),
}
