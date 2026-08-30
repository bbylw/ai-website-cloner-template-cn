import { Ban, Rocket } from 'lucide-react'

import { Reveal } from '@/components/reveal'

const useCases = [
  {
    title: '平台迁移',
    desc: '把你拥有的站点从 WordPress、Webflow 或 Squarespace 重建成现代的 Next.js 代码库。',
  },
  {
    title: '丢失源码',
    desc: '站点还在线，但仓库没了、开发者离职了，或技术栈老旧。用现代格式把代码找回来。',
  },
  {
    title: '学习',
    desc: '通过真实的代码，剖析生产站点如何实现特定布局、动画和响应式行为。',
  },
] as const

const notFor = [
  {
    title: '钓鱼或冒充',
    desc: '本项目不得用于欺骗目的、冒充或任何违法活动。',
  },
  {
    title: '把他人的设计据为己有',
    desc: '商标、品牌素材和原创文案归其所有者所有。',
  },
  {
    title: '违反服务条款',
    desc: '有些站点明确禁止抓取或复制。请先确认。',
  },
] as const

export function Scenarios() {
  return (
    <section id="scenarios" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <Reveal>
        <h2 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
          把能力用在明处
        </h2>
      </Reveal>

      <div className="mt-10 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal delay={0.05}>
          <div className="flex h-full flex-col rounded-2xl border border-border/70 bg-card p-6 md:p-8">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-primary/12 text-primary">
                <Rocket className="size-5" strokeWidth={1.75} aria-hidden />
              </span>
              <h3 className="text-xl font-semibold tracking-tight">
                使用场景
              </h3>
            </div>
            <ul className="mt-6 flex flex-col">
              {useCases.map((item, i) => (
                <li
                  key={item.title}
                  className={
                    i > 0
                      ? 'mt-5 border-t border-border/50 pt-5'
                      : ''
                  }
                >
                  <p className="font-medium">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {item.desc}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex h-full flex-col rounded-2xl border border-destructive/25 bg-destructive/5 p-6 md:p-8">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-destructive/15 text-destructive">
                <Ban className="size-5" strokeWidth={1.75} aria-hidden />
              </span>
              <h3 className="text-xl font-semibold tracking-tight">
                不适用于
              </h3>
            </div>
            <ul className="mt-6 flex flex-col">
              {notFor.map((item, i) => (
                <li
                  key={item.title}
                  className={i > 0 ? 'mt-5 border-t border-border/50 pt-5' : ''}
                >
                  <p className="font-medium">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {item.desc}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
