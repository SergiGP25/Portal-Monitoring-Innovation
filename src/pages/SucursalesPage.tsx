/**
 * SucursalesPage - Gestión de Sucursales
 */

import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { SucursalForm } from '@/components/forms'
import { sucursalesService } from '@/services'
import type { SucursalResponse } from '@/types/api'
import logo from '@/assets/images/Imagologo_motion.svg'
import { ManagementFooter } from '@/components/layout/ManagementFooter'
import iconUbicacion from '@/assets/icons/Icon_puntoubicacion.svg'
import iconEditarColor from '@/assets/icons/Icon_editar1.svg'
import iconEliminarColor from '@/assets/icons/Icon_eliminar1.svg'
import iconEditar from '@/assets/icons/Icon_editar.svg'
import iconEliminar from '@/assets/icons/Icon_eliminar.svg'

export function SucursalesPage() {
    const [sucursales, setSucursales] = useState<SucursalResponse[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [editando, setEditando] = useState<SucursalResponse | undefined>(undefined)
    const [deletingId, setDeletingId] = useState<number | null>(null)

    const fetchSucursales = useCallback(async () => {
        setLoading(true)
        setError(null)
        try {
            const data = await sucursalesService.listar()
            setSucursales(data)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error al cargar sucursales')
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => { fetchSucursales() }, [fetchSucursales])

    async function handleDelete(id: number) {
        setDeletingId(id)
        setTimeout(async () => {
            try {
                await sucursalesService.eliminar(id)
                await fetchSucursales()
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Error al eliminar')
            } finally {
                setDeletingId(null)
            }
        }, 400)
    }

    function handleEdit(s: SucursalResponse) {
        setEditando(s)
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    return (
        <div className="monitoring-page-wrapper">
            <header className="monitoring-header">
                <Link to="/" className="monitoring-header__logo">
                    <img src={logo} alt="Monitoring Innovation" />
                </Link>
                <h2 className="monitoring-header__title">Gestión de Sucursales</h2>
                <nav className="monitoring-header__nav">
                    <Link to="/monitoring" className="monitoring-header__nav-link">Registros</Link>
                    <Link to="/marcas" className="monitoring-header__nav-link">Marcas</Link>
                    <Link to="/sucursales" className="monitoring-header__nav-link monitoring-header__nav-link--active">Sucursales</Link>
                    <Link to="/aspirantes" className="monitoring-header__nav-link">Aspirantes</Link>
                </nav>
            </header>

            <div className="monitoring-page">
                <aside className="monitoring-page__form">
                    <SucursalForm
                        sucursal={editando}
                        onSuccess={() => { setEditando(undefined); fetchSucursales() }}
                        onCancel={() => setEditando(undefined)}
                    />
                </aside>

                <section className="monitoring-page__table">
                    {error && <p className="monitoring-page__error">{error}</p>}

                    {loading ? (
                        <div className="registros-table--loading">Cargando sucursales…</div>
                    ) : sucursales.length === 0 ? (
                        <div className="registros-table--empty">No hay sucursales. Crea una con el formulario.</div>
                    ) : (
                        <table className="registros-table">
                            <thead>
                                <tr>
                                    <th>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <img src={iconUbicacion} alt="" aria-hidden style={{ width: 18, height: 18, filter: 'brightness(0) invert(1)' }} />
                                            Nombre
                                        </span>
                                    </th>
                                    <th>Creada</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {sucursales.map((s) => {
                                    const isBeingEdited = editando?.id === s.id
                                    const isDeleting = deletingId === s.id
                                    return (
                                        <tr key={s.id} className={isDeleting ? 'row-slide-out' : ''}>
                                            <td>{s.nombre}</td>
                                            <td>{s.created_at ? new Date(s.created_at).toLocaleDateString('es-MX') : '—'}</td>
                                            <td>
                                                <div className="registros-table__actions">
                                                    <button
                                                        type="button"
                                                        className="registros-table__action registros-table__action--edit"
                                                        onClick={() => handleEdit(s)}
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
                                                        onClick={() => handleDelete(s.id)}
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
