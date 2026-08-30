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
      <SiteHeader />
      <main>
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
