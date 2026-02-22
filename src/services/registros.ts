import { apiGet, apiPost, apiPut, apiDelete } from './api'
import type {
  RegistroResponse,
  RegistroDetailResponse,
  RegistroCreate,
  RegistroUpdate,
} from '@/types/api'

export const registrosService = {
  listar: () => apiGet<RegistroDetailResponse[]>('/registros'),
  obtener: (id: number) => apiGet<RegistroDetailResponse>(`/registros/${id}`),
  crear: (data: RegistroCreate) => apiPost<RegistroResponse>('/registros', data),
  actualizar: (id: number, data: RegistroUpdate) =>
    apiPut<RegistroResponse>(`/registros/${id}`, data),
  eliminar: (id: number) => apiDelete(`/registros/${id}`),
}
