/**
 * AspirantesPage - Gestión de Aspirantes
 */

import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { AspiranteForm } from '@/components/forms'
import { aspirantesService } from '@/services'
import type { AspiranteResponse } from '@/types/api'
import logo from '@/assets/images/Imagologo_motion.svg'
import { ManagementFooter } from '@/components/layout/ManagementFooter'
import iconPersona from '@/assets/icons/Icon_persona.svg'
import iconEditarColor from '@/assets/icons/Icon_editar1.svg'
import iconEliminarColor from '@/assets/icons/Icon_eliminar1.svg'
import iconEditar from '@/assets/icons/Icon_editar.svg'
import iconEliminar from '@/assets/icons/Icon_eliminar.svg'

export function AspirantesPage() {
    const [aspirantes, setAspirantes] = useState<AspiranteResponse[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [editando, setEditando] = useState<AspiranteResponse | undefined>(undefined)
    const [deletingId, setDeletingId] = useState<number | null>(null)

    const fetchAspirantes = useCallback(async () => {
        setLoading(true)
        setError(null)
        try {
            const data = await aspirantesService.listar()
            setAspirantes(data)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error al cargar aspirantes')
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => { fetchAspirantes() }, [fetchAspirantes])

    async function handleDelete(id: number) {
        setDeletingId(id)
        setTimeout(async () => {
            try {
                await aspirantesService.eliminar(id)
                await fetchAspirantes()
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Error al eliminar')
            } finally {
                setDeletingId(null)
            }
        }, 400)
    }

    function handleEdit(a: AspiranteResponse) {
        setEditando(a)
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    return (
        <div className="monitoring-page-wrapper">
            <header className="monitoring-header">
                <Link to="/" className="monitoring-header__logo">
                    <img src={logo} alt="Monitoring Innovation" />
                </Link>
                <h2 className="monitoring-header__title">Gestión de Aspirantes</h2>
                <nav className="monitoring-header__nav">
                    <Link to="/monitoring" className="monitoring-header__nav-link">Registros</Link>
                    <Link to="/marcas" className="monitoring-header__nav-link">Marcas</Link>
                    <Link to="/sucursales" className="monitoring-header__nav-link">Sucursales</Link>
                    <Link to="/aspirantes" className="monitoring-header__nav-link monitoring-header__nav-link--active">Aspirantes</Link>
                </nav>
            </header>

            <div className="monitoring-page">
                <aside className="monitoring-page__form">
                    <AspiranteForm
                        aspirante={editando}
                        onSuccess={() => { setEditando(undefined); fetchAspirantes() }}
                        onCancel={() => setEditando(undefined)}
                    />
                </aside>

                <section className="monitoring-page__table">
                    {error && <p className="monitoring-page__error">{error}</p>}

                    {loading ? (
                        <div className="registros-table--loading">Cargando aspirantes…</div>
                    ) : aspirantes.length === 0 ? (
                        <div className="registros-table--empty">No hay aspirantes. Crea uno con el formulario.</div>
                    ) : (
                        <table className="registros-table">
                            <thead>
                                <tr>
                                    <th>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <img src={iconPersona} alt="" aria-hidden style={{ width: 18, height: 18, filter: 'brightness(0) invert(1)' }} />
                                            Nombre Completo
                                        </span>
                                    </th>
                                    <th>Creado</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {aspirantes.map((a) => {
                                    const isBeingEdited = editando?.id === a.id
                                    const isDeleting = deletingId === a.id
                                    return (
                                        <tr key={a.id} className={isDeleting ? 'row-slide-out' : ''}>
                                            <td>{a.nombre_completo}</td>
                                            <td>{a.created_at ? new Date(a.created_at).toLocaleDateString('es-MX') : '—'}</td>
                                            <td>
                                                <div className="registros-table__actions">
                                                    <button
                                                        type="button"
                                                        className="registros-table__action registros-table__action--edit"
                                                        onClick={() => handleEdit(a)}
                                                        aria-label="Editar"
                                                        disabled={editando !== undefined}
                                                    >
                                                        <img
                                                            src={isBeingEdited ? iconEditarColor : iconEditar}
                                                            alt=""
                                                            aria-hidden
                                                        />
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className="registros-table__action registros-table__action--delete"
                                                        onClick={() => handleDelete(a.id)}
                                                        aria-label="Eliminar"
                                                        disabled={editando !== undefined || isDeleting}
                                                    >
                                                        <img
                                                            src={isBeingEdited ? iconEliminarColor : iconEliminar}
                                                            alt=""
                                                            aria-hidden
                                                        />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    )}
                </section>
            </div>
            <ManagementFooter />
        </div>
    )
}
