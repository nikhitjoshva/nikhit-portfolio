'use client'

import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { GraduationCap, School, Sparkles, Target } from 'lucide-react'
import { SectionHeading } from './section-heading'

const milestones = [
  {
    icon: School,
    tag: 'Foundation',
    title: 'Diploma',
    org: 'Where the curiosity started',
    detail:
      'Built the fundamentals — programming logic, math, and the habit of taking things apart to see how they work.',
  },
  {
    icon: GraduationCap,
    tag: 'In progress',
    title: 'B.E. — AI & Data Science',
    org: 'REVA University',
    detail:
      'Deep-diving into machine learning, deep learning, statistics, and building multimodal AI systems end to end.',
    highlight: true,
  },
  {
    icon: Target,
    tag: 'The goal',
    title: 'Data Scientist',
    org: 'The next chapter',
    detail:
      'Turning data into decisions at scale — building models that are accurate, explainable, and genuinely useful.',
  },
]

function Node({ m, i }: { m: (typeof milestones)[number]; i: number }) {
  const left = i % 2 === 0
  return (
    <div className="relative flex items-center">
      <div
        className={`ml-16 w-full md:ml-0 md:w-[calc(50%-2.5rem)] ${
          left ? 'md:pr-10' : 'md:ml-auto md:pl-10'
        }`}
      >
        <motion.div
          initial={{ opacity: 0, x: left ? -40 : 40, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          data-cursor="hover"
          className={`group rounded-2xl border bg-card/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-card/80 ${
            m.highlight
              ? 'border-primary/50 glow-ring'
              : 'border-border hover:border-primary/40'
          }`}
        >
          <div className="mb-2 flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
              <m.icon className="h-4 w-4" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary">
              {m.tag}
            </span>
          </div>
          <h3 className="font-display text-lg font-semibold">{m.title}</h3>
          <p className="text-sm text-muted-foreground">{m.org}</p>
          <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 group-hover:grid-rows-[1fr]">
            <p className="overflow-hidden text-sm leading-relaxed text-muted-foreground opacity-0 transition-opacity duration-500 group-hover:mt-3 group-hover:opacity-100">
              {m.detail}
            </p>
          </div>
        </motion.div>
      </div>

      {/* node dot */}
      <motion.span
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ type: 'spring', stiffness: 260, damping: 16 }}
        className={`absolute left-6 top-6 z-10 grid h-4 w-4 -translate-x-1/2 place-items-center rounded-full md:left-1/2 md:top-1/2 md:-translate-y-1/2 ${
          m.highlight ? 'bg-primary' : 'bg-accent'
        }`}
        style={{
          boxShadow: m.highlight
            ? '0 0 16px 3px rgba(56,214,232,0.9)'
            : '0 0 12px 2px rgba(168,128,255,0.8)',
        }}
      />
    </div>
  )
}

export function Education() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 70%', 'end 60%'],
  })
  const height = useSpring(useTransform(scrollYProgress, [0, 1], ['0%', '100%']), {
    stiffness: 60,
    damping: 20,
  })

  return (
    <section id="education" className="relative px-4 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          index="03"
          title="Education"
          subtitle="Diploma → B.E. AI & DS → Data Scientist"
        />

        <div ref={ref} className="relative flex flex-col gap-12">
          {/* base line */}
          <div className="absolute left-6 top-0 h-full w-px -translate-x-1/2 bg-border md:left-1/2" />
          {/* animated draw line */}
          <motion.div
            style={{ height }}
            className="absolute left-6 top-0 w-px -translate-x-1/2 bg-gradient-to-b from-primary to-accent md:left-1/2"
          />
          {milestones.map((m, i) => (
            <Node key={m.title} m={m} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
