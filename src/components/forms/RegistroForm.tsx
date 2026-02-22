/**
 * RegistroForm - Formulario para crear registros
 * Marca, Sucursal, Aspirante
 * Crea entidades si no existen o usa las existentes
 */

import { useState, useEffect } from 'react'
import { marcasService, sucursalesService, aspirantesService, registrosService } from '@/services'
import { ApiError } from '@/services'
import type { MarcaResponse, SucursalResponse, AspiranteResponse } from '@/types/api'

import iconVehiculo from '@/assets/icons/Icon_vehiculo.svg'
import iconUbicacion from '@/assets/icons/Icon_puntoubicacion.svg'
import iconPersona from '@/assets/icons/Icon_persona.svg'
import iconCrear from '@/assets/icons/Icon_crear.svg'
import iconCancelar from '@/assets/icons/Icon_cancelar.svg'
import iconConfirmar from '@/assets/icons/Icon_confirmar.svg'

interface RegistroFormProps {
  onSuccess?: () => void
  onCancel?: () => void
}

export function RegistroForm({ onSuccess, onCancel }: RegistroFormProps) {
  const [marca, setMarca] = useState('')
  const [sucursal, setSucursal] = useState('')
  const [aspirante, setAspirante] = useState('')

  const [marcas, setMarcas] = useState<MarcaResponse[]>([])
  const [sucursales, setSucursales] = useState<SucursalResponse[]>([])
  const [aspirantes, setAspirantes] = useState<AspiranteResponse[]>([])

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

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
      await registrosService.crear({ marca_id: marcaId, sucursal_id: sucursalId, aspirante_id: aspiranteId })
      setMarca('')
      setSucursal('')
      setAspirante('')
      // Refrescar listas por si se crearon nuevas entidades
      const [m, s, a] = await Promise.all([
        marcasService.listar(),
        sucursalesService.listar(),
        aspirantesService.listar(),
      ])
      setMarcas(m)
      setSucursales(s)
      setAspirantes(a)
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
    onCancel?.()
  }

  return (
    <form className="registro-form" onSubmit={handleSubmit}>
      <div className="registro-form__header">
        <span className="registro-form__icon-add">
          <img src={iconCrear} alt="" aria-hidden />
        </span>
      </div>

      <div className="registro-form__field">
        <span className="registro-form__field-icon">
          <img src={iconVehiculo} alt="" aria-hidden />
        </span>
        <input
          type="text"
          className="registro-form__input"
          placeholder="Marca"
          value={marca}
          onChange={(e) => setMarca(e.target.value)}
          list="marcas-list"
        />
        <datalist id="marcas-list">
          {marcas.map((m) => (
            <option key={m.id} value={m.nombre} />
          ))}
        </datalist>
      </div>

      <div className="registro-form__field">
        <span className="registro-form__field-icon">
          <img src={iconUbicacion} alt="" aria-hidden />
        </span>
        <input
          type="text"
          className="registro-form__input"
          placeholder="Sucursal"
          value={sucursal}
          onChange={(e) => setSucursal(e.target.value)}
          list="sucursales-list"
        />
        <datalist id="sucursales-list">
          {sucursales.map((s) => (
            <option key={s.id} value={s.nombre} />
          ))}
        </datalist>
      </div>

      <div className="registro-form__field">
        <span className="registro-form__field-icon">
          <img src={iconPersona} alt="" aria-hidden />
        </span>
        <input
          type="text"
          className="registro-form__input"
          placeholder="Aspirante"
          value={aspirante}
          onChange={(e) => setAspirante(e.target.value)}
          list="aspirantes-list"
        />
        <datalist id="aspirantes-list">
          {aspirantes.map((a) => (
            <option key={a.id} value={a.nombre_completo} />
          ))}
        </datalist>
      </div>

      {error && <p className="registro-form__error">{error}</p>}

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
          aria-label="Crear"
        >
          <img src={iconConfirmar} alt="" aria-hidden />
        </button>
      </div>
    </form>
  )
}
