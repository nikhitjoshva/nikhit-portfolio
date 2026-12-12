'use client'

import type { ReactNode } from 'react'
import { motion, type Variants } from 'motion/react'

type Direction = 'up' | 'left' | 'right' | 'scale' | 'blur'

const build = (dir: Direction): Variants => {
  const hidden: Record<string, number | string> = { opacity: 0 }
  if (dir === 'up') hidden.y = 40
  if (dir === 'left') hidden.x = -60
  if (dir === 'right') hidden.x = 60
  if (dir === 'scale') hidden.scale = 0.85
  if (dir === 'blur') hidden.filter = 'blur(14px)'

  return {
    hidden,
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      filter: 'blur(0px)',
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  }
}

export function Reveal({
  children,
  direction = 'up',
  delay = 0,
  className,
  once = true,
}: {
  children: ReactNode
  direction?: Direction
  delay?: number
  className?: string
  once?: boolean
}) {
  const variants = build(direction)
  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.25 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  )
}

/** Wrap a list; children using <RevealItem> will animate in a stagger. */
export function RevealGroup({
  children,
  className,
  stagger = 0.1,
  once = true,
}: {
  children: ReactNode
  className?: string
  stagger?: number
  once?: boolean
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.2 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger } },
      }}
    >
      {children}
    </motion.div>
  )
}

export function RevealItem({
  children,
  direction = 'up',
  className,
}: {
  children: ReactNode
  direction?: Direction
  className?: string
}) {
  return (
    <motion.div className={className} variants={build(direction)}>
      {children}
    </motion.div>
  )
}
