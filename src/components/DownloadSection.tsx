import { useMemo, useState } from 'react'
import splashBg from '../assets/splash_bg.png'
import {
  detectClientPlatform,
  EXTERNAL_LINKS,
  PLATFORM_RELEASES,
  RELEASE_VERSION,
  type PlatformId,
} from '../data/emulator.ts'
import { useInView } from '../hooks/useInView.ts'
import { HeroSnowfall } from './HeroSnowfall.tsx'
import {
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  ExternalLinkIcon,
  LinuxIcon,
  WindowsIcon,
} from './Icons.tsx'

function useClipboardNotice() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const copyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedKey(key)
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current))
      }, 1800)
    } catch {
      setCopiedKey(null)
    }
  }

  return { copiedKey, copyValue }
}

const PLATFORM_ORDER: readonly PlatformId[] = ['windows', 'linux']

function shortArtifactTag(fileName: string): string {
  if (fileName.includes('setup')) return 'setup.exe'
  if (fileName.includes('portable')) return 'portable.zip'
  if (fileName.endsWith('.deb')) return 'amd64.deb'
  if (fileName.endsWith('.AppImage')) return 'x86_64.AppImage'
  return fileName
}

export function DownloadSection() {
  const headerReveal = useInView<HTMLElement>({ threshold: 0.28, rootMargin: '0px 0px -100px 0px' })
  const cardsReveal = useInView<HTMLDivElement>({ threshold: 0.2, rootMargin: '0px 0px -120px 0px' })
  const footnoteReveal = useInView<HTMLDivElement>({ threshold: 0.24, rootMargin: '0px 0px -80px 0px' })

  const detectedPlatform = useMemo(() => detectClientPlatform(), [])
  const [focusedPlatform, setFocusedPlatform] = useState<PlatformId>(detectedPlatform)
  const { copiedKey, copyValue } = useClipboardNotice()

  const activeRelease = PLATFORM_RELEASES[focusedPlatform]

  return (
    <section id="descargas" className="section downloads-section">
      <div
        className="downloads-backdrop"
        style={{ backgroundImage: `url(${splashBg})` }}
        aria-hidden="true"
      />
      <div className="downloads-scrim" aria-hidden="true" />
      <HeroSnowfall />

      <div className="container downloads-content">
        <header
          ref={headerReveal.ref}
          className={`section-header download-header-row reveal-slot reveal-up ${
            headerReveal.inView ? 'is-visible' : ''
          }`}
        >
          <div>
            <span className="pixel-tag section-kicker">DESCARGAS OFICIALES · {RELEASE_VERSION}</span>
            <h2 className="section-title">Elige tu plataforma y empieza hoy mismo</h2>
            <p className="section-subtitle">
              Binarios verificados desde el lanzamiento{' '}
              <a
                href={EXTERNAL_LINKS.githubRelease}
                target="_blank"
                rel="noreferrer"
                className="inline-link"
              >
                {RELEASE_VERSION} en GitHub
              </a>
              , listos para Windows y Linux.
            </p>
          </div>

          <div className="platform-switcher" role="group" aria-label="Resaltar plataforma">
            {PLATFORM_ORDER.map((pid) => {
              const selected = focusedPlatform === pid
              return (
                <button
                  key={pid}
                  type="button"
                  className={selected ? 'switcher-pill is-active' : 'switcher-pill'}
                  onClick={() => setFocusedPlatform(pid)}
                >
                  {pid === 'windows' ? <WindowsIcon width={15} height={15} /> : <LinuxIcon width={15} height={15} />}
                  <span>{pid === 'windows' ? 'Windows x64' : 'Linux amd64'}</span>
                </button>
              )
            })}
          </div>
        </header>

        <div ref={cardsReveal.ref} className="download-cards">
          {PLATFORM_ORDER.map((platformId, idx) => {
            const release = PLATFORM_RELEASES[platformId]
            const Icon = platformId === 'windows' ? WindowsIcon : LinuxIcon
            const isSelected = focusedPlatform === platformId
            const directionClass = idx === 0 ? 'reveal-left' : 'reveal-right'

            return (
              <div
                key={platformId}
                style={{ transitionDelay: `${idx * 220}ms` }}
                className={`reveal-slot ${directionClass} download-reveal-cell ${
                  cardsReveal.inView ? 'is-visible' : ''
                }`}
              >
                <article
                  className={`download-card ${isSelected ? 'is-active' : 'is-companion'}`}
                  onMouseEnter={() => setFocusedPlatform(platformId)}
                >
                  <div className="download-card-head">
                    <span className="download-platform-icon">
                      <Icon width={20} height={20} />
                    </span>
                    <div>
                      <h3 className="download-card-title">{release.title}</h3>
                      <p className="download-card-sub">{release.subtitle}</p>
                    </div>
                  </div>

                  <p className="download-requirements">{release.requirements}</p>

                  <div className="download-cta-stack">
                    <a
                      href={release.primaryDownload.url}
                      className={
                        isSelected ? 'btn btn-primary btn-full download-cta-btn' : 'btn btn-outline btn-full download-cta-btn'
                      }
                      download={release.primaryDownload.fileName}
                    >
                      <DownloadIcon width={16} height={16} />
                      <span>{release.primaryDownload.label}</span>
                      <span className="btn-size">{release.primaryDownload.sizeLabel}</span>
                    </a>

                    {release.secondaryDownload ? (
                      <a
                        href={release.secondaryDownload.url}
                        className="btn btn-outline btn-full download-cta-btn"
                        download={release.secondaryDownload.fileName}
                      >
                        <DownloadIcon width={16} height={16} />
                        <span>{release.secondaryDownload.label}</span>
                        <span className="btn-size">{release.secondaryDownload.sizeLabel}</span>
                      </a>
                    ) : null}
                  </div>

                  {release.installCommand ? (
                    <div className="code-snippet">
                      <code>{release.installCommand}</code>
                      <button
                        type="button"
                        className="copy-btn"
                        onClick={() => copyValue(`cmd-${platformId}`, release.installCommand!)}
                        aria-label="Copiar comando de instalación"
                      >
                        {copiedKey === `cmd-${platformId}` ? (
                          <>
                            <CheckIcon width={13} height={13} />
                            <span>Copiado</span>
                          </>
                        ) : (
                          <>
                            <CopyIcon width={13} height={13} />
                            <span>Copiar</span>
                          </>
                        )}
                      </button>
                    </div>
                  ) : null}

                  <p className="download-note">{release.installNote}</p>

                  <div className="checksum-list">
                    <div className="checksum-row">
                      <span className="checksum-file" title={release.primaryDownload.fileName}>
                        {shortArtifactTag(release.primaryDownload.fileName)}
                      </span>
                      <button
                        type="button"
                        className="checksum-copy"
                        onClick={() =>
                          copyValue(release.primaryDownload.id, release.primaryDownload.sha256)
                        }
                        title={`Copiar SHA-256 de ${release.primaryDownload.fileName}`}
                      >
                        <code>SHA-256: {release.primaryDownload.sha256.slice(0, 10)}…</code>
                        {copiedKey === release.primaryDownload.id ? (
                          <CheckIcon width={13} height={13} />
                        ) : (
                          <CopyIcon width={13} height={13} />
                        )}
                      </button>
                    </div>

                    {release.secondaryDownload ? (
                      <div className="checksum-row">
                        <span className="checksum-file" title={release.secondaryDownload.fileName}>
                          {shortArtifactTag(release.secondaryDownload.fileName)}
                        </span>
                        <button
                          type="button"
                          className="checksum-copy"
                          onClick={() =>
                            copyValue(
                              release.secondaryDownload!.id,
                              release.secondaryDownload!.sha256,
                            )
                          }
                          title={`Copiar SHA-256 de ${release.secondaryDownload.fileName}`}
                        >
                          <code>SHA-256: {release.secondaryDownload.sha256.slice(0, 10)}…</code>
                          {copiedKey === release.secondaryDownload.id ? (
                            <CheckIcon width={13} height={13} />
                          ) : (
                            <CopyIcon width={13} height={13} />
                          )}
                        </button>
                      </div>
                    ) : null}
                  </div>
                </article>
              </div>
            )
          })}
        </div>

        <div
          ref={footnoteReveal.ref}
          style={{ transitionDelay: '200ms' }}
          className={`reveal-slot reveal-up download-footnote-wrap ${
            footnoteReveal.inView ? 'is-visible' : ''
          }`}
        >
          <div key={activeRelease.id} className="download-footnote">
            <div className="footnote-copy">
              <span className="pixel-tag footnote-tag">{activeRelease.title}</span>
              <p>
                Recomendado: <strong>{activeRelease.primaryDownload.fileName}</strong>
              </p>
            </div>
            <a
              href={EXTERNAL_LINKS.docs}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline btn-pill btn-compact"
            >
              <span>Abrir documentación</span>
              <ExternalLinkIcon width={15} height={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
