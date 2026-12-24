import {
  ArrowDown,
  ChevronRight,
  CircleCheck,
} from 'lucide-react'
import { Fragment } from 'react'

import { Reveal } from '@/components/reveal'
import { pipelineStages } from '@/lib/site-data'

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-border/60 bg-card/40">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
            工作原理
          </h2>
          <p className="mt-4 max-w-[65ch] leading-relaxed text-muted-foreground">
            /clone-website 技能遵循四个步骤。
          </p>
        </Reveal>

        <div className="mt-12 flex flex-col lg:flex-row lg:items-stretch">
          {pipelineStages.map((stage, i) => {
            const Icon = stage.icon
            const last = i === pipelineStages.length - 1
            return (
              <Fragment key={stage.name}>
                <Reveal delay={i * 0.08} className="min-w-0 flex-1">
                  <div className="flex h-full flex-col rounded-xl border border-border/70 bg-background p-5">
                    <div className="flex items-center gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary">
                        <Icon
                          className="size-[18px]"
                          strokeWidth={1.75}
                          aria-hidden
                        />
                      </span>
                      <h3 className="font-semibold tracking-tight">
                        {stage.name}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {stage.desc}
                    </p>
                  </div>
                </Reveal>
                {!last ? (
                  <div
                    aria-hidden
                    className="flex shrink-0 items-center justify-center py-2 lg:px-1.5 lg:py-0"
                  >
                    <ArrowDown
                      className="size-4 text-primary/60 lg:hidden"
                      strokeWidth={1.75}
                    />
                    <ChevronRight
                      className="hidden size-4 text-primary/60 lg:block"
                      strokeWidth={1.75}
                    />
                  </div>
                ) : null}
              </Fragment>
            )
          })}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-12 flex max-w-[72ch] items-start gap-3 text-sm leading-relaxed text-muted-foreground">
            <CircleCheck
              className="mt-0.5 size-4 shrink-0 text-primary"
              strokeWidth={1.75}
              aria-hidden
            />
            使用源站实际加载的字体、图片、SVG 与文本，配合 Framer
            与动效站点的专项检查参考；交付包含路由映射、运行说明、桌面/移动端对比截图与仍存在的差异。
          </p>
        </Reveal>
      </div>
    </section>
  )
}
