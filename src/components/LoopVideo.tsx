import { useEffect, useRef, useState } from 'react'
import type { LoopSource } from '../data/media'
import { useI18n } from '../i18n/context'
import s from './LoopVideo.module.css'

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Gravação de tela em loop, sem áudio. Só baixa e toca quando aparece na tela,
 * pausa ao sair e não toca sozinha com "reduzir movimento" ligado.
 */
export function LoopVideo({
  source,
  label,
  className,
}: {
  source: LoopSource
  label: string
  className?: string
}) {
  const { t } = useI18n()
  const ref = useRef<HTMLVideoElement>(null)
  const [paused, setPaused] = useState(true)
  const userPaused = useRef(reducedMotion())

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused.current) {
          video.play().catch(() => setPaused(true))
        } else if (!entry.isIntersecting) {
          video.pause()
        }
      },
      { threshold: 0.35 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  const toggle = () => {
    const video = ref.current
    if (!video) return
    if (video.paused) {
      userPaused.current = false
      video.play().catch(() => setPaused(true))
    } else {
      userPaused.current = true
      video.pause()
    }
  }

  return (
    <div className={`${s.frame} ${className ?? ''}`}>
      <video
        ref={ref}
        className={s.video}
        width={source.width}
        height={source.height}
        poster={source.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
      >
        <source src={source.webm} type='video/webm; codecs="av01.0.05M.08"' />
        <source src={source.mp4} type="video/mp4" />
      </video>
      <button
        type="button"
        className={s.toggle}
        onClick={toggle}
        aria-label={paused ? t.video.play : t.video.pause}
      >
        {paused ? (
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
          </svg>
        ) : (
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor" />
          </svg>
        )}
      </button>
    </div>
  )
}
