import { Link, useLocation, useNavigate } from 'react-router-dom'
import { authService } from '@/services/auth'
import logo from '@/assets/images/Imagologo_motion.svg'

interface ManagementHeaderProps {
    title: string
}

export function ManagementHeader({ title }: ManagementHeaderProps) {
    const location = useLocation()
    const navigate = useNavigate()

    const isActive = (path: string) => location.pathname === path

    const handleLogout = () => {
        authService.logout()
        navigate('/login')
    }

    return (
        <header className="monitoring-header">
            <Link to="/" className="monitoring-header__logo">
                <img src={logo} alt="Monitoring Innovation" />
            </Link>
            <h2 className="monitoring-header__title">{title}</h2>
            <nav className="monitoring-header__nav">
                <Link
                    to="/monitoring"
                    className={`monitoring-header__nav-link ${isActive('/monitoring') ? 'monitoring-header__nav-link--active' : ''}`}
                >
                    Registros
                </Link>
                <Link
                    to="/marcas"
                    className={`monitoring-header__nav-link ${isActive('/marcas') ? 'monitoring-header__nav-link--active' : ''}`}
                >
                    Marcas
                </Link>
                <Link
                    to="/sucursales"
                    className={`monitoring-header__nav-link ${isActive('/sucursales') ? 'monitoring-header__nav-link--active' : ''}`}
                >
                    Sucursales
                </Link>
                <Link
                    to="/aspirantes"
                    className={`monitoring-header__nav-link ${isActive('/aspirantes') ? 'monitoring-header__nav-link--active' : ''}`}
                >
                    Aspirantes
                </Link>

                <button
                    onClick={handleLogout}
                    className="monitoring-header__logout-btn"
                    aria-label="Cerrar Sesión"
                >
                    SALIR
                </button>
            </nav>
        </header>
    )
}
