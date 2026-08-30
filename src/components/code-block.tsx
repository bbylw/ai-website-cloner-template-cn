import { AlertTriangle, Check, Copy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'

type CodeBlockProps = {
  code: string
  label?: string
  className?: string
}

type CopyState = 'idle' | 'copied' | 'error'

/** 非安全上下文下的降级复制：execCommand 已废弃，仅作为兜底路径。 */
function legacyCopy(text: string) {
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.top = '-9999px'
  document.body.appendChild(area)
  area.select()
  const ok = document.execCommand('copy')
  area.remove()
  return ok
}

async function writeClipboard(text: string) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // 权限被拒或非安全上下文时继续降级
    }
  }
  return legacyCopy(text)
}

/** 等宽代码块，带复制按钮与复制结果反馈。 */
export function CodeBlock({ code, label, className }: CodeBlockProps) {
  const [state, setState] = useState<CopyState>('idle')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    setState((await writeClipboard(code)) ? 'copied' : 'error')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState('idle'), 2000)
  }

  return (
    <div
      className={cn(
        'group/code relative overflow-hidden rounded-xl border border-border/70 bg-inset',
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
          aria-label="复制代码到剪贴板"
          className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground active:scale-[0.98]"
        >
          {state === 'copied' ? (
            <>
              <Check className="size-3.5 text-primary" aria-hidden />
              已复制
            </>
          ) : state === 'error' ? (
            <>
              <AlertTriangle
                className="size-3.5 text-destructive"
                aria-hidden
              />
              复制失败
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
      <span className="sr-only" aria-live="polite">
        {state === 'copied'
          ? '已复制到剪贴板'
          : state === 'error'
            ? '复制失败，请手动选择文本'
            : ''}
      </span>
    </div>
  )
}
