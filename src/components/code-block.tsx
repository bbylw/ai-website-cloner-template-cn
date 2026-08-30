import { Check, Copy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'

type CodeBlockProps = {
  code: string
  label?: string
  className?: string
}

/** 等宽代码块，带复制按钮与复制成功反馈。 */
export function CodeBlock({ code, label, className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div
      className={cn(
        'group/code relative overflow-hidden rounded-xl border border-border/70 bg-[oklch(0.16_0.005_285.823)]',
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-border/50 px-4 py-2">
        <span className="font-mono text-[11px] tracking-wide text-muted-foreground">
          {label ?? 'terminal'}
        </span>
        <button
          type="button"
          onClick={copy}
          aria-label="复制到剪贴板"
          className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground active:scale-[0.98]"
        >
          {copied ? (
            <>
              <Check className="size-3.5 text-primary" aria-hidden />
              已复制
            </>
          ) : (
            <>
              <Copy className="size-3.5" aria-hidden />
              复制
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[13px] leading-relaxed text-foreground/90">
        <code>{code}</code>
      </pre>
    </div>
  )
}
