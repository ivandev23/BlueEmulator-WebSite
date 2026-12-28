import brandIcon from '../assets/icon.png'
import { CREATOR_PROFILE, EXTERNAL_LINKS, RELEASE_VERSION } from '../data/emulator.ts'
import { useInView } from '../hooks/useInView.ts'
import { ExternalLinkIcon } from './Icons.tsx'

export function Footer() {
  const footerReveal = useInView<HTMLElement>({ threshold: 0.16, rootMargin: '0px 0px -24px 0px' })

  return (
    <footer ref={footerReveal.ref} className="site-footer">
      <div className="container footer-centered">
        <div
          style={{ transitionDelay: '120ms' }}
          className={`creator-credit-card reveal-slot reveal-up ${
            footerReveal.inView ? 'is-visible' : ''
          }`}
        >
          <a
            href={CREATOR_PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="creator-avatar-link"
            aria-label={`Perfil de GitHub de ${CREATOR_PROFILE.name} (@${CREATOR_PROFILE.handle})`}
          >
            <img
              src={CREATOR_PROFILE.avatarUrl}
              alt={`Foto de perfil de GitHub de ${CREATOR_PROFILE.name}`}
              width={68}
              height={68}
              className="creator-avatar"
              draggable={false}
            />
          </a>

          <span className="pixel-tag creator-badge">CREADOR DEL PROYECTO</span>

          <h2 className="creator-name">{CREATOR_PROFILE.name}</h2>

          <a
            href={CREATOR_PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="creator-handle"
          >
            <span>@{CREATOR_PROFILE.handle}</span>
            <ExternalLinkIcon width={13} height={13} />
          </a>

          <p className="creator-bio">
            Diseñado y desarrollado por <strong>{CREATOR_PROFILE.name}</strong> sobre el núcleo de
            PPSSPP en C++17, SDL2 y OpenGL 3.3 Core.
          </p>
        </div>

        <div
          style={{ transitionDelay: '280ms' }}
          className={`footer-meta reveal-slot reveal-up ${
            footerReveal.inView ? 'is-visible' : ''
          }`}
        >
          <nav className="footer-links" aria-label="Enlaces del proyecto">
            <a href="#inicio">Inicio</a>
            <a href="#ventajas">Características</a>
            <a href="#descargas">Descargas</a>
            <a href={EXTERNAL_LINKS.docs} target="_blank" rel="noreferrer">
              Documentación
            </a>
            <a href={EXTERNAL_LINKS.githubRelease} target="_blank" rel="noreferrer">
              Releases {RELEASE_VERSION}
            </a>
            <a href={EXTERNAL_LINKS.githubRepo} target="_blank" rel="noreferrer">
              Repositorio
            </a>
          </nav>

          <p className="footer-disclaimer">
            <img src={brandIcon} alt="" width={16} height={16} draggable={false} />
            <span>
              BlueEmulator {RELEASE_VERSION} · No distribuye archivos ROM, ISO ni BIOS protegidos.
            </span>
          </p>
        </div>
      </div>
    </footer>
  )
}
