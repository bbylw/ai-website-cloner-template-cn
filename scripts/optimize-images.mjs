/**
 * 把源图（assets/images）转成多尺寸 AVIF / WebP，另生成一张 JPEG 兜底图。
 *
 * 用法：bun run images
 *
 * 产物（进入 public/，随构建发布）：
 *   public/images/optimized/{name}-{width}.{avif,webp}
 *   public/images/optimized/{name}-1280.jpg   兜底源
 *   public/seo/og-image.jpg                   社交分享图
 *
 * 源图留在 assets/ 下，不会被 Vite 复制到 dist。
 */
import { mkdir, readdir, stat } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const ROOT = path.resolve(import.meta.dirname, '..')
const SRC_DIR = path.join(ROOT, 'assets/images')
const OUT_DIR = path.join(ROOT, 'public/images/optimized')
const SEO_DIR = path.join(ROOT, 'public/seo')

const WIDTHS = [640, 960, 1280, 1920, 2560]
/** 兜底图宽度：兼容性最好的 JPEG，只出一张 */
const FALLBACK_WIDTH = 1280

const FORMATS = [
  ['avif', { quality: 52, effort: 4 }],
  ['webp', { quality: 76 }],
]

const kb = (bytes) => `${(bytes / 1024).toFixed(1)}KB`

async function main() {
  await mkdir(OUT_DIR, { recursive: true })
  await mkdir(SEO_DIR, { recursive: true })

  const files = (await readdir(SRC_DIR)).filter((f) =>
    /\.(png|jpe?g|webp)$/i.test(f),
  )

  for (const file of files) {
    const base = file.replace(/\.[^.]+$/, '')
    const input = path.join(SRC_DIR, file)
    const { width = 0 } = await sharp(input).metadata()
    const targets = WIDTHS.filter((w) => w < width)
    targets.push(width)

    console.log(`\n${file} (${width}px 宽)`)
    for (const target of targets) {
      for (const [ext, options] of FORMATS) {
        const dest = path.join(OUT_DIR, `${base}-${target}.${ext}`)
        await sharp(input)
          .resize({ width: target, withoutEnlargement: true })
          .toFormat(ext, options)
          .toFile(dest)
        console.log(`  ${base}-${target}.${ext}  ${kb((await stat(dest)).size)}`)
      }
    }

    const fallback = path.join(OUT_DIR, `${base}-${FALLBACK_WIDTH}.jpg`)
    await sharp(input)
      .resize({ width: FALLBACK_WIDTH, withoutEnlargement: true })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(fallback)
    console.log(`  ${base}-${FALLBACK_WIDTH}.jpg  ${kb((await stat(fallback)).size)}`)
  }

  const og = path.join(SEO_DIR, 'og-image.jpg')
  await sharp(path.join(SRC_DIR, 'comparison.png'))
    .resize(1200, 630, { fit: 'cover', position: 'top' })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(og)
  console.log(`\nog-image.jpg  ${kb((await stat(og)).size)}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
