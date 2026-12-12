'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

/**
 * Desktop-only glowing cursor: a small solid dot that tracks instantly and a
 * soft outer ring that lags with spring physics and expands over interactive
 * elements. Never renders on touch / coarse-pointer devices.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [active, setActive] = useState(false)
  const [hidden, setHidden] = useState(true)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 380, damping: 30, mass: 0.4 })
  const ringY = useSpring(y, { stiffness: 380, damping: 30, mass: 0.4 })

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!fine) return
    setEnabled(true)
    document.documentElement.classList.add('cursor-none-desktop')

    const move = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setHidden(false)
      const el = e.target as HTMLElement
      setActive(
        !!el.closest(
          'a, button, [role="button"], input, textarea, select, [data-cursor="hover"]',
        ),
      )
    }
    const leave = () => setHidden(true)

    window.addEventListener('mousemove', move)
    document.addEventListener('mouseleave', leave)
    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseleave', leave)
      document.documentElement.classList.remove('cursor-none-desktop')
    }
  }, [x, y])

  if (!enabled) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100]"
      style={{ opacity: hidden ? 0 : 1, transition: 'opacity 0.2s' }}
    >
      <motion.div
        className="absolute h-2 w-2 rounded-full bg-primary"
        style={{
          left: x,
          top: y,
          translateX: '-50%',
          translateY: '-50%',
          boxShadow: '0 0 12px 2px rgba(56,214,232,0.8)',
        }}
      />
      <motion.div
        className="absolute rounded-full border border-primary/70"
        style={{ left: ringX, top: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: active ? 52 : 30,
          height: active ? 52 : 30,
          borderColor: active
            ? 'rgba(168,128,255,0.9)'
            : 'rgba(56,214,232,0.7)',
          backgroundColor: active
            ? 'rgba(168,128,255,0.1)'
            : 'rgba(56,214,232,0)',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      />
    </div>
  )
}
