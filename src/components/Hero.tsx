import { useMemo, useState } from 'react'
import splashBg from '../assets/splash_bg.png'
import {
  detectClientPlatform,
  PLATFORM_RELEASES,
  RELEASE_VERSION,
  type PlatformId,
} from '../data/emulator.ts'
import { HeroSnowfall } from './HeroSnowfall.tsx'
import { DownloadIcon, LinuxIcon, SnowflakeIcon, WindowsIcon } from './Icons.tsx'

export function Hero() {
  const detectedPlatform = useMemo(() => detectClientPlatform(), [])
  const [hoveredPlatform, setHoveredPlatform] = useState<PlatformId | null>(null)

  const windowsRelease = PLATFORM_RELEASES.windows
  const linuxRelease = PLATFORM_RELEASES.linux

  const windowsPrimaryClass =
    detectedPlatform === 'windows' ? 'btn btn-primary hero-download-btn' : 'btn btn-outline hero-download-btn'
  const linuxPrimaryClass =
    detectedPlatform === 'linux' ? 'btn btn-primary hero-download-btn' : 'btn btn-outline hero-download-btn'

  return (
    <section id="inicio" className="hero-section">
      <div
        className="hero-backdrop"
        style={{ backgroundImage: `url(${splashBg})` }}
        aria-hidden="true"
      />
      <div className="hero-scrim" aria-hidden="true" />
      <HeroSnowfall />

      <div className="container hero-center-wrap">
        <div className="hero-copy hero-centered">
          <div className="hero-eyebrow hero-enter hero-delay-1">
            <SnowflakeIcon width={14} height={14} />
            <span className="pixel-tag">BLUEEMULATOR · {RELEASE_VERSION}</span>
            <span className="eyebrow-note">Emulador PSP dedicado</span>
          </div>

          <h1 className="hero-title hero-enter hero-delay-2">
            Tu catálogo de PSP, en una ventana diseñada para jugar.
          </h1>

          <p className="hero-lead hero-enter hero-delay-3">
            <strong>BlueEmulator</strong> reúne la precisión de PPSSPP en una interfaz serena de
            negro azulado y azul hielo. Lee tus discos ISO, CSO y CHD en local, navega con mando o
            teclado y empieza a jugar sin configuraciones engorrosas.
          </p>

          <div
            className="hero-downloads hero-enter hero-delay-4"
            aria-label="Descargas directas de BlueEmulator"
            data-hovered-platform={hoveredPlatform ?? undefined}
          >
            <div
              className={`hero-download-group ${
                hoveredPlatform === 'windows'
                  ? 'is-emphasized'
                  : hoveredPlatform === 'linux'
                    ? 'is-receded'
                    : ''
              }`}
              onMouseEnter={() => setHoveredPlatform('windows')}
              onMouseLeave={() => setHoveredPlatform(null)}
            >
              <a
                href={windowsRelease.primaryDownload.url}
                className={windowsPrimaryClass}
                download={windowsRelease.primaryDownload.fileName}
              >
                <WindowsIcon width={18} height={18} />
                <span className="hero-btn-label">
                  <strong>Descargar para Windows</strong>
                  <small>.exe · {windowsRelease.primaryDownload.sizeLabel}</small>
                </span>
                <DownloadIcon width={16} height={16} className="hero-btn-arrow" />
              </a>

              {windowsRelease.secondaryDownload ? (
                <a
                  href={windowsRelease.secondaryDownload.url}
                  className="hero-alt-link"
                  download={windowsRelease.secondaryDownload.fileName}
                >
                  O versión portable .zip ({windowsRelease.secondaryDownload.sizeLabel})
                </a>
              ) : null}
            </div>

            <div
              className={`hero-download-group ${
                hoveredPlatform === 'linux'
                  ? 'is-emphasized'
                  : hoveredPlatform === 'windows'
                    ? 'is-receded'
                    : ''
              }`}
              onMouseEnter={() => setHoveredPlatform('linux')}
              onMouseLeave={() => setHoveredPlatform(null)}
            >
              <a
                href={linuxRelease.primaryDownload.url}
                className={linuxPrimaryClass}
                download={linuxRelease.primaryDownload.fileName}
              >
                <LinuxIcon width={18} height={18} />
                <span className="hero-btn-label">
                  <strong>Descargar para Linux</strong>
                  <small>.deb amd64 · {linuxRelease.primaryDownload.sizeLabel}</small>
                </span>
                <DownloadIcon width={16} height={16} className="hero-btn-arrow" />
              </a>
              {linuxRelease.secondaryDownload ? (
                <a
                  href={linuxRelease.secondaryDownload.url}
                  className="hero-alt-link"
                  download={linuxRelease.secondaryDownload.fileName}
                >
                  O versión universal .AppImage ({linuxRelease.secondaryDownload.sizeLabel})
                </a>
              ) : (
                <span className="hero-alt-note">Ubuntu, Debian y derivados amd64</span>
              )}
            </div>
          </div>

          <ul className="hero-specs hero-enter hero-delay-5" aria-label="Puntos clave del emulador">
            <li>PPSSPP + OpenGL 3.3 Core</li>
            <li>Estados BEZ1 comprimidos</li>
            <li>Modo Galería con mando</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
