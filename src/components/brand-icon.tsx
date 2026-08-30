import { useState } from 'react'

import { cn } from '@/lib/utils'

type BrandIconProps = {
  slug: string
  label: string
  className?: string
}

/** 品牌图标：来自 Simple Icons CDN 的真实 SVG 标志，加载失败时不渲染。 */
export function BrandIcon({ slug, label, className }: BrandIconProps) {
  const [failed, setFailed] = useState(false)
  if (failed) return null
  return (
    <img
      src={`https://cdn.simpleicons.org/${slug}/ffffff`}
      alt=""
      aria-label={label}
      width={16}
      height={16}
      loading="lazy"
      onError={() => setFailed(true)}
      className={cn('size-4 shrink-0 object-contain', className)}
    />
  )
}
