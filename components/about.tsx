'use client'

import { Reveal, RevealGroup, RevealItem } from './reveal'
import { SectionHeading } from './section-heading'
import { BrainCircuit, Layers, LineChart } from 'lucide-react'

const pillars = [
  {
    icon: BrainCircuit,
    title: 'Applied AI',
    body: 'Designing and training models that understand the messy, multimodal signals of the real world.',
  },
  {
    icon: LineChart,
    title: 'Data Science',
    body: 'Turning raw datasets into clean features, clear stories, and decisions you can defend.',
  },
  {
    icon: Layers,
    title: 'Full-stack delivery',
    body: 'Shipping models into interfaces people can actually use — from notebook to product.',
  },
]

export function About() {
  return (
    <section id="about" className="relative px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="01"
          title="About"
          subtitle="A curious mind engineering intelligence."
        />

        <div className="grid gap-10 md:grid-cols-[1fr_1fr]">
          <Reveal direction="left">
            <div className="space-y-5 text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
              <p>
                I&apos;m{' '}
                <span className="text-foreground">Nikhit Joshva T</span>, an AI
                &amp; Data Science student who is fascinated by the moment data
                becomes understanding. I like problems that live at the
                intersection of vision, language, and sound.
              </p>
              <p>
                My path started with a diploma, grew into a B.E. in AI &amp;
                Data Science at{' '}
                <span className="text-primary">REVA University</span>, and is
                aimed squarely at becoming a{' '}
                <span className="text-foreground">Data Scientist</span> who
                builds systems that feel a little bit human.
              </p>
              <p>
                When I&apos;m not training models, I&apos;m breaking down how
                they think — because the best way to trust a system is to
                understand it.
              </p>
            </div>
          </Reveal>

          <RevealGroup className="grid gap-4" stagger={0.12}>
            {pillars.map((p) => (
              <RevealItem key={p.title} direction="right">
                <div
                  data-cursor="hover"
                  className="group flex items-start gap-4 rounded-2xl border border-border bg-card/40 p-5 transition-all duration-300 hover:border-primary/50 hover:bg-card/70"
                >
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                    <p.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {p.body}
                    </p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  )
}
