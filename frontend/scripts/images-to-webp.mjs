// Convertit les PNG/JPG/GIF de src/assets/images en WebP (redimensionnés) et génère public/og-image.jpg
// Usage : node scripts/images-to-webp.mjs
import sharp from 'sharp'
sharp.cache(false) // évite les fichiers verrouillés sous Windows
import { readdir, stat, unlink } from 'node:fs/promises'
import path from 'node:path'

const dir = path.resolve('src/assets/images')
// largeur max par image (défaut 1920)
const maxWidth = { 'chlo.jpg': 800, 'chloe_sol.png': 1200, 'scroll-down.gif': 100 }

for (const file of await readdir(dir)) {
  const ext = path.extname(file).toLowerCase()
  if (!['.png', '.jpg', '.jpeg', '.gif'].includes(ext)) continue
  const src = path.join(dir, file)
  const out = path.join(dir, path.basename(file, path.extname(file)) + '.webp')
  const animated = ext === '.gif'
  await sharp(src, { animated })
    .rotate()
    .resize({ width: maxWidth[file] ?? 1920, withoutEnlargement: true })
    .webp({ quality: 78, effort: 6 })
    .toFile(out)
  const before = (await stat(src)).size, after = (await stat(out)).size
  console.log(`${file} ${(before / 1024).toFixed(0)} Ko -> ${path.basename(out)} ${(after / 1024).toFixed(0)} Ko`)
  await unlink(src)
}

// Image de partage réseaux sociaux 1200x630
const logo = await sharp(path.join(dir, 'logo-grey.webp')).resize({ width: 260 }).png().toBuffer()
await sharp(path.join(dir, 'chlo.webp'))
  .resize(1200, 630, { fit: 'cover', position: 'attention' })
  .composite([{ input: logo, gravity: 'southeast' }])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(path.resolve('public/og-image.jpg'))
console.log('public/og-image.jpg généré')
