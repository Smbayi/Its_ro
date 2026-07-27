import { useCallback, useEffect, useRef, useState } from 'react'
import { config } from '../config'

async function canPlay(url) {
  try {
    const res = await fetch(url, { method: 'HEAD' })
    return res.ok
  } catch {
    return false
  }
}

export function useMusic() {
  const romanticRef = useRef(null)
  const joyfulRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [mode, setMode] = useState('romantic')
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function setup() {
      const romanticSrc = (await canPlay(config.music.romantic))
        ? config.music.romantic
        : config.music.fallbackRomantic

      const joyfulSrc = (await canPlay(config.music.joyful))
        ? config.music.joyful
        : config.music.fallbackJoyful

      if (cancelled) return

      const romantic = new Audio(romanticSrc)
      romantic.loop = true
      romantic.volume = 0.42
      romantic.preload = 'auto'
      romanticRef.current = romantic

      const joyful = new Audio(joyfulSrc)
      joyful.loop = true
      joyful.volume = 0.48
      joyful.preload = 'auto'
      joyfulRef.current = joyful

      setReady(true)
    }

    setup()

    return () => {
      cancelled = true
      romanticRef.current?.pause()
      joyfulRef.current?.pause()
    }
  }, [])

  const play = useCallback(async (nextMode = mode) => {
    const romantic = romanticRef.current
    const joyful = joyfulRef.current
    if (!romantic || !joyful) return

    try {
      if (nextMode === 'joyful') {
        romantic.pause()
        joyful.currentTime = 0
        await joyful.play()
      } else {
        joyful.pause()
        await romantic.play()
      }
      setMode(nextMode)
      setIsPlaying(true)
    } catch {
      setIsPlaying(false)
    }
  }, [mode])

  const pause = useCallback(() => {
    romanticRef.current?.pause()
    joyfulRef.current?.pause()
    setIsPlaying(false)
  }, [])

  const toggle = useCallback(() => {
    if (isPlaying) pause()
    else play(mode)
  }, [isPlaying, mode, pause, play])

  const switchToJoyful = useCallback(async () => {
    await play('joyful')
  }, [play])

  return { isPlaying, toggle, play, pause, switchToJoyful, mode, ready }
}
