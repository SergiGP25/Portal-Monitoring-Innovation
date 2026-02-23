/**
 * RegistroForm - Formulario para crear registros
 * Marca, Sucursal, Aspirante
 * Crea entidades si no existen o usa las existentes
 */

import { useState, useEffect } from 'react'
import { marcasService, sucursalesService, aspirantesService, registrosService } from '@/services'
import { ApiError } from '@/services'
import type { MarcaResponse, AspiranteResponse, RegistroDetailResponse } from '@/types/api'

import iconVehiculoColor from '@/assets/icons/Icon_vehiculo1.svg'
import iconUbicacionColor from '@/assets/icons/Icon_puntoubicacion1.svg'
import iconPersonaColor from '@/assets/icons/Icon_persona1.svg'
import iconVehiculo from '@/assets/icons/Icon_vehiculo.svg'
import iconUbicacion from '@/assets/icons/Icon_puntoubicacion.svg'
import iconPersona from '@/assets/icons/Icon_persona.svg'
import iconCrear from '@/assets/icons/Icon_crear.svg'
import iconCancelar from '@/assets/icons/Icon_cancelar.svg'
import iconConfirmar from '@/assets/icons/Icon_confirmar.svg'

interface RegistroFormProps {
  onSuccess?: () => void
  onCancel?: () => void
  initialData?: RegistroDetailResponse
}

