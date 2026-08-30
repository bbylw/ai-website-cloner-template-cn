import { Play } from 'lucide-react'
import type { CSSProperties } from 'react'

import { ResponsiveImage } from '@/components/responsive-image'
import { Button } from '@/components/ui/button'
import { TEMPLATE_URL, VIDEO_URL } from '@/lib/site-data'

const TYPED_COMMAND = '/clone-website https://target-site.com'
const HERO_WIDTHS = [640, 960, 1280, 1536] as const

/**
 * 纯 CSS 打字机：无定时器、无逐帧重渲染。
 * 只注入自定义属性，真正的 animation 交给样式表，便于 reduce-motion 统一降级。
 */
const typingStyle = {
  '--typed-length': `${TYPED_COMMAND.length}ch`,
  '--typed-anim': `typing 2.1s steps(${TYPED_COMMAND.length}, end) 0.25s backwards`,
} as CSSProperties

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(60%_50%_at_50%_0%,oklch(0.765_0.177_163.223/7%),transparent_70%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8 lg:pb-28 lg:pt-20">
        <div className="anim-enter max-w-[640px]">
          <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-secondary/60 px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden />
            GitHub 开源项目 · MIT 协议
          </span>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.12] tracking-tighter text-balance md:text-5xl lg:text-6xl">
            一条命令，
            <br className="hidden md:block" />
            克隆<span className="text-primary">任意网站</span>
          </h1>
          <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-muted-foreground md:text-lg">
            把目标网址交给你的 AI 编码代理，看它把整个网站重建成一个干净的
            Next.js 应用。
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="h-11 px-6 text-[15px]">
              <a href={TEMPLATE_URL} target="_blank" rel="noreferrer">
                使用此模板
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-11 px-6 text-[15px]"
            >
              <a href={VIDEO_URL} target="_blank" rel="noreferrer">
                <Play data-icon="inline-start" aria-hidden />
                观看演示
              </a>
            </Button>
          </div>
        </div>

        <figure className="anim-enter anim-enter-delay">
          <div className="relative overflow-hidden rounded-2xl border border-border/70 shadow-[0_24px_80px_-24px_oklch(0.765_0.177_163.223/18%)]">
            <ResponsiveImage
              src="/images/hero-clone-visual"
              fallback="/images/optimized/hero-clone-visual-1280.jpg"
              widths={HERO_WIDTHS}
              sizes="(min-width: 1024px) 45vw, 92vw"
              width={1536}
              height={1024}
              alt="AI 代理扫描网页线框并重建为现代 Next.js 组件的概念图"
              priority
            />
            <div
              aria-hidden
              className="anim-scan pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent"
            />
          </div>
          <figcaption className="mt-4 flex items-center gap-3 rounded-xl border border-border/70 bg-inset px-4 py-3 font-mono text-[13px]">
            <span className="text-primary" aria-hidden>
              $
            </span>
            <span
              className="anim-typing inline-block min-w-0 overflow-hidden align-bottom whitespace-nowrap text-foreground/90"
              style={typingStyle}
            >
              {TYPED_COMMAND}
            </span>
            <span
              className="anim-caret ml-px inline-block h-4 w-[7px] shrink-0 bg-primary"
              aria-hidden
            />
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
