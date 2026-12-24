import { BrandIcon } from '@/components/brand-icon'
import { Reveal } from '@/components/reveal'
import { Badge } from '@/components/ui/badge'
import { agents } from '@/lib/site-data'

export function Platforms() {
  return (
    <section id="platforms" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <Reveal>
        <h2 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
          支持的平台
        </h2>
        <p className="mt-4 max-w-[65ch] leading-relaxed text-muted-foreground">
          最佳效果使用 Claude Code + Opus 5.5。同样支持 Codex CLI、OpenCode 与
          Cursor。
        </p>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {agents.map((agent, i) => (
          <Reveal key={agent.name} delay={Math.min(i * 0.03, 0.2)}>
            <a
              href={agent.url}
              target="_blank"
              rel="noreferrer"
              className={
                agent.recommended
                  ? 'group flex h-full items-center gap-4 rounded-xl border border-primary/40 bg-primary/10 p-4 transition-colors duration-200 hover:border-primary/60 hover:bg-primary/15'
                  : 'group flex h-full items-center gap-4 rounded-xl border border-border/70 bg-card p-4 transition-colors duration-200 hover:border-primary/25 hover:bg-secondary/60'
              }
            >
              <BrandIcon
                slug={agent.icon}
                fallback={agent.name}
                size="lg"
                className="opacity-90 transition-opacity duration-200 group-hover:opacity-100"
              />
              <span className="flex min-w-0 flex-col items-start gap-1">
                <span className="truncate text-[15px] font-medium">
                  {agent.name}
                </span>
                {/* 两分支等高，卡片内的行数不一致时也不会错行 */}
                {agent.recommended ? (
                  <Badge className="min-h-5 bg-primary text-primary-foreground">
                    推荐 · Opus 5.5
                  </Badge>
                ) : (
                  <span className="flex min-h-5 items-center font-mono text-xs text-muted-foreground">
                    支持
                  </span>
                )}
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
