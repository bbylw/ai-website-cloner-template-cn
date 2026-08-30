import { BrandIcon } from '@/components/brand-icon'

import { Reveal } from '@/components/reveal'
import { Button } from '@/components/ui/button'
import { DISCORD_URL, REPO_URL, TEMPLATE_URL } from '@/lib/site-data'

export function CtaBand() {
  return (
    <section className="border-t border-border/60">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-[linear-gradient(135deg,oklch(0.765_0.177_163.223/12%),transparent_45%),var(--color-card)] p-8 text-center md:p-14">
            <h2 className="mx-auto max-w-[24ch] text-3xl font-semibold tracking-tight text-balance md:text-4xl">
              准备好把网站交给 AI 重建了吗？
            </h2>
            <p className="mx-auto mt-4 max-w-[52ch] leading-relaxed text-muted-foreground">
              基于模板创建副本，把网址交给你的 AI 代理，剩下的交给流水线。
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg" className="h-11 px-6 text-[15px]">
                <a href={TEMPLATE_URL} target="_blank" rel="noreferrer">
                  <BrandIcon slug="github" label="GitHub" />
                  使用此模板
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-11 px-6 text-[15px]">
                <a href={DISCORD_URL} target="_blank" rel="noreferrer">
                  <BrandIcon slug="discord" label="Discord" />
                  加入社区
                </a>
              </Button>
            </div>
            <p className="mt-6 font-mono text-xs text-muted-foreground">
              <a href={REPO_URL} target="_blank" rel="noreferrer" className="underline-offset-4 hover:text-foreground hover:underline">
                {REPO_URL.replace('https://', '')}
              </a>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
