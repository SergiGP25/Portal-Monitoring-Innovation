/**
 * Tipos generados desde OpenAPI - Sistema de Registros
 */

export interface MarcaResponse {
  id: number
  nombre: string
  created_at?: string | null
}

export interface MarcaCreate {
  nombre: string
}

export interface MarcaUpdate {
  nombre: string
}

export interface SucursalResponse {
  id: number
  nombre: string
  created_at?: string | null
}

export interface SucursalCreate {
  nombre: string
}

export interface SucursalUpdate {
  nombre: string
}

export interface AspiranteResponse {
  id: number
  nombre_completo: string
  created_at?: string | null
}

export interface AspiranteCreate {
  nombre_completo: string
}

export interface AspiranteUpdate {
  nombre_completo: string
}

export interface RegistroResponse {
  id: number
  marca_id: number
  sucursal_id: number
  aspirante_id: number
  created_at?: string | null
  updated_at?: string | null
}

export interface RegistroDetailResponse {
  id: number
  marca_id: number
  sucursal_id: number
  aspirante_id: number
  marca_nombre: string
  sucursal_nombre: string
  aspirante_nombre: string
  created_at?: string | null
  updated_at?: string | null
}

export interface RegistroCreate {
  marca_id: number
  sucursal_id: number
  aspirante_id: number
}

export interface RegistroUpdate {
  marca_id: number
  sucursal_id: number
  aspirante_id: number
}

export interface ValidationError {
  loc: (string | number)[]
  msg: string
  type: string
  input?: unknown
  ctx?: Record<string, unknown>
}

export interface HTTPValidationError {
  detail?: ValidationError[]
}
