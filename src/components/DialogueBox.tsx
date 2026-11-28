import { useEffect, useMemo, useState } from 'react'

export function DialogueBox({ text, revealed, onReveal }: {
  text: string; revealed: boolean; onReveal: () => void
}) {
  const letters = useMemo(() => Array.from(text), [text])
  const [visible, setVisible] = useState(0)

  useEffect(() => {
    if (revealed) return
    let frame = 0
    const start = performance.now()
    const duration = Math.min(1200, letters.length * 24)
    function tick(now: number) {
      const progress = Math.min(1, (now - start) / duration)
      setVisible(Math.ceil(progress * letters.length))
      if (progress === 1) onReveal()
      else frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [letters.length, onReveal, revealed])

  return <span className="dialogue-copy" aria-hidden="true">
    <span className="dialogue-measure">{text}</span>
    <span className="dialogue-text">
      {revealed ? text : <>
        {letters.slice(0, visible).join('')}
        <span className="untyped">{letters.slice(visible).join('')}</span>
      </>}
    </span>
  </span>
}
