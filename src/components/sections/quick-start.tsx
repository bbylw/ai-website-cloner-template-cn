import { AlertTriangle, CircleCheck } from 'lucide-react'

import { CodeBlock } from '@/components/code-block'
import { Reveal } from '@/components/reveal'
import { Separator } from '@/components/ui/separator'
import { prerequisites, quickStartSteps } from '@/lib/site-data'

export function QuickStart() {
  return (
    <section
      id="quick-start"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:gap-16">
        <div className="lg:sticky lg:top-24">
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
              快速开始
            </h2>
            <p className="mt-4 max-w-[42ch] leading-relaxed text-muted-foreground">
              两步跑通完整流程：先搭建项目，再用一条命令克隆网站。
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <ul className="mt-8 flex flex-col gap-2.5">
              {prerequisites.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-foreground/85"
                >
                  <CircleCheck
                    className="size-4 shrink-0 text-primary"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8 rounded-xl border border-primary/25 bg-primary/8 p-5">
              <div className="flex items-center gap-2 text-sm font-medium text-primary">
                <AlertTriangle className="size-4" aria-hidden />
                重要
              </div>
              <p className="mt-2 text-sm leading-relaxed text-foreground/85">
                项目应作为独立工程存放在自己的文件夹里，并移除 origin
                remote；不要把克隆产物通过 Pull Request 提交回上游模板仓库。
              </p>
            </div>
          </Reveal>
        </div>

        <ol className="flex flex-col">
          {quickStartSteps.map((step, i) => (
            <li key={step.title}>
              {i > 0 ? <Separator className="bg-border/60" /> : null}
              <Reveal className="py-6">
                {/* 序号占一列，描述与代码块对齐到第二列，避免写死缩进值 */}
                <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2">
                  <span className="font-mono text-sm leading-7 text-primary">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-lg leading-7 font-semibold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="col-start-2 leading-relaxed text-muted-foreground">
                    {step.desc}
                  </p>
                  {step.command ? (
                    <div className="col-start-2 mt-2">
                      <CodeBlock code={step.command} label={step.lang} />
                    </div>
                  ) : null}
                </div>
              </Reveal>
            </li>
          ))}
          <li>
            <Separator className="bg-border/60" />
            <Reveal className="py-6">
              <p className="text-sm leading-relaxed text-muted-foreground">
                项目只维护一份可移植技能 <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-[13px] text-foreground">.agents/skills/clone-website/</code>：Codex、Cursor 与 OpenCode 直接读取，Claude Code 通过 <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-[13px] text-foreground">.claude/commands/clone-website.md</code> 桥接调用。项目说明位于 AGENTS.md。
              </p>
            </Reveal>
          </li>
        </ol>
      </div>
    </section>
  )
}