export function RegistroForm({ onSuccess, onCancel, initialData }: RegistroFormProps) {
  const [marca, setMarca] = useState('')
  const [sucursal, setSucursal] = useState('')
  const [aspirante, setAspirante] = useState('')

  const [marcas, setMarcas] = useState<MarcaResponse[]>([])
  const [sucursales, setSucursales] = useState<MarcaResponse[]>([]) // Note: using MarcaResponse as generic for naming consistency if SucursalResponse matches
  const [aspirantes, setAspirantes] = useState<AspiranteResponse[]>([])

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isCreating, setIsCreating] = useState(false)

  const isActive = isCreating || !!initialData

  useEffect(() => {
    Promise.all([
      marcasService.listar(),
      sucursalesService.listar(),
      aspirantesService.listar(),
    ])
      .then(([m, s, a]) => {
        setMarcas(m)
        setSucursales(s)
        setAspirantes(a)
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Error al cargar datos'))
  }, [])

  useEffect(() => {
    if (initialData) {
      setMarca(initialData.marca_nombre)
      setSucursal(initialData.sucursal_nombre)
      setAspirante(initialData.aspirante_nombre)
    } else {
      setMarca('')
      setSucursal('')
      setAspirante('')
    }
  }, [initialData])

  async function findOrCreateMarca(nombre: string): Promise<number> {
    const trimmed = nombre.trim()
    if (!trimmed) throw new Error('Marca es requerida')
    const existing = marcas.find((m) => m.nombre.toLowerCase() === trimmed.toLowerCase())
    if (existing) return existing.id
    const created = await marcasService.crear({ nombre: trimmed })
    return created.id
  }

  async function findOrCreateSucursal(nombre: string): Promise<number> {
    const trimmed = nombre.trim()
    if (!trimmed) throw new Error('Sucursal es requerida')
    const existing = sucursales.find((s) => s.nombre.toLowerCase() === trimmed.toLowerCase())
    if (existing) return existing.id
    const created = await sucursalesService.crear({ nombre: trimmed })
    return created.id
  }

  async function findOrCreateAspirante(nombre: string): Promise<number> {
    const trimmed = nombre.trim()
    if (!trimmed) throw new Error('Aspirante es requerido')
    const existing = aspirantes.find((a) => a.nombre_completo.toLowerCase() === trimmed.toLowerCase())
    if (existing) return existing.id
    const created = await aspirantesService.crear({ nombre_completo: trimmed })
    return created.id
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const [marcaId, sucursalId, aspiranteId] = await Promise.all([
        findOrCreateMarca(marca),
        findOrCreateSucursal(sucursal),
        findOrCreateAspirante(aspirante),
      ])

      if (initialData) {
        await registrosService.actualizar(initialData.id, {
          marca_id: marcaId,
          sucursal_id: sucursalId,
          aspirante_id: aspiranteId,
        })
      } else {
        await registrosService.crear({
          marca_id: marcaId,
          sucursal_id: sucursalId,
          aspirante_id: aspiranteId,
        })
      }

      setMarca('')
      setSucursal('')
      setAspirante('')
      const [m, s, a] = await Promise.all([
        marcasService.listar(),
        sucursalesService.listar(),
        aspirantesService.listar(),
      ])
      setMarcas(m)
      setSucursales(s)
      setAspirantes(a)
      setIsCreating(false)
      onSuccess?.()
    } catch (err) {
      if (err instanceof ApiError) {
        const detail = err.detail as { detail?: { msg: string }[] } | undefined
        const msg = detail?.detail?.[0]?.msg ?? err.message
        setError(msg)
      } else {
        setError(err instanceof Error ? err.message : 'Error al crear registro')
      }
    } finally {
      setLoading(false)
    }
  }

  function handleCancel() {
    setMarca('')
    setSucursal('')
    setAspirante('')
    setError(null)
    setIsCreating(false)
    onCancel?.()
  }

  return (
    <form className="registro-form" onSubmit={handleSubmit}>
      <div className="registro-form__header">
        <button
          type="button"
          className="registro-form__icon-add-btn"
          onClick={() => setIsCreating(!isCreating)}
          aria-label="Crear nuevo registro"
          style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
        >
          <img src={iconCrear} alt="" aria-hidden />
        </button>
      </div>

      <div className="registro-form__field">
        <span className="registro-form__field-icon">
          <img src={isActive ? iconVehiculoColor : iconVehiculo} alt="" aria-hidden />
        </span>
        <input
          type="text"
          className="registro-form__input"
          placeholder="Marca"
          value={marca}
          onChange={(e) => setMarca(e.target.value)}
          list="marcas-list"
          readOnly={!isActive}
        />
        <datalist id="marcas-list">
          {marcas.map((m) => (
            <option key={m.id} value={m.nombre} />
          ))}
        </datalist>
      </div>

      <div className="registro-form__field">
        <span className="registro-form__field-icon">
          <img src={isActive ? iconUbicacionColor : iconUbicacion} alt="" aria-hidden />
        </span>
        <input
          type="text"
          className="registro-form__input"
          placeholder="Sucursal"
          value={sucursal}
          onChange={(e) => setSucursal(e.target.value)}
          list="sucursales-list"
          readOnly={!isActive}
        />
        <datalist id="sucursales-list">
          {sucursales.map((s) => (
            <option key={s.id} value={s.nombre} />
          ))}
        </datalist>
      </div>

      <div className="registro-form__field">
        <span className="registro-form__field-icon">
          <img src={isActive ? iconPersonaColor : iconPersona} alt="" aria-hidden />
        </span>
        <input
          type="text"
          className="registro-form__input"
          placeholder="Aspirante"
          value={aspirante}
          onChange={(e) => setAspirante(e.target.value)}
          list="aspirantes-list"
          readOnly={!isActive}
        />
        <datalist id="aspirantes-list">
          {aspirantes.map((a) => (
            <option key={a.id} value={a.nombre_completo} />
          ))}
        </datalist>
      </div>

      {error && <p className="registro-form__error">{error}</p>}

      {isActive && (
        <div className="registro-form__actions">
          <button
            type="button"
            className="registro-form__btn registro-form__btn--cancel"
            onClick={handleCancel}
            aria-label="Cancelar"
          >
            <img src={iconCancelar} alt="" aria-hidden />
          </button>
          <button
            type="submit"
            className="registro-form__btn registro-form__btn--submit"
            disabled={loading || !marca.trim() || !sucursal.trim() || !aspirante.trim()}
            aria-label={initialData ? 'Actualizar' : 'Crear'}
          >
            <img src={iconConfirmar} alt="" aria-hidden />
          </button>
        </div>
      )}
    </form>
  )
}
