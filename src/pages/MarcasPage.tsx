/**
 * MarcasPage - Gestión de Marcas
 */

import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { MarcaForm } from '@/components/forms'
import { marcasService } from '@/services'
import type { MarcaResponse } from '@/types/api'
import logo from '@/assets/images/Imagologo_motion.svg'
import iconVehiculo from '@/assets/icons/Icon_vehiculo.svg'
import iconEditar from '@/assets/icons/Icon_editar.svg'
import iconEliminar from '@/assets/icons/Icon_eliminar.svg'

export function MarcasPage() {

    const [marcas, setMarcas] = useState<MarcaResponse[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [editando, setEditando] = useState<MarcaResponse | undefined>(undefined)

    const fetchMarcas = useCallback(async () => {
        setLoading(true)
        setError(null)
        try {
            const data = await marcasService.listar()
            setMarcas(data)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error al cargar marcas')
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => { fetchMarcas() }, [fetchMarcas])

    async function handleDelete(id: number) {
        if (!confirm('¿Eliminar esta marca?')) return
        try {
            await marcasService.eliminar(id)
            await fetchMarcas()
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error al eliminar')
        }
    }

    return (
        <div className="monitoring-page-wrapper">
            <header className="monitoring-header">
                <Link to="/" className="monitoring-header__logo">
                    <img src={logo} alt="Monitoring Innovation" />
                </Link>
                <h2 className="monitoring-header__title">Gestión de Marcas</h2>
                <nav className="monitoring-header__nav">
                    <Link to="/monitoring" className="monitoring-header__nav-link">Registros</Link>
                    <Link to="/marcas" className="monitoring-header__nav-link monitoring-header__nav-link--active">Marcas</Link>
                    <Link to="/sucursales" className="monitoring-header__nav-link">Sucursales</Link>
                    <Link to="/aspirantes" className="monitoring-header__nav-link">Aspirantes</Link>
                </nav>
            </header>

            <div className="monitoring-page">
                <aside className="monitoring-page__form">
                    <MarcaForm
                        marca={editando}
                        onSuccess={() => { setEditando(undefined); fetchMarcas() }}
                        onCancel={() => setEditando(undefined)}
                    />
                </aside>

                <section className="monitoring-page__table">
                    {error && <p className="monitoring-page__error">{error}</p>}

                    {loading ? (
                        <div className="registros-table--loading">Cargando marcas…</div>
                    ) : marcas.length === 0 ? (
                        <div className="registros-table--empty">No hay marcas. Crea una con el formulario.</div>
                    ) : (
                        <table className="registros-table">
                            <thead>
                                <tr>
                                    <th>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <img src={iconVehiculo} alt="" aria-hidden style={{ width: 18, height: 18, filter: 'brightness(0) invert(1)' }} />
                                            Nombre
                                        </span>
                                    </th>
                                    <th>Creada</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {marcas.map((m) => (
                                    <tr key={m.id}>
                                        <td>{m.nombre}</td>
                                        <td>{m.created_at ? new Date(m.created_at).toLocaleDateString('es-MX') : '—'}</td>
                                        <td>
                                            <div className="registros-table__actions">
                                                <button
                                                    type="button"
                                                    className="registros-table__action registros-table__action--edit"
                                                    onClick={() => setEditando(m)}
                                                    aria-label="Editar"
                                                >
                                                    <img src={iconEditar} alt="" aria-hidden />
                                                </button>
                                                <button
                                                    type="button"
                                                    className="registros-table__action registros-table__action--delete"
                                                    onClick={() => handleDelete(m.id)}
                                                    aria-label="Eliminar"
                                                >
                                                    <img src={iconEliminar} alt="" aria-hidden />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </section>
            </div>
        </div>
    )
}
