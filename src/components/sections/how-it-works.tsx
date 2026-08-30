import { Fragment } from 'react'
import {
  ArrowDown,
  ChevronRight,
  CircleCheck,
  FileText,
  GitBranch,
  ScanSearch,
  Boxes,
  Paintbrush,
} from 'lucide-react'

import { Reveal } from '@/components/reveal'

const stages = [
  {
    name: '侦察',
    icon: ScanSearch,
    desc: '截图、提取设计令牌、交互扫描（滚动、点击、悬停、响应式）',
  },
  {
    name: '基础搭建',
    icon: Paintbrush,
    desc: '更新字体、颜色、全局样式，下载所有资源',
  },
  {
    name: '组件规范',
    icon: FileText,
    desc: '写出详细的规范文件（docs/research/components/），包含精确的 computed CSS 值、状态、行为和内容',
  },
  {
    name: '并行构建',
    icon: GitBranch,
    desc: '在 git worktrees 中分派构建代理，每个区块或组件一个',
  },
  {
    name: '组装与 QA',
    icon: Boxes,
    desc: '合并 worktrees，接入页面，对原站运行视觉差异比对',
  },
] as const

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-border/60 bg-card/40">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
            工作原理
          </h2>
          <p className="mt-4 max-w-[65ch] leading-relaxed text-muted-foreground">
            /clone-website 技能运行一个五阶段流水线。
          </p>
        </Reveal>

        <div className="mt-12 flex flex-col lg:flex-row lg:items-stretch">
          {stages.map((stage, i) => {
            const Icon = stage.icon
            const last = i === stages.length - 1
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
            每个构建代理都会内联收到完整的组件规范：精确的 getComputedStyle()
            值、交互模型、多状态内容、响应式断点和资源路径。无需猜测。
          </p>
        </Reveal>
      </div>
    </section>
  )
}
