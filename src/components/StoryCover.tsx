import { BookOpen } from 'lucide-react'
import { storyConfig } from '../data/config'
import { CoverArt } from '../illustrations/CoverArt'
import { Leaves, Spark } from '../illustrations/props'

export function Sprig({ className = '' }: { className?: string }) {
  return <svg className={className} width="66" height="38" viewBox="0 0 66 38" aria-hidden="true">
    <Leaves x={5} y={30} scale={.9} /><Spark x={61} y={9} scale={.43} color="#b3825e" />
  </svg>
}

export function StoryCover({ open }: { open: () => void }) {
  const words = storyConfig.title.split(' ')
  const halfway = Math.ceil(words.length / 2)
  const firstLine = words.slice(0, halfway).join(' ')
  const secondLine = words.slice(halfway).join(' ')

  return (
    <section className="book-frame cover-frame" aria-labelledby="cover-title">
      <div className="cover-copy">
        <div className="cover-copy-inner">
          <Sprig className="cover-sprig" />
          <h1 id="cover-title"><span>{firstLine}</span> <em>{secondLine}</em></h1>
          <p className="cover-dedication">For {storyConfig.friendName}</p>
          <button type="button" className="primary-button cover-open" onClick={open}>
            <BookOpen size={19} strokeWidth={1.65} aria-hidden="true" /> Open
          </button>
        </div>
        <svg className="cover-rule" width="112" height="12" viewBox="0 0 112 12" aria-hidden="true">
          <path d="M0 6q23-1 43 0m26 0q22 1 43 0" fill="none" stroke="#bd9f83" />
          <path d="m56 2 4 4-4 4-4-4Z" fill="#bd9f83" />
        </svg>
      </div>
      <div className="cover-picture"><CoverArt /></div>
    </section>
  )
}
