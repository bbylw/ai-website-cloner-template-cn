import { CtaBand } from '@/components/sections/cta-band'
import { DemoSection } from '@/components/sections/demo-section'
import { Hero } from '@/components/sections/hero'
import { HowItWorks } from '@/components/sections/how-it-works'
import { Platforms } from '@/components/sections/platforms'
import { QuickStart } from '@/components/sections/quick-start'
import { Scenarios } from '@/components/sections/scenarios'
import { SiteFooter } from '@/components/sections/site-footer'
import { SiteHeader } from '@/components/sections/site-header'
import { StackCommands } from '@/components/sections/stack-commands'

function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        跳到主内容
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <DemoSection />
        <QuickStart />
        <Platforms />
        <HowItWorks />
        <Scenarios />
        <StackCommands />
        <CtaBand />
      </main>
      <SiteFooter />
    </>
  )
}

export default App
