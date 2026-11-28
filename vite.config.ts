import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { existsSync, readdirSync } from 'node:fs'

function publicFiles(directory: string) {
  const url = new URL(`./public/${directory}/`, import.meta.url)
  if (!existsSync(url)) return []
  return readdirSync(url, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    __LOCAL_AUDIO_FILES__: JSON.stringify(publicFiles('audio').map((name) => `audio/${name}`)),
    __LOCAL_PHOTO_FILES__: JSON.stringify(publicFiles('photos')),
  },
})
