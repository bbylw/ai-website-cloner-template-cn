import { useState } from 'react'

import { CodeBlock } from '@/components/code-block'
import { Reveal } from '@/components/reveal'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  dockerCommands,
  localCommands,
  projectTree,
  stackItems,
} from '@/lib/site-data'

function StackLogo({ icon }: { icon: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) return null
  return (
    <img
      src={`https://cdn.simpleicons.org/${icon}/ffffff`}
      alt=""
      width={20}
      height={20}
      loading="lazy"
      onError={() => setFailed(true)}
      className="size-5 shrink-0 object-contain opacity-90"
    />
  )
}

export function StackCommands() {
  return (
    <section id="stack" className="border-y border-border/60 bg-card/40">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
            技术栈与命令
          </h2>
          <p className="mt-4 max-w-[65ch] leading-relaxed text-muted-foreground">
            模板开箱即用：Next.js 16 + shadcn/ui + Tailwind v4。你只需要
            Node.js 24+ 和一个 AI 编码代理。
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {stackItems.map((item, i) => (
            <Reveal key={item.name} delay={Math.min(i * 0.05, 0.2)}>
              <div className="flex h-full flex-col gap-3 rounded-xl border border-border/70 bg-background p-4">
                <div className="flex items-center gap-2.5">
                  <StackLogo icon={item.icon} />
                  <span className="font-mono text-sm font-medium">
                    {item.name}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <Reveal delay={0.05}>
            <Tabs defaultValue="local" className="flex h-full flex-col">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-muted-foreground">
                  常用命令
                </h3>
                <TabsList>
                  <TabsTrigger value="local">本地</TabsTrigger>
                  <TabsTrigger value="docker">Docker</TabsTrigger>
                </TabsList>
              </div>
              <TabsContent value="local" className="mt-3 flex-1">
                <CodeBlock code={localCommands} label="bash" className="h-full" />
              </TabsContent>
              <TabsContent value="docker" className="mt-3 flex-1">
                <CodeBlock code={dockerCommands} label="docker" className="h-full" />
              </TabsContent>
            </Tabs>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex h-full flex-col">
              <h3 className="text-sm font-medium text-muted-foreground">
                项目结构
              </h3>
              <div className="mt-3 flex-1 overflow-hidden rounded-xl border border-border/70 bg-[oklch(0.16_0.005_285.823)]">
                <pre className="h-full overflow-x-auto px-4 py-3.5 font-mono text-[12.5px] leading-relaxed text-foreground/85">
                  <code>{projectTree}</code>
                </pre>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
