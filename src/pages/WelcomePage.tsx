/**
 * WelcomePage - Pantalla de bienvenida "BIENVENIDO A MONITORING INNOVATION"
 * Splash/Landing inicial del portal
 */

import { useNavigate } from 'react-router-dom'
import logo from '@/assets/images/Imagologo_motion.svg'

export function WelcomePage() {
  const navigate = useNavigate()

  return (
    <div className="welcome-page">
      <img src={logo} alt="Monitoring Innovation" className="welcome-page__logo" />
      <div className="welcome-page__content">
        <h1 className="welcome-page__title">
          BIENVENIDO A
          <br />
          MONITORING INNOVATION
        </h1>
        <button
          type="button"
          className="welcome-page__cta"
          onClick={() => navigate('/monitoring')}
        >
          Continuar
        </button>
      </div>
    </div>
  )
}
