import { useEffect, useRef, useState } from 'react'
import { RECOMMENDATION_FEATURES } from '../data/emulator.ts'
import { useInView } from '../hooks/useInView.ts'
import { ArrowRightIcon, SnowflakeIcon } from './Icons.tsx'

export function FeaturesSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const headerReveal = useInView<HTMLElement>({ threshold: 0.28, rootMargin: '0px 0px -100px 0px' })
  const gridReveal = useInView<HTMLDivElement>({ threshold: 0.18, rootMargin: '0px 0px -120px 0px' })
  const inspectorReveal = useInView<HTMLElement>({ threshold: 0.22, rootMargin: '0px 0px -120px 0px' })

  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [sectionInView, setSectionInView] = useState(true)

  const isMobileViewport =
    typeof window !== 'undefined' && window.matchMedia('(max-width: 760px)').matches

  useEffect(() => {
    const sectionNode = sectionRef.current
    if (!sectionNode || !isMobileViewport || typeof IntersectionObserver === 'undefined') {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) {
          setSectionInView(entry.isIntersecting)
        }
      },
      { threshold: 0 },
    )

    observer.observe(sectionNode)
    return () => observer.disconnect()
  }, [isMobileViewport])

  useEffect(() => {
    if (isPaused || (isMobileViewport && !sectionInView)) {
      return
    }
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      return
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % RECOMMENDATION_FEATURES.length)
    }, 4400)

    return () => window.clearInterval(timer)
  }, [isPaused, isMobileViewport, sectionInView])

  const activeFeature = RECOMMENDATION_FEATURES[activeIndex]

  return (
    <section
      id="ventajas"
      ref={sectionRef}
      className="section section-surface"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="container">
        <header
          ref={headerReveal.ref}
          className={`section-header reveal-slot reveal-up ${
            headerReveal.inView ? 'is-visible' : ''
          }`}
        >
          <span className="pixel-tag section-kicker">POR QUÉ RECOMENDARLO</span>
          <h2 className="section-title">Contenedores que responden al ritmo de tu colección</h2>
          <p className="section-subtitle">
            Pasa el cursor o selecciona cualquier bloque para ver cómo trabaja BlueEmulator por
            dentro sin necesidad de abrir menús complejos ni capturas externas.
          </p>
        </header>

        <div className="ecosystem-layout">
          <div
            ref={gridReveal.ref}
            className="feature-grid"
            role="list"
            aria-label="Pilares de BlueEmulator"
          >
            {RECOMMENDATION_FEATURES.map((item, index) => {
              const isActive = index === activeIndex
              const distance = Math.abs(index - activeIndex)
              return (
                <div
                  key={item.id}
                  style={{
                    transitionDelay: `${isMobileViewport ? Math.min(index * 45, 135) : index * 135}ms`,
                  }}
                  className={`reveal-slot reveal-up feature-reveal-cell ${
                    gridReveal.inView ? 'is-visible' : ''
                  }`}
                >
                  <button
                    type="button"
                    role="listitem"
                    className={`feature-card ${
                      isActive ? 'is-active' : distance === 1 ? 'is-neighbor' : 'is-resting'
                    }`}
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    aria-pressed={isActive}
                  >
                    <div className="feature-card-top">
                      <span className="pixel-tag feature-tag">{item.tag}</span>
                      <span className="feature-index">0{index + 1}</span>
                    </div>
                    <h3 className="feature-title">{item.title}</h3>
                    <p className="feature-description">{item.description}</p>
                  </button>
                </div>
              )
            })}
          </div>

          <aside
            ref={inspectorReveal.ref}
            style={{ transitionDelay: isMobileViewport ? '90ms' : '320ms' }}
            className={`linked-inspector reveal-slot reveal-right ${
              inspectorReveal.inView ? 'is-visible' : ''
            }`}
            aria-live="polite"
          >
            <div key={activeFeature.id} className="inspector-animated-body">
              <div className="inspector-head">
                <span className="inspector-badge">
                  <SnowflakeIcon width={14} height={14} />
                  <span className="pixel-tag">{activeFeature.tag}</span>
                </span>
                <span className="inspector-counter">
                  0{activeIndex + 1} / 0{RECOMMENDATION_FEATURES.length}
                </span>
              </div>

              <h3 className="inspector-title">{activeFeature.detailHeading}</h3>
              <p className="inspector-copy">{activeFeature.detailCopy}</p>

              <div className="pipeline-track" aria-label="Flujo coordinado">
                {activeFeature.pipeline.map((step, stepIdx) => (
                  <div key={step} className="pipeline-step-wrap">
                    <div
                      className="pipeline-node"
                      style={{ animationDelay: `${stepIdx * 110}ms` }}
                    >
                      <span>{step}</span>
                    </div>
                    {stepIdx < activeFeature.pipeline.length - 1 ? (
                      <span className="pipeline-connector" aria-hidden="true">
                        <ArrowRightIcon width={14} height={14} />
                      </span>
                    ) : null}
                  </div>
                ))}
              </div>

              <div className="inspector-footer">
                <div className="inspector-metric">
                  <span>{activeFeature.metricLabel}</span>
                  <strong>{activeFeature.metricValue}</strong>
                </div>

                <div className="inspector-dots" role="group" aria-label="Selector rápido">
                  {RECOMMENDATION_FEATURES.map((dotItem, dotIdx) => (
                    <button
                      key={dotItem.id}
                      type="button"
                      className={dotIdx === activeIndex ? 'inspector-dot is-active' : 'inspector-dot'}
                      aria-label={`Ver ${dotItem.title}`}
                      onClick={() => {
                        setIsPaused(true)
                        setActiveIndex(dotIdx)
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
