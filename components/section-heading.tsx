import type { ReactNode } from 'react'
import { Reveal } from './reveal'

export function SectionHeading({
  index,
  title,
  subtitle,
}: {
  index: string
  title: ReactNode
  subtitle?: string
}) {
  return (
    <div className="mb-12 flex flex-col gap-3">
      <Reveal direction="left">
        <span className="font-mono text-xs uppercase tracking-[0.35em] text-primary">
          {index} / {title}
        </span>
      </Reveal>
      <Reveal direction="up" delay={0.05}>
        <h2 className="font-display text-3xl font-bold tracking-tight text-balance md:text-5xl">
          {subtitle}
        </h2>
      </Reveal>
    </div>
  )
}
