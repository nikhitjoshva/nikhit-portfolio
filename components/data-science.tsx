'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'
import { Reveal } from './reveal'

const stats = [
  { value: 15, suffix: '+', label: 'Models trained' },
  { value: 8, suffix: '', label: 'Datasets wrangled' },
  { value: 92, suffix: '%', label: 'Best model accuracy' },
  { value: 500, suffix: '+', label: 'Hours in the notebook' },
]

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    let raf = 0
    const start = performance.now()
    const dur = 1600
    const tick = (t: number) => {
      const p = Math.min((t - start) / dur, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(Math.round(eased * to))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to])

  return (
    <span ref={ref} className="font-display text-4xl font-bold text-glow md:text-5xl">
      {n}
      {suffix}
    </span>
  )
}

export function DataScience() {
  return (
    <section className="relative px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal direction="up">
          <div className="grid grid-cols-2 gap-4 rounded-3xl border border-border bg-card/30 p-8 md:grid-cols-4 md:p-10">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center gap-2 text-center"
              >
                <Counter to={s.value} suffix={s.suffix} />
                <span className="text-xs uppercase tracking-widest text-muted-foreground">
                  {s.label}
                </span>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
