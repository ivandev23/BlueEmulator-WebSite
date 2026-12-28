import { useEffect, useState } from 'react'
import brandIcon from '../assets/icon.png'
import { EXTERNAL_LINKS, RELEASE_VERSION } from '../data/emulator.ts'
import { CloseIcon, DownloadIcon, ExternalLinkIcon, MenuIcon } from './Icons.tsx'

const NAV_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#ventajas', label: 'Por qué elegirlo' },
  { href: '#descargas', label: 'Descargas' },
] as const

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const updateScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  const closeMenu = () => setMobileOpen(false)

  return (
    <header className={scrolled ? 'site-header is-scrolled' : 'site-header'}>
      <div className="container">
        <div className="site-header-pill">
          <div className="header-inner">
            <a href="#inicio" className="brand-link" onClick={closeMenu}>
              <span className="brand-mark">
                <img src={brandIcon} alt="" width={26} height={26} draggable={false} />
              </span>
              <span className="brand-text">
                <strong>BlueEmulator</strong>
                <span className="pixel-tag brand-version">{RELEASE_VERSION}</span>
              </span>
            </a>

            <nav className="header-nav" aria-label="Navegación principal">
              {NAV_LINKS.map((item) => (
                <a key={item.href} href={item.href} className="nav-link">
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="header-actions">
              <a
                href={EXTERNAL_LINKS.docs}
                target="_blank"
                rel="noreferrer"
                className="header-doc-link"
              >
                Docs
                <ExternalLinkIcon width={14} height={14} />
              </a>

              <a href="#descargas" className="btn btn-primary btn-pill btn-compact">
                <DownloadIcon width={16} height={16} />
                <span>Descargar</span>
              </a>

              <button
                type="button"
                className="mobile-menu-btn"
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
                aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
                onClick={() => setMobileOpen((open) => !open)}
              >
                {mobileOpen ? <CloseIcon width={20} height={20} /> : <MenuIcon width={20} height={20} />}
              </button>
            </div>
          </div>
        </div>

        {mobileOpen ? (
          <div id="mobile-navigation" className="mobile-drawer">
            <div className="mobile-drawer-inner">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="mobile-nav-link"
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={EXTERNAL_LINKS.docs}
                target="_blank"
                rel="noreferrer"
                className="mobile-nav-link"
                onClick={closeMenu}
              >
                Documentación oficial
                <ExternalLinkIcon width={14} height={14} />
              </a>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  )
}
