'use client'

import { useRef, useState, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/utils'

/**
 * Button/anchor with a magnetic hover (it leans toward the cursor), a lift +
 * glow on hover, and a ripple on click. Renders as <a> when href is provided.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className,
  ...rest
}: {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'ghost'
  className?: string
} & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [ripple, setRipple] = useState<{ x: number; y: number; k: number } | null>(null)

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const mx = e.clientX - (r.left + r.width / 2)
    const my = e.clientY - (r.top + r.height / 2)
    setPos({ x: mx * 0.35, y: my * 0.4 })
  }

  const reset = () => setPos({ x: 0, y: 0 })

  const handleClick = (e: React.MouseEvent) => {
    const el = ref.current
    if (el) {
      const r = el.getBoundingClientRect()
      setRipple({ x: e.clientX - r.left, y: e.clientY - r.top, k: Date.now() })
    }
    onClick?.()
  }

  const styles = cn(
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-medium transition-colors',
    variant === 'primary'
      ? 'bg-primary text-primary-foreground glow-ring hover:bg-primary'
      : 'border border-border bg-card/40 text-foreground hover:border-primary/60 hover:text-primary',
    className,
  )

  const inner = (
    <>
      {ripple && (
        <motion.span
          key={ripple.k}
          className="pointer-events-none absolute rounded-full bg-white/30"
          style={{ left: ripple.x, top: ripple.y, translateX: '-50%', translateY: '-50%' }}
          initial={{ width: 0, height: 0, opacity: 0.6 }}
          animate={{ width: 320, height: 320, opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          onAnimationComplete={() => setRipple(null)}
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  )

  const commonProps = {
    ref: ref as never,
    className: styles,
    onMouseMove: onMove,
    onMouseLeave: reset,
    onClick: handleClick,
    animate: { x: pos.x, y: pos.y },
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.96 },
    transition: { type: 'spring' as const, stiffness: 260, damping: 18 },
    ...rest,
  }

  if (href) {
    return (
      <motion.a href={href} {...commonProps}>
        {inner}
      </motion.a>
    )
  }
  return (
    <motion.button type="button" {...commonProps}>
      {inner}
    </motion.button>
  )
}
