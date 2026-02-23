import { useState } from 'react'
import { Link } from 'react-router-dom'
import { authService } from '@/services/auth'
import logo from '@/assets/images/Imagologo_motion.svg'
import { usePageTransition, TransitionOverlay } from '@/components/PageTransition'

export function LoginPage() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)
    const { triggerTransition, animating } = usePageTransition()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)
        setLoading(true)

        try {
            await authService.login(username, password)
            // Usar la transición circular a /monitoring
            triggerTransition('/monitoring')
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error al iniciar sesión')
            setLoading(false)
        }
    }

    return (
        <div className="login-page">
            <div className="login-card">
                <header className="login-card__header">
                    <Link to="/">
                        <img src={logo} alt="Monitoring Innovation" className="login-card__logo" />
                    </Link>
                    <h1 className="login-card__title">Bienvenido</h1>
                    <p className="login-card__subtitle">Ingresa tus credenciales para continuar</p>
                </header>

                <form className="login-form" onSubmit={handleSubmit}>
                    {error && <div className="login-form__error">{error}</div>}

                    <div className="login-form__group">
                        <label htmlFor="username">Usuario</label>
                        <input
                            id="username"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Tu nombre de usuario"
                            required
                            disabled={loading || animating}
                        />
                    </div>

                    <div className="login-form__group">
                        <label htmlFor="password">Contraseña</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                            disabled={loading || animating}
                        />
                    </div>

                    <button
                        type="submit"
                        className="login-form__btn"
                        disabled={loading || animating}
                    >
                        {loading ? 'Cargando...' : 'ENTRAR'}
                    </button>

                    <div className="login-form__footer-links">
                        <p>¿No tienes cuenta? <Link to="/register" className="login-form__link">Regístrate</Link></p>
                    </div>
                </form>

                <footer className="login-card__footer">
                    <p>© 2024 Monitoring Innovation</p>
                </footer>
            </div>

            <TransitionOverlay animating={animating} />
        </div>
    )
}
