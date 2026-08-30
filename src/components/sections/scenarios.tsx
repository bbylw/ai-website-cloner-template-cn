import { Ban, Rocket } from 'lucide-react'

import { Reveal } from '@/components/reveal'
import { notForCases, useCases } from '@/lib/site-data'

export function Scenarios() {
  return (
    <section
      id="scenarios"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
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
              {notForCases.map((item, i) => (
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
