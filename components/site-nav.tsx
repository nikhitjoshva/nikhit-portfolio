'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X, Rocket } from 'lucide-react'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#projects', label: 'Projects' },
  { href: '#certifications', label: 'Certs' },
  { href: '#contact', label: 'Contact' },
]

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [clicks, setClicks] = useState(0)
  const [secret, setSecret] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (secret) {
      const t = setTimeout(() => {
        setSecret(false)
        setClicks(0)
      }, 3800)
      return () => clearTimeout(t)
    }
  }, [secret])

  const tapLogo = () => {
    const next = clicks + 1
    setClicks(next)
    if (next >= 5) setSecret(true)
  }

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-2' : 'py-4'
        }`}
      >
        <nav
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 md:px-6 ${
            scrolled ? 'glass glow-ring' : 'bg-transparent'
          }`}
        >
          <button
            onClick={tapLogo}
            className="group flex items-center gap-2"
            aria-label="Nikhit Joshva T — tap the logo"
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg border border-primary/40 bg-primary/10 font-display text-sm font-bold text-primary transition-transform group-hover:rotate-6">
              NJ
            </span>
            <span className="font-display text-sm font-semibold tracking-tight">
              Nikhit Joshva T
            </span>
          </button>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            className="grid h-9 w-9 place-items-center rounded-full border border-border md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.ul
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="glass mx-4 mt-2 flex flex-col gap-1 rounded-2xl p-3 md:hidden"
            >
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Easter egg overlay */}
      <AnimatePresence>
        {secret && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] grid place-items-center bg-background/70 backdrop-blur-sm"
            onClick={() => setSecret(false)}
          >
            <motion.div
              initial={{ scale: 0.6, opacity: 0, rotate: -8 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 16 }}
              className="glass glow-ring relative flex flex-col items-center gap-4 rounded-3xl px-10 py-10 text-center"
            >
              {/* particle burst */}
              {Array.from({ length: 14 }).map((_, i) => {
                const angle = (i / 14) * Math.PI * 2
                return (
                  <motion.span
                    key={i}
                    className="absolute h-2 w-2 rounded-full bg-primary"
                    initial={{ x: 0, y: 0, opacity: 1 }}
                    animate={{
                      x: Math.cos(angle) * 130,
                      y: Math.sin(angle) * 130,
                      opacity: 0,
                    }}
                    transition={{ duration: 1.1, ease: 'easeOut' }}
                    style={{
                      background:
                        i % 2 ? 'rgb(168,128,255)' : 'rgb(56,214,232)',
                    }}
                  />
                )
              })}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 1.6 }}
                className="grid h-16 w-16 place-items-center rounded-2xl border border-primary/40 bg-primary/10 text-primary"
              >
                <Rocket className="h-8 w-8" />
              </motion.div>
              <p className="font-display text-2xl font-bold text-glow">
                You found the secret!
              </p>
              <p className="max-w-xs text-sm text-muted-foreground">
                Curiosity is a data scientist&apos;s superpower. Thanks for
                digging around.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
