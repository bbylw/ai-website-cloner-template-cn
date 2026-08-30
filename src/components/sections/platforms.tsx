import { useState } from 'react'

import { Reveal } from '@/components/reveal'
import { Badge } from '@/components/ui/badge'
import { agents, type Agent } from '@/lib/site-data'

function AgentLogo({ agent }: { agent: Agent }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <span
        aria-hidden
        className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-secondary font-mono text-sm font-semibold text-foreground/80"
      >
        {agent.name.charAt(0)}
      </span>
    )
  }

  return (
    <img
      src={`https://cdn.simpleicons.org/${agent.icon}/ffffff`}
      alt=""
      width={36}
      height={36}
      loading="lazy"
      onError={() => setFailed(true)}
      className="size-9 shrink-0 object-contain opacity-90"
    />
  )
}

export function Platforms() {
  return (
    <section id="platforms" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <Reveal>
        <h2 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
          支持的平台
        </h2>
        <p className="mt-4 max-w-[65ch] leading-relaxed text-muted-foreground">
          最佳效果使用 Claude Code + Opus 5。同样支持 Codex、Cursor、Gemini
          等主流编码代理。
        </p>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {agents.map((agent, i) => (
          <Reveal key={agent.name} delay={Math.min(i * 0.03, 0.2)}>
            <a
              href={agent.url}
              target="_blank"
              rel="noreferrer"
              className={
                agent.recommended
                  ? 'flex h-full items-center gap-4 rounded-xl border border-primary/40 bg-primary/10 p-4 transition-colors duration-200 hover:bg-primary/15'
                  : 'flex h-full items-center gap-4 rounded-xl border border-border/70 bg-card p-4 transition-colors duration-200 hover:border-border hover:bg-secondary/60'
              }
            >
              <AgentLogo agent={agent} />
              <span className="flex min-w-0 flex-col items-start gap-1">
                <span className="truncate text-[15px] font-medium">
                  {agent.name}
                </span>
                {agent.recommended ? (
                  <Badge className="bg-primary text-primary-foreground">
                    推荐 · Opus 5
                  </Badge>
                ) : (
                  <span className="font-mono text-xs text-muted-foreground">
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
