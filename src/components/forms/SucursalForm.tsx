/**
 * SucursalForm - Formulario para crear/editar una sucursal
 * Campo: nombre
 */

import { useState, useEffect } from 'react'
import { sucursalesService } from '@/services'
import { ApiError } from '@/services'
import type { SucursalResponse } from '@/types/api'

import iconUbicacionColor from '@/assets/icons/Icon_puntoubicacion1.svg'
import iconUbicacion from '@/assets/icons/Icon_puntoubicacion.svg'
import iconCrear from '@/assets/icons/Icon_crear.svg'
import iconCancelar from '@/assets/icons/Icon_cancelar.svg'
import iconConfirmar from '@/assets/icons/Icon_confirmar.svg'

interface SucursalFormProps {
    /** Sucursal existente para modo edición. Si no se pasa, se crea una nueva. */
    sucursal?: SucursalResponse
    onSuccess?: () => void
    onCancel?: () => void
}

export function SucursalForm({ sucursal, onSuccess, onCancel }: SucursalFormProps) {
    const [nombre, setNombre] = useState(sucursal?.nombre ?? '')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [isCreating, setIsCreating] = useState(false)

    const isActive = isCreating || !!sucursal

    useEffect(() => {
        setNombre(sucursal?.nombre ?? '')
        setError(null)
    }, [sucursal])

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setError(null)
        setLoading(true)
        try {
            if (sucursal) {
                await sucursalesService.actualizar(sucursal.id, { nombre: nombre.trim() })
            } else {
                await sucursalesService.crear({ nombre: nombre.trim() })
            }
            setNombre('')
            setIsCreating(false)
            onSuccess?.()
        } catch (err) {
            if (err instanceof ApiError) {
                const detail = err.detail as { detail?: { msg: string }[] } | undefined
                const msg = detail?.detail?.[0]?.msg ?? err.message
                setError(msg)
            } else {
                setError(err instanceof Error ? err.message : 'Error al guardar sucursal')
            }
        } finally {
            setLoading(false)
        }
    }

    function handleCancel() {
        setNombre(sucursal?.nombre ?? '')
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
                    aria-label="Crear nueva sucursal"
                    style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
                >
                    <img src={iconCrear} alt="" aria-hidden />
                </button>
            </div>

            <div className="registro-form__field">
                <span className="registro-form__field-icon">
                    <img src={isActive ? iconUbicacionColor : iconUbicacion} alt="" aria-hidden />
                </span>
                <input
                    id="sucursal-nombre"
                    type="text"
                    className="registro-form__input"
                    placeholder="Nombre de la sucursal"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    maxLength={100}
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
                        disabled={loading || !nombre.trim()}
                        aria-label={sucursal ? 'Actualizar' : 'Crear'}
                    >
                        <img src={iconConfirmar} alt="" aria-hidden />
                    </button>
                </div>
            )}
        </form>
    )
}
