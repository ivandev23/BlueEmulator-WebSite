import { useEffect, useRef, useState } from 'react'
import brandIcon from '../assets/icon.png'
import { EXTERNAL_LINKS, RELEASE_VERSION } from '../data/emulator.ts'
import { ArrowRightIcon, DownloadIcon, ExternalLinkIcon } from './Icons.tsx'

const NAV_LINKS = [
  { href: '#inicio', label: 'Inicio', hint: 'Presentación y descargas rápidas' },
  { href: '#ventajas', label: 'Por qué elegirlo', hint: 'Arquitectura y funciones clave' },
  { href: '#descargas', label: 'Descargas', hint: 'Windows .exe/.zip y Linux .deb/.AppImage' },
] as const

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const updateScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) {
      return
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
      }
    }
    const handlePointerDown = (event: PointerEvent) => {
      if (headerRef.current && event.target instanceof Node && !headerRef.current.contains(event.target)) {
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('pointerdown', handlePointerDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [mobileOpen])

  const closeMenu = () => setMobileOpen(false)

  return (
    <header ref={headerRef} className={scrolled ? 'site-header is-scrolled' : 'site-header'}>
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

              <a
                href="#descargas"
                className="btn btn-primary btn-pill btn-compact header-download-btn"
              >
                <DownloadIcon width={16} height={16} />
                <span>Descargar</span>
              </a>

              <button
                type="button"
                className={mobileOpen ? 'mobile-menu-btn is-open' : 'mobile-menu-btn'}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
                aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
                onClick={() => setMobileOpen((open) => !open)}
              >
                <span className="hamburger-lines" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
              </button>
            </div>
          </div>
        </div>

        <div
          id="mobile-navigation"
          className={mobileOpen ? 'mobile-drawer is-open' : 'mobile-drawer'}
          aria-hidden={!mobileOpen}
        >
          <div className="mobile-drawer-collapse">
            <div className="mobile-drawer-panel">
              <div className="mobile-drawer-inner">
                {NAV_LINKS.map((item, idx) => (
                  <a
                    key={item.href}
                    href={item.href}
                    tabIndex={mobileOpen ? 0 : -1}
                    style={{ transitionDelay: mobileOpen ? `${70 + idx * 55}ms` : '0ms' }}
                    className="mobile-nav-link"
                    onClick={closeMenu}
                  >
                    <span className="mobile-nav-copy">
                      <strong>{item.label}</strong>
                      <small>{item.hint}</small>
                    </span>
                    <ArrowRightIcon width={15} height={15} className="mobile-nav-arrow" />
                  </a>
                ))}

                <a
                  href={EXTERNAL_LINKS.docs}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={mobileOpen ? 0 : -1}
                  style={{ transitionDelay: mobileOpen ? `${70 + NAV_LINKS.length * 55}ms` : '0ms' }}
                  className="mobile-nav-link is-external"
                  onClick={closeMenu}
                >
                  <span className="mobile-nav-copy">
                    <strong>Documentación oficial</strong>
                    <small>Guía técnica y compatibilidad PSP</small>
                  </span>
                  <ExternalLinkIcon width={15} height={15} className="mobile-nav-arrow" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
