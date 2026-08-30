import { Play } from 'lucide-react'

import { Reveal } from '@/components/reveal'
import { ResponsiveImage } from '@/components/responsive-image'
import { VIDEO_URL } from '@/lib/site-data'

const COMPARISON_WIDTHS = [640, 960, 1280, 1664] as const

export function DemoSection() {
  return (
    <section
      id="demo"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <Reveal>
        <h2 className="max-w-[20ch] text-3xl font-semibold tracking-tight text-balance md:text-4xl">
          看它把真实网站变成干净的代码库
        </h2>
        <p className="mt-3 max-w-[65ch] leading-relaxed text-muted-foreground">
          左侧是原站，右侧是克隆结果。点击画面，在 YouTube 上观看完整演示。
        </p>
      </Reveal>
      <Reveal delay={0.1}>
        <a
          href={VIDEO_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="在 YouTube 观看完整演示视频"
          className="group mt-10 block overflow-hidden rounded-2xl border border-border/70 shadow-[0_32px_96px_-32px_oklch(0_0_0/60%)] transition-transform duration-300 hover:-translate-y-1 active:translate-y-0"
        >
          <div className="relative">
            <ResponsiveImage
              src="/images/comparison"
              fallback="/images/optimized/comparison-1280.jpg"
              widths={COMPARISON_WIDTHS}
              sizes="(min-width: 1280px) 1216px, 92vw"
              width={1664}
              height={936}
              alt="原站与克隆结果的并排对比截图"
            />
            <span className="absolute bottom-5 right-5 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_8px_28px_oklch(0.765_0.177_163.223/45%)] transition-transform duration-300 group-hover:scale-110">
              <Play className="size-6 translate-x-px" aria-hidden />
            </span>
          </div>
        </a>
      </Reveal>
    </section>
  )
}
