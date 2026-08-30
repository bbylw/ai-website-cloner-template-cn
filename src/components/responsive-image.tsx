import { cn } from '@/lib/utils'

type ResponsiveImageProps = {
  /** 不含扩展名与后缀的路径，如 /images/hero-clone-visual */
  src: string
  /** 兜底源，兼容性最好的 JPEG 单图，如 /images/optimized/hero-clone-visual-1280.jpg */
  fallback: string
  /** 由 scripts/optimize-images.mjs 生成的宽度档位 */
  widths: readonly number[]
  sizes: string
  width: number
  height: number
  alt: string
  className?: string
  /** 首屏关键图（LCP）：提升优先级并同步解码 */
  priority?: boolean
}

/**
 * 响应式图片：AVIF → WebP → JPEG 兜底。
 * 始终保留固有宽高，避免加载过程中的布局偏移。
 */
export function ResponsiveImage({
  src,
  fallback,
  widths,
  sizes,
  width,
  height,
  alt,
  className,
  priority = false,
}: ResponsiveImageProps) {
  const file = src.slice(src.lastIndexOf('/') + 1)
  const srcSet = (type: string) =>
    widths.map((w) => `/images/optimized/${file}-${w}.${type} ${w}w`).join(', ')

  return (
    // 装饰性底色：图片解码完成前先占位，避免深色页面上出现空洞
    <picture className="block bg-inset">
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet('webp')} sizes={sizes} />
      <img
        src={fallback}
        width={width}
        height={height}
        sizes={sizes}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding={priority ? 'sync' : 'async'}
        className={cn('block h-auto w-full', className)}
      />
    </picture>
  )
}
