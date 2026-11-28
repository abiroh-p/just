import { Volume2, VolumeX } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { StoryCover } from './components/StoryCover'
import { StoryPlayer } from './components/StoryPlayer'
import { localAsset, signature } from './data/config'
import { useAudio } from './hooks/useAudio'
import { useStoryNavigation } from './hooks/useStoryNavigation'

export default function App() {
  const instant = Boolean(useReducedMotion())
  const [position, dispatch] = useStoryNavigation()
  const [hidden, setHidden] = useState(document.hidden)
  const audio = useAudio()
  const main = useRef<HTMLElement>(null)
  const hasOpened = useRef(false)
  const cover = position.screen === 'cover'

  useEffect(() => {
    function visibility() { setHidden(document.hidden) }
    document.addEventListener('visibilitychange', visibility)
    return () => document.removeEventListener('visibilitychange', visibility)
  }, [])

  useEffect(() => {
    if (!cover) hasOpened.current = true
    if (hasOpened.current) {
      if (cover) main.current?.querySelector('button')?.focus({ preventScroll: true })
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [cover, position.scene, position.screen])

  const next = useCallback(() => dispatch({ type: 'next', instant }), [instant])
  const back = useCallback(() => dispatch({ type: 'back' }), [])
  const replay = useCallback(() => dispatch({ type: 'replay' }), [])
  const reveal = useCallback((revision: number) => dispatch({ type: 'reveal', revision }), [])
  const SoundIcon = audio.enabled ? Volume2 : VolumeX

  return <div className="app-shell" data-paused={hidden}>
    <header className="site-header">
      <div className="author-mark">
        <img src={localAsset('favicon/chyaa.svg')} width="39" height="39" alt="" />
        <span>From {signature}</span>
      </div>
      {audio.available && <button type="button" className="audio-button" aria-label="Background music"
        aria-pressed={audio.enabled} onClick={() => { void audio.toggle() }}>
        <SoundIcon size={18} strokeWidth={1.7} aria-hidden="true" />
        <span>Sound {audio.enabled ? 'on' : 'off'}</span>
      </button>}
    </header>
    <main className="book-main" ref={main}>
      {cover ? <StoryCover open={() => dispatch({ type: 'open', instant })} />
        : <StoryPlayer position={position} instant={instant} next={next} back={back} replay={replay} reveal={reveal} />}
    </main>
  </div>
}
