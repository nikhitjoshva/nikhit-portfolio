'use client'

import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, Code2, Brain, BarChart3, Globe, Wrench } from 'lucide-react'
import { Reveal, RevealGroup, RevealItem } from './reveal'
import { SectionHeading } from './section-heading'

const categories = [
  {
    id: 'programming',
    icon: Code2,
    label: 'Programming',
    skills: ['Python', 'C', 'SQL', 'Java', 'JavaScript'],
  },
  {
    id: 'ai-ml',
    icon: Brain,
    label: 'AI & ML',
    skills: ['TensorFlow', 'PyTorch', 'scikit-learn', 'OpenCV', 'NLP', 'Deep Learning'],
  },
  {
    id: 'data-science',
    icon: BarChart3,
    label: 'Data Science',
    skills: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'EDA', 'Feature Engineering'],
  },
  {
    id: 'web',
    icon: Globe,
    label: 'Web Development',
    skills: ['React', 'Next.js', 'HTML/CSS', 'Flask', 'Streamlit'],
  },
  {
    id: 'tools',
    icon: Wrench,
    label: 'Tools',
    skills: ['Git', 'Jupyter', 'VS Code', 'Google Colab', 'Docker'],
  },
]

function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [t, setT] = useState({ rx: 0, ry: 0 })

  const move = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    setT({ rx: -py * 10, ry: px * 12 })
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={move}
      onMouseLeave={() => setT({ rx: 0, ry: 0 })}
      animate={{ rotateX: t.rx, rotateY: t.ry }}
      transition={{ type: 'spring', stiffness: 200, damping: 18 }}
      style={{ transformStyle: 'preserve-3d', perspective: 800 }}
      className="h-full"
    >
      {children}
    </motion.div>
  )
}

export function Skills() {
  const [openId, setOpenId] = useState<string | null>('ai-ml')

  return (
    <section id="skills" className="relative px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          title="Skills"
          subtitle="The stack behind the intelligence."
        />

        {/* Skill cards with 3D tilt */}
        <RevealGroup
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
          stagger={0.08}
        >
          {categories.map((c) => (
            <RevealItem key={c.id} direction="scale">
              <TiltCard>
                <div
                  data-cursor="hover"
                  className="group flex h-full flex-col items-center gap-3 rounded-2xl border border-border bg-card/40 p-5 text-center transition-colors duration-300 hover:border-primary/50 hover:bg-card/70"
                >
                  <motion.div
                    whileHover={{ rotate: [0, -12, 12, 0], y: -4 }}
                    transition={{ duration: 0.6 }}
                    className="grid h-12 w-12 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary animate-float-soft"
                    style={{ transform: 'translateZ(30px)' }}
                  >
                    <c.icon className="h-6 w-6" />
                  </motion.div>
                  <span className="font-display text-sm font-semibold">
                    {c.label}
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {c.skills.length} tools
                  </span>
                </div>
              </TiltCard>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Expandable detail accordions */}
        <Reveal direction="up" className="mt-10">
          <div className="overflow-hidden rounded-2xl border border-border bg-card/30">
            {categories.map((c) => {
              const open = openId === c.id
              return (
                <div key={c.id} className="border-b border-border last:border-b-0">
                  <button
                    onClick={() => setOpenId(open ? null : c.id)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-primary/5"
                  >
                    <span className="flex items-center gap-3">
                      <c.icon className="h-4 w-4 text-primary" />
                      <span className="font-display text-sm font-medium">
                        {c.label}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-muted-foreground transition-transform duration-300 ${
                        open ? 'rotate-180 text-primary' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-wrap gap-2 px-5 pb-5">
                          {c.skills.map((s, i) => (
                            <motion.span
                              key={s}
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: i * 0.05 }}
                              className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-mono text-xs text-primary"
                            >
                              {s}
                            </motion.span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
