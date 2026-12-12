'use client'

import { motion } from 'motion/react'
import { Mail, Target } from 'lucide-react'
import { Reveal } from './reveal'
import { MagneticButton } from './magnetic-button'
import { GithubIcon, LinkedinIcon } from './brand-icons'

const socials = [
  { icon: GithubIcon, label: 'GitHub', href: 'https://github.com' },
  { icon: LinkedinIcon, label: 'LinkedIn', href: 'https://linkedin.com' },
  { icon: Mail, label: 'Email', href: 'mailto:hello@example.com' },
]

export function Contact() {
  return (
    <section id="contact" className="relative px-4 py-24 md:py-32">
      <div className="mx-auto max-w-4xl">
        <Reveal direction="scale">
          <div className="glass glow-ring relative overflow-hidden rounded-3xl border border-primary/25 px-6 py-14 text-center md:px-12">
            {/* orbiting goal marker */}
            <div className="mb-6 flex justify-center">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 2.4 }}
                className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary"
              >
                <Target className="h-3.5 w-3.5" />
                Goal: Data Scientist
              </motion.div>
            </div>

            <h2 className="font-display text-3xl font-bold tracking-tight text-balance md:text-5xl">
              Let&apos;s build something that thinks.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
              I&apos;m open to internships, research collaborations, and any
              project where data meets curiosity. Reach out — I reply fast.
            </p>

            <div className="mt-8 flex justify-center">
              <MagneticButton href="mailto:hello@example.com">
                <Mail className="h-4 w-4" />
                Say hello
              </MagneticButton>
            </div>

            <div className="mt-8 flex justify-center gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  data-cursor="hover"
                  whileHover={{ y: -4, scale: 1.1 }}
                  className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card/40 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <s.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
