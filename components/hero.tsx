'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { ArrowRight, Sparkles, ArrowDown } from 'lucide-react'
import { MagneticButton } from './magnetic-button'

const name = 'Nikhit Joshva T'

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pt-28 pb-16 md:pt-32"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-[1.15fr_0.85fr]">
        {/* Left: copy */}
        <div className="flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary"
          >
            <Sparkles className="h-3.5 w-3.5" />
            AI &amp; Data Science Student
          </motion.div>

          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-6xl md:text-7xl">
            <span className="sr-only">{name}</span>
            <span aria-hidden="true" className="flex flex-wrap">
              {name.split('').map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{
                    delay: 0.3 + i * 0.045,
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={char === ' ' ? 'w-3 sm:w-5' : ''}
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="mt-6 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            I build intelligent, multimodal systems that turn raw signals —{' '}
            <span className="text-foreground">vision, voice, and text</span> —
            into meaningful insight. Currently pursuing B.E. in AI &amp; Data
            Science at REVA University.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <MagneticButton href="#projects">
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>
            <MagneticButton href="#contact" variant="ghost">
              Get in touch
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right: profile */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm"
        >
          {/* rotating ring */}
          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 26, ease: 'linear' }}
            className="absolute inset-0 rounded-[2rem]"
            style={{
              background:
                'conic-gradient(from 0deg, transparent, rgba(56,214,232,0.45), transparent, rgba(168,128,255,0.45), transparent)',
              padding: 2,
              WebkitMask:
                'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }}
          />
          <div className="glow-ring relative overflow-hidden rounded-[2rem] border border-primary/20 bg-card">
            <Image
              src="/profile.png"
              alt="Portrait of Nikhit Joshva T"
              width={520}
              height={620}
              priority
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
          </div>

          {/* glowing particles */}
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute h-1.5 w-1.5 rounded-full bg-primary"
              style={{
                top: `${12 + ((i * 37) % 80)}%`,
                left: `${(i * 53) % 96}%`,
                boxShadow: '0 0 10px 2px rgba(56,214,232,0.8)',
              }}
              animate={{ y: [0, -14, 0], opacity: [0.3, 1, 0.3] }}
              transition={{
                repeat: Infinity,
                duration: 3 + (i % 4),
                delay: i * 0.4,
              }}
            />
          ))}
        </motion.div>
      </div>

      {/* scroll hint */}
      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-muted-foreground"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  )
}
