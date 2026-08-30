import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'

import { BrandIcon } from '@/components/brand-icon'
import { BrandWordmark } from '@/components/brand'
import { Button } from '@/components/ui/button'
import { REPO_URL, TEMPLATE_URL, navLinks } from '@/lib/site-data'

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <a href="#top" aria-label="返回顶部">
          <BrandWordmark />
        </a>

        <nav aria-label="主导航" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub 仓库"
            className="hidden size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground sm:flex"
          >
            <BrandIcon slug="github" size="md" />
          </a>
          <Button asChild size="lg" className="hidden sm:inline-flex">
            <a href={TEMPLATE_URL} target="_blank" rel="noreferrer">
              使用此模板
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon-lg"
            className="lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? '关闭菜单' : '打开菜单'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </Button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="移动端导航"
          className="animate-in fade-in-0 slide-in-from-top-2 border-t border-border/60 bg-background px-4 pb-4 duration-200 lg:hidden motion-reduce:animate-none"
        >
          <ul className="mx-auto flex max-w-7xl flex-col py-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-2 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mt-2 flex gap-2">
              <Button asChild className="flex-1">
                <a href={TEMPLATE_URL} target="_blank" rel="noreferrer">
                  使用此模板
                </a>
              </Button>
              <Button asChild variant="outline" className="flex-1">
                <a href={REPO_URL} target="_blank" rel="noreferrer">
                  <BrandIcon slug="github" />
                  GitHub
                </a>
              </Button>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
