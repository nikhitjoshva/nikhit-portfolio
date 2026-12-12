'use client'

import { motion } from 'motion/react'
import { BadgeCheck } from 'lucide-react'
import { RevealGroup, RevealItem } from './reveal'
import { SectionHeading } from './section-heading'

const certs = [
  { title: 'Machine Learning Specialization', issuer: 'Coursera · Stanford', year: '2024' },
  { title: 'Deep Learning with TensorFlow', issuer: 'DeepLearning.AI', year: '2024' },
  { title: 'Data Science Foundations', issuer: 'IBM', year: '2023' },
  { title: 'Python for Data Analysis', issuer: 'Google', year: '2023' },
  { title: 'Computer Vision Essentials', issuer: 'OpenCV University', year: '2024' },
  { title: 'SQL & Databases', issuer: 'HackerRank', year: '2023' },
]

export function Certifications() {
  return (
    <section id="certifications" className="relative px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="05"
          title="Certifications"
          subtitle="Proof of the grind."
        />

        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {certs.map((c) => (
            <RevealItem key={c.title} direction="scale">
              <motion.div
                whileHover={{ y: -5 }}
                data-cursor="hover"
                className="group relative flex h-full items-start gap-4 overflow-hidden rounded-2xl border border-border bg-card/40 p-5 transition-colors duration-300 hover:border-primary/50"
              >
                {/* shine sweep */}
                <span className="pointer-events-none absolute inset-0 -translate-x-full">
                  <span
                    className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 group-hover:opacity-100"
                    style={{ animation: 'shine-sweep 0.9s ease-out' }}
                  />
                </span>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                  <BadgeCheck className="h-5 w-5" />
                </span>
                <div className="relative">
                  <h3 className="font-display text-sm font-semibold leading-snug">
                    {c.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">{c.issuer}</p>
                  <span className="mt-2 inline-block font-mono text-[10px] uppercase tracking-widest text-primary">
                    {c.year}
                  </span>
                </div>
              </motion.div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
