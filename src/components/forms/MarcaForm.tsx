/**
 * MarcaForm - Formulario para crear/editar una marca
 * Campo: nombre
 */

import { useState, useEffect } from 'react'
import { marcasService } from '@/services'
import { ApiError } from '@/services'
import type { MarcaResponse } from '@/types/api'

import iconVehiculoColor from '@/assets/icons/Icon_vehiculo1.svg'
import iconVehiculo from '@/assets/icons/Icon_vehiculo.svg'
import iconCrear from '@/assets/icons/Icon_crear.svg'
import iconCancelar from '@/assets/icons/Icon_cancelar.svg'
import iconConfirmar from '@/assets/icons/Icon_confirmar.svg'

interface MarcaFormProps {
    /** Marca existente para modo edición. Si no se pasa, se crea una nueva. */
    marca?: MarcaResponse
    onSuccess?: () => void
    onCancel?: () => void
}

export function MarcaForm({ marca, onSuccess, onCancel }: MarcaFormProps) {
    const [nombre, setNombre] = useState(marca?.nombre ?? '')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [isCreating, setIsCreating] = useState(false)

    const isActive = isCreating || !!marca

    useEffect(() => {
        setNombre(marca?.nombre ?? '')
        setError(null)
    }, [marca])

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setError(null)
        setLoading(true)
        try {
            if (marca) {
                await marcasService.actualizar(marca.id, { nombre: nombre.trim() })
            } else {
                await marcasService.crear({ nombre: nombre.trim() })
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
                setError(err instanceof Error ? err.message : 'Error al guardar marca')
            }
        } finally {
            setLoading(false)
        }
    }

    function handleCancel() {
        setNombre(marca?.nombre ?? '')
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
                    aria-label="Crear nueva marca"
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
                    id="marca-nombre"
                    type="text"
                    className="registro-form__input"
                    placeholder="Nombre de la marca"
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
                        aria-label={marca ? 'Actualizar' : 'Crear'}
                    >
                        <img src={iconConfirmar} alt="" aria-hidden />
                    </button>
                </div>
            )}
        </form>
    )
}
