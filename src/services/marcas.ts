import { apiGet, apiPost, apiPut, apiDelete } from './api'
import type { MarcaResponse, MarcaCreate, MarcaUpdate } from '@/types/api'

export const marcasService = {
  listar: () => apiGet<MarcaResponse[]>('/marcas'),
  obtener: (id: number) => apiGet<MarcaResponse>(`/marcas/${id}`),
  crear: (data: MarcaCreate) => apiPost<MarcaResponse>('/marcas', data),
  actualizar: (id: number, data: MarcaUpdate) => apiPut<MarcaResponse>(`/marcas/${id}`, data),
  eliminar: (id: number) => apiDelete(`/marcas/${id}`),
}
