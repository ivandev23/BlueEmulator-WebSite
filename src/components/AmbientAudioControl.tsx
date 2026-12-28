import { useCallback, useEffect, useRef, useState } from 'react'
import ambientMusicUrl from '../sound/Home Resonance but the beat pattern is 1 3 7 6 8 and it’s reversed.mp3'

type PlaybackState = 'awaiting-gesture' | 'playing' | 'fading-out' | 'muted'

const TARGET_VOLUME = 0.34
const FADE_IN_MS = 750
const FADE_OUT_MS = 700

export function AmbientAudioControl() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const fadeRafRef = useRef<number>(0)
  const manuallyMutedRef = useRef(false)

  const [status, setStatus] = useState<PlaybackState>('awaiting-gesture')

  const stopFadeLoop = useCallback(() => {
    if (fadeRafRef.current !== 0) {
      window.cancelAnimationFrame(fadeRafRef.current)
      fadeRafRef.current = 0
    }
  }, [])

  const rampVolume = useCallback(
    (from: number, to: number, durationMs: number, onDone?: () => void) => {
      const audio = audioRef.current
      if (!audio) {
        onDone?.()
        return
      }

      stopFadeLoop()
      const startTime = performance.now()

      const step = (now: number) => {
        const progress = Math.min(1, Math.max(0, (now - startTime) / durationMs))
        const eased = 1 - Math.pow(1 - progress, 3)
        audio.volume = Math.min(1, Math.max(0, from + (to - from) * eased))

        if (progress < 1) {
          fadeRafRef.current = window.requestAnimationFrame(step)
        } else {
          fadeRafRef.current = 0
          onDone?.()
        }
      }

      fadeRafRef.current = window.requestAnimationFrame(step)
    },
    [stopFadeLoop],
  )

  const startMusicWithFadeIn = useCallback(() => {
    const audio = audioRef.current
    if (!audio || manuallyMutedRef.current) {
      return Promise.resolve(false)
    }

    stopFadeLoop()
    audio.volume = 0

    return audio.play().then(
      () => {
        if (manuallyMutedRef.current) {
          audio.pause()
          return false
        }
        setStatus('playing')
        rampVolume(0, TARGET_VOLUME, FADE_IN_MS)
        return true
      },
      () => {
        setStatus((current) => (current === 'muted' ? 'muted' : 'awaiting-gesture'))
        return false
      },
    )
  }, [rampVolume, stopFadeLoop])

  useEffect(() => {
    const audio = new Audio(ambientMusicUrl)
    audio.loop = true
    audio.preload = window.matchMedia('(max-width: 760px), (pointer: coarse)').matches
      ? 'none'
      : 'auto'
    audio.volume = 0
    audioRef.current = audio

    const cleanupListeners = () => {
      window.removeEventListener('pointerdown', handleFirstInteraction)
      window.removeEventListener('keydown', handleFirstInteraction)
    }

    const handleFirstInteraction = (event: Event) => {
      if (manuallyMutedRef.current) {
        cleanupListeners()
        return
      }
      if (
        wrapperRef.current &&
        event.target instanceof Node &&
        wrapperRef.current.contains(event.target)
      ) {
        return
      }
      if (!audio.paused) {
        cleanupListeners()
        return
      }
      void startMusicWithFadeIn().then((started) => {
        if (started || manuallyMutedRef.current) {
          cleanupListeners()
        }
      })
    }

    window.addEventListener('pointerdown', handleFirstInteraction, { passive: true })
    window.addEventListener('keydown', handleFirstInteraction, { passive: true })

    void startMusicWithFadeIn().then((started) => {
      if (started) {
        cleanupListeners()
      }
    })

    return () => {
      cleanupListeners()
      stopFadeLoop()
      audio.pause()
      audio.src = ''
      audioRef.current = null
    }
  }, [startMusicWithFadeIn, stopFadeLoop])

  const handleToggle = () => {
    const audio = audioRef.current
    if (!audio) {
      return
    }

    if (status === 'playing') {
      manuallyMutedRef.current = true
      setStatus('fading-out')
      rampVolume(audio.volume, 0, FADE_OUT_MS, () => {
        audio.pause()
        audio.volume = 0
        setStatus('muted')
      })
      return
    }

    if (status === 'fading-out') {
      manuallyMutedRef.current = false
      void startMusicWithFadeIn()
      return
    }

    manuallyMutedRef.current = false
    void startMusicWithFadeIn()
  }

  const isPlayingVisual = status === 'playing'
  const isFading = status === 'fading-out'
  const isMuted = status === 'muted'

  const labelText =
    status === 'playing'
      ? 'Sonando'
      : status === 'fading-out'
        ? 'Quitando…'
        : status === 'muted'
          ? 'Silenciado'
          : 'Música'

  const accessibleTitle = isPlayingVisual
    ? 'Reproduciendo música de fondo. Toca para quitarla suavemente.'
    : 'Música en pausa. Toca para reproducir.'

  return (
    <div ref={wrapperRef} className="ambient-sound-anchor">
      <button
        type="button"
        onClick={handleToggle}
        title={accessibleTitle}
        aria-label={accessibleTitle}
        aria-pressed={isPlayingVisual}
        className={`ambient-sound-btn is-${status}`}
      >
        <svg
          viewBox="0 0 24 24"
          width={14}
          height={14}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="ambient-speaker-icon"
          aria-hidden="true"
        >
          <path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor" />
          {isMuted ? (
            <path d="m16 9.5 4 5m0-5-4 5" />
          ) : (
            <>
              <path d="M15.5 8.8a4.5 4.5 0 0 1 0 6.4" />
              <path d="M18.4 6.2a8.2 8.2 0 0 1 0 11.6" />
            </>
          )}
        </svg>

        <span
          className={`ambient-eq ${isPlayingVisual ? 'is-active' : ''} ${
            isFading ? 'is-fading' : ''
          }`}
          aria-hidden="true"
        >
          <i />
          <i />
          <i />
          <i />
        </span>

        <span className="ambient-sound-label">{labelText}</span>
      </button>
    </div>
  )
}
