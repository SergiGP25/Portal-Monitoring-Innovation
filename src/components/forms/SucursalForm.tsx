/**
 * SucursalForm - Formulario para crear/editar una sucursal
 * Campo: nombre
 */

import { useState } from 'react'
import { sucursalesService } from '@/services'
import { ApiError } from '@/services'
import type { SucursalResponse } from '@/types/api'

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
                    <img src={iconUbicacion} alt="" aria-hidden />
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
                />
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
                    disabled={loading || !nombre.trim()}
                    aria-label={sucursal ? 'Actualizar' : 'Crear'}
                >
                    <img src={iconConfirmar} alt="" aria-hidden />
                </button>
            </div>
        </form>
    )
}
