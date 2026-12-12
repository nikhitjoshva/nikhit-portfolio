import { AIBackground } from '@/components/ai-background'
import { CustomCursor } from '@/components/custom-cursor'
import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Skills } from '@/components/skills'
import { Education } from '@/components/education'
import { Projects } from '@/components/projects'
import { DataScience } from '@/components/data-science'
import { Certifications } from '@/components/certifications'
import { Contact } from '@/components/contact'

export default function Page() {
  return (
    <>
      <AIBackground />
      <CustomCursor />
      <SiteNav />
      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <Education />
        <Projects />
        <DataScience />
        <Certifications />
        <Contact />
      </main>
      <footer className="border-t border-border px-4 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p className="font-display text-sm font-semibold">Nikhit Joshva T</p>
          <p className="font-mono text-xs text-muted-foreground">
            Built with curiosity · {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </>
  )
}
