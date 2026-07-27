import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const imagesDir = path.join(__dirname, '..', 'public', 'images')
const outFile = path.join(__dirname, '..', 'src', 'data', 'images.js')

const extensions = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif'])

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
}

ensureDir(imagesDir)
ensureDir(path.dirname(outFile))

const files = fs
  .readdirSync(imagesDir)
  .filter((file) => extensions.has(path.extname(file).toLowerCase()))
  .sort((a, b) => a.localeCompare(b, 'fr'))

const list = files.map((file, index) => ({
  id: index + 1,
  src: `/images/${encodeURIComponent(file).replace(/%2F/g, '/')}`,
  alt: `Souvenir ${index + 1}`,
}))

const content = `/**
 * Généré automatiquement depuis /public/images
 * Relancez npm run dev ou npm run build après avoir ajouté des photos.
 */
export const images = ${JSON.stringify(list, null, 2)}

export default images
`

fs.writeFileSync(outFile, content, 'utf8')
console.log(`✨ ${list.length} image(s) détectée(s) dans public/images`)
