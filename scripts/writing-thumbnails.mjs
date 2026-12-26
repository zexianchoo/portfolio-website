// Run manually from the portfolio root. The website builds from the resulting WebP.
import { join } from 'node:path'
import sharp from 'sharp'

const posts = process.argv[2]
if (!posts) throw new Error('Usage: node scripts/writing-thumbnails.mjs /path/to/hugo/content/posts')

// Row-major order matches the background positions in RightPanel.tsx.
const tiles = [
  ['public/writing/herdr-tab-titles.png'],
  ['public/writing/jcode-tps.png'],
  ['public/writing/hermes.png'],
  ['public/writing/todochoo.webp'],
  [join(posts, 'eink-messenger/app-icon.webp')],
  ['public/writing/aoc-media.webp'],
  [join(posts, 'bus-esp32/cover-ai.jpg'), 'left'],
  [join(posts, 'pidgty/app-icon.png')],
  [join(posts, 'homelab-migration-2026/cover-ai.jpg'), 'right'],
]
const size = 80
const layers = await Promise.all(tiles.map(async ([path, position], index) => ({
  input: await sharp(path).resize(size, size, { position }).png().toBuffer(),
  left: (index % 3) * size,
  top: Math.floor(index / 3) * size,
})))
await sharp({ create: { width: 3 * size, height: 3 * size, channels: 4, background: 'transparent' } })
  .composite(layers)
  .webp({ quality: 92, effort: 6 })
  .toFile('src/assets/writing-thumbnails.webp')
