import { cn } from '@/lib/utils'

/** 品牌标记：纯排印式单字形，无手绘 SVG。 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        'flex size-7 items-center justify-center rounded-lg bg-primary font-mono text-[11px] font-bold text-primary-foreground',
        className,
      )}
    >
      {'</>'}
    </span>
  )
}

export function BrandWordmark({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <BrandMark />
      <span className="text-[15px] font-semibold tracking-tight">
        AI Website Cloner
      </span>
    </span>
  )
}
