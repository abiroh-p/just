import { Camera, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { localAsset } from '../data/config'
import { memoryPhotos, showDraftPhotos } from '../data/photos'
import type { MemoryPhoto } from '../data/photos'

const draft: MemoryPhoto[] = [
  { file: '', alt: 'Photo placeholder for college days', caption: 'College days' },
  { file: '', alt: 'Photo placeholder for a chyaa memory', caption: 'Chyaa after class' },
]
const photos = (memoryPhotos.length ? memoryPhotos : showDraftPhotos ? draft : []).slice(0, 4)

function MemoryImage({ photo, failed }: { photo: MemoryPhoto; failed: () => void }) {
  return <img src={localAsset(`photos/${photo.file}`)} alt={photo.alt} onError={failed} draggable={false} />
}

function PhotoLightbox({ photo, close, failed }: { photo: MemoryPhoto; close: () => void; failed: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const element = dialog.current
    element?.showModal()
    closeButton.current?.focus()
    return () => element?.close()
  }, [])

  return <dialog
    ref={dialog}
    className="photo-lightbox"
    aria-label={photo.caption ?? photo.alt}
    onCancel={(event) => { event.preventDefault(); close() }}
    onClick={(event) => { if (event.target === event.currentTarget) close() }}
  >
    <figure className="lightbox-paper">
      <button ref={closeButton} type="button" className="icon-button lightbox-close" aria-label="Close photo" onClick={close}>
        <X size={22} aria-hidden="true" />
      </button>
      <MemoryImage photo={photo} failed={failed} />
      {photo.caption && <figcaption>{photo.caption}</figcaption>}
    </figure>
  </dialog>
}

export function PolaroidGallery({ beat, onModalChange }: { beat: number; onModalChange: (open: boolean) => void }) {
  const [failed, setFailed] = useState<ReadonlySet<string>>(() => new Set())
  const [selected, setSelected] = useState<MemoryPhoto | null>(null)
  const opener = useRef<HTMLButtonElement | null>(null)

  function close() {
    setSelected(null)
    onModalChange(false)
    requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }))
  }

  function markFailed(photo: MemoryPhoto) {
    setFailed((previous) => new Set([...previous, photo.file]))
  }

  const available = photos.filter((photo) => !failed.has(photo.file))
  const visible = available.slice(0, beat === 0 ? 1 : available.length)
  if (!visible.length && !selected) return null

  return <>
    <div className={`polaroids ${visible.length > 2 ? 'polaroids-grid' : ''}`} aria-label="Memory photographs">
      {visible.map((photo, index) => photo.file ? (
        <button key={photo.file} className="polaroid" type="button" style={{ animationDelay: `${index * 95}ms` }}
          aria-label={`Enlarge photo: ${photo.caption ?? photo.alt}`}
          onClick={(event) => {
            opener.current = event.currentTarget
            setSelected(photo)
            onModalChange(true)
          }}>
          <span className="polaroid-image"><MemoryImage photo={photo} failed={() => markFailed(photo)} /></span>
          {photo.caption && <span>{photo.caption}</span>}
        </button>
      ) : (
        <div key={photo.alt} className="polaroid polaroid-placeholder" style={{ animationDelay: `${index * 95}ms` }}>
          <span className="polaroid-image" role="img" aria-label={photo.alt}><Camera size={26} aria-hidden="true" /></span>
          <span>{photo.caption}</span>
        </div>
      ))}
    </div>
    {selected && <PhotoLightbox photo={selected} close={close} failed={() => { markFailed(selected); close() }} />}
  </>
}
