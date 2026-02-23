/**
 * WelcomePage - Pantalla de bienvenida "BIENVENIDO A MONITORING INNOVATION"
 * Splash/Landing inicial del portal
 */

import logo from '@/assets/images/Imagologo_motion.svg'
import heroPhone from '@/assets/images/Telefono-01.png'
import { usePageTransition, TransitionOverlay } from '@/components/PageTransition'

export function WelcomePage() {
  const { triggerTransition, animating } = usePageTransition()

  const handleEnter = () => {
    if (!animating) triggerTransition('/monitoring')
  }

  return (
    <div
      className="welcome-page"
      role="main"
      aria-label="Página de bienvenida"
    >
      <img src={logo} alt="Monitoring Innovation" className="welcome-page__logo" />

      <div className="welcome-page__hero">
        <h1 className="welcome-page__title">
          BIENVENIDO A
          <br />
          MONITORING INNOVATION
        </h1>
        <button
          className="welcome-page__btn-continue"
          onClick={handleEnter}
          disabled={animating}
        >
          CONTINUAR
        </button>
        <img src={heroPhone} alt="" aria-hidden className="welcome-page__phone" />
      </div>

      {/* Overlay de transición circular derecha → izquierda */}
      <TransitionOverlay animating={animating} />

      <footer className="welcome-footer">
        <a href="https://monitoringinnovation.com/" target="_blank" rel="noopener noreferrer" className="welcome-footer__link">MONITORINGINNOVATION</a>
        <a href="https://gpscontrol.co/" target="_blank" rel="noopener noreferrer" className="welcome-footer__link">GPS CONTROL</a>
        <a href="https://github.com/SergiGP25/Portal-Monitoring-Innovation" target="_blank" rel="noopener noreferrer" className="welcome-footer__link">Link repo front</a>
        <a href="https://github.com/SergiGP25/Gestion-de-entradas-API" target="_blank" rel="noopener noreferrer" className="welcome-footer__link">Link repo back</a>
      </footer>
    </div>
  )
}
