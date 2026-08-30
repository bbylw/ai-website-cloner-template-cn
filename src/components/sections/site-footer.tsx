import { ArrowUp, Play } from 'lucide-react'

import { BrandIcon } from '@/components/brand-icon'
import { BrandWordmark } from '@/components/brand'
import {
  DISCORD_URL,
  LICENSE_URL,
  REPO_URL,
  TEMPLATE_URL,
  VIDEO_URL,
  navLinks,
} from '@/lib/site-data'

const linkClass =
  'w-fit text-sm text-muted-foreground transition-colors hover:text-foreground'

const resources = [
  { label: 'GitHub 仓库', href: REPO_URL },
  { label: '使用此模板', href: TEMPLATE_URL },
  { label: '演示视频', href: VIDEO_URL },
  { label: 'MIT 许可证', href: LICENSE_URL },
] as const

const community = [
  { label: 'Discord 社区', href: DISCORD_URL },
  { label: 'English README', href: `${REPO_URL}#readme` },
  { label: '简体中文 README', href: `${REPO_URL}/blob/master/README.zh-CN.md` },
  { label: '日本語 README', href: `${REPO_URL}/blob/master/README.ja.md` },
] as const

export function SiteFooter() {
  return (
    <footer className="relative border-t border-border/60 bg-card/30">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
      />

      <div className="mx-auto grid max-w-7xl gap-x-12 gap-y-12 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:px-8">
        <div className="max-w-[38ch]">
          <BrandWordmark />
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            一条命令克隆任意网站。AI 编码代理驱动的网站重建模板，以 MIT
            协议开源。
          </p>
          <div className="mt-6 flex items-center gap-2">
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub 仓库"
              className="flex size-9 items-center justify-center rounded-lg border border-border/70 bg-background transition-colors hover:border-primary/40 hover:bg-secondary"
            >
              <BrandIcon slug="github" label="GitHub" className="size-[18px]" />
            </a>
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Discord 社区"
              className="flex size-9 items-center justify-center rounded-lg border border-border/70 bg-background transition-colors hover:border-primary/40 hover:bg-secondary"
            >
              <BrandIcon slug="discord" label="Discord" className="size-[18px]" />
            </a>
            <a
              href={VIDEO_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="演示视频"
              className="flex size-9 items-center justify-center rounded-lg border border-border/70 bg-background text-muted-foreground transition-colors hover:border-primary/40 hover:bg-secondary hover:text-foreground"
            >
              <Play className="size-[16px]" strokeWidth={1.75} aria-hidden />
            </a>
          </div>
        </div>

        <nav aria-label="页脚目录">
          <h3 className="text-sm font-semibold tracking-tight">目录</h3>
          <ul className="mt-4 flex flex-col gap-2.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="资源链接">
          <h3 className="text-sm font-semibold tracking-tight">资源</h3>
          <ul className="mt-4 flex flex-col gap-2.5">
            {resources.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className={linkClass}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="社区链接">
          <h3 className="text-sm font-semibold tracking-tight">社区</h3>
          <ul className="mt-4 flex flex-col gap-2.5">
            {community.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className={linkClass}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-border/50">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-4 py-6 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p className="text-xs text-muted-foreground">
            © 2026 JCodesMore · 本站为演示性质的社区落地页，商标与品牌素材归各自所有者所有。
          </p>
          <div className="flex items-center gap-5">
            <p className="font-mono text-xs text-muted-foreground">
              Built with React + Vite + Tailwind CSS + shadcn/ui
            </p>
            <a
              href="#top"
              className="flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              回到顶部
              <ArrowUp className="size-3.5" strokeWidth={1.75} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
