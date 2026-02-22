import type { ReactNode } from 'react'

interface MainLayoutProps {
  children: ReactNode
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="main-layout">
      <header className="main-layout__header">
        {/* Logo y navegación */}
      </header>
      <main className="main-layout__content">{children}</main>
    </div>
  )
}
