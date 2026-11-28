export interface MemoryPhoto {
  file: string
  alt: string
  caption?: string
}

// Add 2–4 files from public/photos. Keep the alt text specific to each image.
const configuredPhotos: readonly MemoryPhoto[] = [
  {
    file: 'college.jpeg',
    alt: 'just timepass...',
    caption: 'College days',
  },
  {
    file: 'tea.jpeg',
    alt: 'after college ',
    caption: 'delicious'
  },
]

declare const __LOCAL_PHOTO_FILES__: string[]

export const memoryPhotos = configuredPhotos.filter((photo) => __LOCAL_PHOTO_FILES__.includes(photo.file))
export const showDraftPhotos = import.meta.env.DEV
