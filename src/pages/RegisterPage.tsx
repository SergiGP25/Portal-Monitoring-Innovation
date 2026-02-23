import { useState } from 'react'
import { Link } from 'react-router-dom'
import { authService } from '@/services/auth'
import logo from '@/assets/images/Imagologo_motion.svg'
import { usePageTransition, TransitionOverlay } from '@/components/PageTransition'

export function RegisterPage() {
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState(false)
    const [loading, setLoading] = useState(false)
    const { triggerTransition, animating } = usePageTransition()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)
        setLoading(true)

        try {
            await authService.register(username, email, password)
            setSuccess(true)
            // Redirigir al login después de un breve delay
            setTimeout(() => {
                triggerTransition('/login')
            }, 2000)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error al registrarse')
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
                    <h1 className="login-card__title">Crear Cuenta</h1>
                    <p className="login-card__subtitle">Únete a Monitoring Innovation</p>
                </header>

                {success ? (
                    <div className="login-form__success">
                        <p>¡Registro exitoso!</p>
                        <p>Redirigiendo al inicio de sesión...</p>
                    </div>
                ) : (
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
                            <label htmlFor="email">Correo Electrónico</label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="correo@ejemplo.com"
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
                            {loading ? 'Registrando...' : 'REGISTRARSE'}
                        </button>

                        <div className="login-form__footer-links">
                            <p>¿Ya tienes cuenta? <Link to="/login" className="login-form__link">Inicia sesión</Link></p>
                        </div>
                    </form>
                )}

                <footer className="login-card__footer">
                    <p>© 2024 Monitoring Innovation</p>
                </footer>
            </div>

            <TransitionOverlay animating={animating} />
        </div>
    )
}
