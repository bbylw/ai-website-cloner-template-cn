import { cva } from 'class-variance-authority'

import { cn } from '@/lib/utils'

/**
 * 已本地化的品牌图标（public/brand/{slug}.svg）。
 * 未收录的 slug 走首字母回退，绝不向第三方 CDN 发起请求。
 */
const LOCAL_ICONS = new Set([
  'amazonq',
  'anthropic',
  'augmentcode',
  'claude',
  'cline',
  'continue',
  'cursor',
  'discord',
  'github',
  'githubcopilot',
  'googlegemini',
  'kiro',
  'lucide',
  'nextdotjs',
  'opencode',
  'openai',
  'roocode',
  'shadcnui',
  'tailwindcss',
  'windsurf',
])

export type BrandIconSize = 'sm' | 'md' | 'lg'

const IMG_SIZE: Record<BrandIconSize, string> = {
  sm: 'size-4',
  md: 'size-5',
  lg: 'size-9',
}

const PIXELS: Record<BrandIconSize, number> = { sm: 16, md: 20, lg: 36 }

const fallbackVariants = cva(
  'inline-flex shrink-0 items-center justify-center rounded-lg border border-border/70 bg-secondary font-mono font-semibold text-foreground/80',
  {
    variants: {
      size: {
        sm: 'size-4 rounded text-[9px]',
        md: 'size-5 rounded-md text-[10px]',
        lg: 'size-9 text-sm',
      },
    },
    defaultVariants: { size: 'md' },
  },
)

type BrandIconProps = {
  /** Simple Icons 的 slug，对应 public/brand/{slug}.svg */
  slug: string
  /** 图标尺寸：sm 16px / md 20px / lg 36px */
  size?: BrandIconSize
  /** 无本地图标时的回退字母，默认取 slug 首字母 */
  fallback?: string
  className?: string
}

/**
 * 品牌标志。图标始终为装饰性元素（alt 为空），语义由外层链接的可访问名称承载。
 */
export function BrandIcon({ slug, size = 'md', fallback, className }: BrandIconProps) {
  if (!LOCAL_ICONS.has(slug)) {
    return (
      <span aria-hidden className={cn(fallbackVariants({ size }), className)}>
        {(fallback ?? slug.charAt(0)).toUpperCase()}
      </span>
    )
  }

  const px = PIXELS[size]
  return (
    <img
      src={`/brand/${slug}.svg`}
      alt=""
      width={px}
      height={px}
      loading="lazy"
      decoding="async"
      className={cn(IMG_SIZE[size], 'shrink-0 object-contain', className)}
    />
  )
}
