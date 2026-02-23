import logoMotion from '@/assets/images/Imagologotipo_motion.svg'

export function ManagementFooter() {
    return (
        <footer className="management-footer">
            <a
                href="https://monitoringinnovation.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="management-footer__link"
            >
                <img
                    src={logoMotion}
                    alt="Motion Logo"
                    className="management-footer__logo"
                />
            </a>
        </footer>
    )
}
