'use client'

import { useEffect, useRef, useState } from 'react'

// Looping flight footage behind the hero title. It fades in only once it is
// actually playing, so the topographic background underneath stays as the
// fallback while it loads, if it fails, under reduced motion or with the
// data saver on. Kept at low opacity over bedrock so it reads as a dark
// backdrop. The 640 px encode serves small screens.
const SOURCES = {
  small: '/videos/hero/hero-640.mp4',
  large: '/videos/hero/hero-854.mp4',
}

export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection?.saveData
    if (!reduce && !saveData) setEnabled(true)
  }, [])

  useEffect(() => {
    const video = ref.current
    if (!enabled || !video) return
    video.src = window.matchMedia('(min-width: 768px)').matches ? SOURCES.large : SOURCES.small
    video.play().catch(() => setPlaying(false))
  }, [enabled])

  if (!enabled) return null

  return (
    <video
      ref={ref}
      className={`pointer-events-none absolute inset-0 z-[1] h-full w-full object-cover transition-opacity duration-1000 ${
        playing ? 'opacity-40' : 'opacity-0'
      }`}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      onPlaying={() => setPlaying(true)}
      onError={() => setPlaying(false)}
    />
  )
}
