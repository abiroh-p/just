import { BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { signature } from '../data/config'
import { finalMessage, isStudyCue, note, story } from '../data/story'
import type { StoryPosition } from '../hooks/useStoryNavigation'
import { SceneArt } from '../illustrations/SceneArt'
import { DialogueBox } from './DialogueBox'
import { PolaroidGallery } from './PolaroidGallery'
import { Sprig } from './StoryCover'

const photoCue = 'photo-2'

function HandwrittenNote() {
  return <article className="handwritten" aria-labelledby="note-title">
    <span className="note-tape" aria-hidden="true" />
    <h2 id="note-title" tabIndex={-1}>A little note</h2>
    <p>{note.lines[0]}<br />{note.lines[1]}</p>
    <p>{note.lines[2]}<br />{note.lines[3]}</p>
    <p className="note-signature">— {signature}</p>
  </article>
}

function SceneProgress({ current }: { current: number }) {
  return <div className="progress-wrap" role="group" aria-label={`Scene ${current + 1} of ${story.length}`}>
    <ol className="scene-progress" aria-hidden="true">
      {story.map((scene, index) => <li key={scene.id} data-progress={index < current ? 'read' : index === current ? 'current' : 'upcoming'} />)}
    </ol>
    <span aria-hidden="true">{String(current + 1).padStart(2, '0')} <span className="progress-separator">/</span> {String(story.length).padStart(2, '0')}</span>
  </div>
}

export function StoryPlayer({ position, instant, next, back, replay, reveal }: {
  position: StoryPosition; instant: boolean; next: () => void; back: () => void
  replay: () => void; reveal: (revision: number) => void
}) {
  const { screen, scene, beat, revision, revealed } = position
  const currentScene = story[scene]
  const currentBeat = currentScene.beats[beat]
  const heading = useRef<HTMLHeadingElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const finishTyping = useCallback(() => reveal(revision), [reveal, revision])

  useEffect(() => {
    if (screen === 'note') panel.current?.querySelector<HTMLHeadingElement>('#note-title')?.focus({ preventScroll: true })
    else heading.current?.focus({ preventScroll: true })
  }, [screen])

  useEffect(() => {
    if (modalOpen) return
    function keyboard(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented) return
      if (!(event.target instanceof HTMLElement)) return
      if (event.target.closest('input, textarea, select, [contenteditable], dialog')) return
      const advance = event.key === 'ArrowRight'
        || (event.key === ' ' && !event.target.closest('button, a'))
      if (event.key !== 'ArrowLeft' && !advance) return
      event.preventDefault()
      if (event.repeat) return
      if (event.key === 'ArrowLeft') back()
      else next()
    }
    window.addEventListener('keydown', keyboard)
    return () => window.removeEventListener('keydown', keyboard)
  }, [back, modalOpen, next])

  const end = screen === 'end'
  const showingNote = screen === 'note'
  const nextLabel = showingNote ? 'Continue'
    : revealed && beat === currentScene.beats.length - 1 && scene < story.length - 1 ? 'Next scene' : 'Continue'
  const artCue = showingNote ? 'hold-note' : end ? undefined : currentBeat.cue
  const artKey = isStudyCue(artCue) ? 'ending-study' : currentScene.id

  return <>
    <section className={`book-frame story-frame ${end ? 'is-ending' : ''}`} aria-labelledby="scene-heading">
      <div className={`scene-picture picture-${currentScene.id}`}>
        <AnimatePresence initial={false}>
          <motion.div key={artKey} className="scene-layer"
            initial={instant ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: instant ? 0 : .62, ease: 'easeInOut' }}
          >
            <SceneArt scene={currentScene.id} cue={artCue} index={beat} />
          </motion.div>
        </AnimatePresence>
        {currentScene.id === 'memories' && <PolaroidGallery beat={currentBeat.cue === photoCue ? 1 : 0} onModalChange={setModalOpen} />}
      </div>
      <div className="reader-panel" ref={panel}>
        <div className="reader-main">
          {end ? <div className="end-message">
            <Sprig />
            <h1 id="scene-heading" ref={heading} tabIndex={-1}>{finalMessage.title}</h1>
            <p className="end-aside">{finalMessage.aside}</p>
            <p className="end-goodbye">{finalMessage.goodbye}</p>
            <p className="end-signature">{finalMessage.signature}</p>
          </div> : <>
            <div className="chapter-heading">
              <span className="chapter-kicker">Scene {String(scene + 1).padStart(2, '0')}</span>
              <h1 id="scene-heading" ref={heading} tabIndex={-1}>{currentScene.title}</h1>
            </div>
            {showingNote ? <HandwrittenNote /> : <>
              <span className="ink-rule" aria-hidden="true" />
              <div className="dialogue-block">
                <p className="sr-only" aria-live="polite" aria-atomic="true">{currentBeat.text}</p>
                <button type="button" tabIndex={-1} className="dialogue-tap" aria-label="Continue dialogue"
                  onClick={() => { next(); heading.current?.focus({ preventScroll: true }) }}>
                  <DialogueBox key={revision} text={currentBeat.text} revealed={revealed || instant} onReveal={finishTyping} />
                </button>
              </div>
            </>}
          </>}
        </div>
        <nav className="reader-controls" aria-label="Story controls">
          <button type="button" className="secondary-button" aria-label="Back" onClick={back}>
            <ChevronLeft size={17} aria-hidden="true" /> Back
          </button>
          {end ? <button type="button" className="secondary-button replay-button" onClick={replay}>
            <RotateCcw size={17} aria-hidden="true" /> Replay
          </button> : <button type="button" className="primary-button continue-button" onClick={next}>
            {nextLabel} <ChevronRight size={18} aria-hidden="true" />
          </button>}
        </nav>
      </div>
    </section>
    <footer className="book-footer">
      <SceneProgress current={scene} />
      <span className="keyboard-hint"><BookOpen size={14} strokeWidth={1.6} aria-hidden="true" /> <kbd>←</kbd><kbd>→</kbd> to turn the page</span>
    </footer>
  </>
}
