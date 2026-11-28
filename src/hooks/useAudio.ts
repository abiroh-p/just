import { useEffect, useRef, useState } from 'react'
import { localAsset, storyConfig } from '../data/config'

declare const __LOCAL_AUDIO_FILES__: string[]

const track = storyConfig.audioFile && __LOCAL_AUDIO_FILES__.includes(storyConfig.audioFile)
  ? localAsset(storyConfig.audioFile)
  : null

export function useAudio() {
  const audio = useRef<HTMLAudioElement | null>(null)
  const desired = useRef(false)
  const [enabled, setEnabled] = useState(false)
  const [available, setAvailable] = useState(Boolean(track))

  useEffect(() => {
    function onVisibility() {
      if (document.hidden) audio.current?.pause()
      else if (desired.current) void audio.current?.play().catch(() => {
        if (!document.hidden && audio.current?.paused) {
          desired.current = false
          setEnabled(false)
        }
      })
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      audio.current?.pause()
    }
  }, [])

  async function toggle() {
    if (!track || !available) return
    if (desired.current) {
      desired.current = false
      audio.current?.pause()
      setEnabled(false)
      return
    }
    if (!audio.current) {
      const player = new Audio(track)
      player.loop = true
      player.volume = .55
      player.addEventListener('error', () => {
        desired.current = false
        setEnabled(false)
        setAvailable(false)
      }, { once: true })
      audio.current = player
    }
    desired.current = true
    setEnabled(true)
    try {
      await audio.current.play()
      if (!desired.current) audio.current.pause()
    } catch {
      // A second tap or a hidden tab can interrupt a pending play request.
      if (!document.hidden && audio.current.paused) {
        desired.current = false
        setEnabled(false)
      }
    }
  }

  return { available, enabled, toggle }
}
