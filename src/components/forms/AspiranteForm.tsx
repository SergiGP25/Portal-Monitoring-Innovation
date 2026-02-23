/**
 * AspiranteForm - Formulario para crear/editar un aspirante
 * Campo: nombre_completo
 */

import { useState, useEffect } from 'react'
import { aspirantesService } from '@/services'
import { ApiError } from '@/services'
import type { AspiranteResponse } from '@/types/api'

import iconPersonaColor from '@/assets/icons/Icon_persona1.svg'
import iconPersona from '@/assets/icons/Icon_persona.svg'
import iconCrear from '@/assets/icons/Icon_crear.svg'
import iconCancelar from '@/assets/icons/Icon_cancelar.svg'
import iconConfirmar from '@/assets/icons/Icon_confirmar.svg'

interface AspiranteFormProps {
  /** Aspirante existente para modo edición. Si no se pasa, se crea uno nuevo. */
  aspirante?: AspiranteResponse
  onSuccess?: () => void
  onCancel?: () => void
}

export function AspiranteForm({ aspirante, onSuccess, onCancel }: AspiranteFormProps) {
  const [nombreCompleto, setNombreCompleto] = useState(aspirante?.nombre_completo ?? '')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isCreating, setIsCreating] = useState(false)

  const isActive = isCreating || !!aspirante

  useEffect(() => {
    setNombreCompleto(aspirante?.nombre_completo ?? '')
    setError(null)
  }, [aspirante])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      if (aspirante) {
        await aspirantesService.actualizar(aspirante.id, { nombre_completo: nombreCompleto.trim() })
      } else {
        await aspirantesService.crear({ nombre_completo: nombreCompleto.trim() })
      }
      setNombreCompleto('')
      setIsCreating(false)
      onSuccess?.()
    } catch (err) {
      if (err instanceof ApiError) {
        const detail = err.detail as { detail?: { msg: string }[] } | undefined
        const msg = detail?.detail?.[0]?.msg ?? err.message
        setError(msg)
      } else {
        setError(err instanceof Error ? err.message : 'Error al guardar aspirante')
      }
    } finally {
      setLoading(false)
    }
  }

  function handleCancel() {
    setNombreCompleto(aspirante?.nombre_completo ?? '')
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
          aria-label="Crear nuevo aspirante"
          style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
        >
          <img src={iconCrear} alt="" aria-hidden />
        </button>
      </div>

      <div className="registro-form__field">
        <span className="registro-form__field-icon">
          <img src={isActive ? iconPersonaColor : iconPersona} alt="" aria-hidden />
        </span>
        <input
          id="aspirante-nombre-completo"
          type="text"
          className="registro-form__input"
          placeholder="Nombre completo del aspirante"
          value={nombreCompleto}
          onChange={(e) => setNombreCompleto(e.target.value)}
          maxLength={200}
          required
          readOnly={!isActive}
        />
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
            disabled={loading || !nombreCompleto.trim()}
            aria-label={aspirante ? 'Actualizar' : 'Crear'}
          >
            <img src={iconConfirmar} alt="" aria-hidden />
          </button>
        </div>
      )}
    </form>
  )
}
