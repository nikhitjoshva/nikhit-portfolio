'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { ScanFace, AudioLines } from 'lucide-react'

type Emotion = {
  label: string
  color: string
  values: number[] // confidence per emotion set, sums ~1
}

const EMOTIONS = ['Happy', 'Neutral', 'Focused', 'Surprised', 'Calm']

// Pre-baked "predictions" the demo cycles through to feel like live inference.
const FRAMES: Emotion[] = [
  { label: 'Happy', color: 'rgb(56,214,232)', values: [0.72, 0.12, 0.08, 0.05, 0.03] },
  { label: 'Focused', color: 'rgb(168,128,255)', values: [0.1, 0.14, 0.66, 0.03, 0.07] },
  { label: 'Surprised', color: 'rgb(255,196,84)', values: [0.14, 0.08, 0.09, 0.63, 0.06] },
  { label: 'Calm', color: 'rgb(84,224,164)', values: [0.09, 0.18, 0.1, 0.04, 0.59] },
  { label: 'Neutral', color: 'rgb(148,163,184)', values: [0.12, 0.62, 0.14, 0.06, 0.06] },
]

export function EmotionDetector() {
  const [frame, setFrame] = useState(0)
  const [live, setLive] = useState(true)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (!live) return
    timer.current = setInterval(() => {
      setFrame((f) => (f + 1) % FRAMES.length)
    }, 2600)
    return () => {
      if (timer.current) clearInterval(timer.current)
    }
  }, [live])

  const current = FRAMES[frame]

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_1fr]">
      {/* Face scan panel */}
      <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-background/60 p-5">
        <div className="mb-4 flex items-center justify-between">
          <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary">
            <ScanFace className="h-4 w-4" />
            Vision
          </span>
          <button
            onClick={() => setLive((v) => !v)}
            data-cursor="hover"
            className="flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${live ? 'bg-primary' : 'bg-muted-foreground'}`}
              style={live ? { boxShadow: '0 0 8px 2px rgba(56,214,232,0.9)' } : {}}
            />
            {live ? 'Live' : 'Paused'}
          </button>
        </div>

        {/* stylized face frame */}
        <div className="relative mx-auto aspect-square w-full max-w-[220px]">
          <div className="absolute inset-0 rounded-2xl border border-dashed border-primary/30" />
          {/* corner brackets */}
          {['left-2 top-2 border-l-2 border-t-2', 'right-2 top-2 border-r-2 border-t-2', 'left-2 bottom-2 border-l-2 border-b-2', 'right-2 bottom-2 border-r-2 border-b-2'].map((c) => (
            <span key={c} className={`absolute h-5 w-5 border-primary ${c}`} />
          ))}

          {/* scanning line */}
          {live && (
            <motion.div
              className="absolute inset-x-3 h-px bg-primary"
              style={{ boxShadow: '0 0 14px 2px rgba(56,214,232,0.9)' }}
              animate={{ top: ['12%', '88%', '12%'] }}
              transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
            />
          )}

          {/* face mesh dots */}
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
            <motion.g
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 2.6 }}
              stroke={current.color}
              strokeWidth="0.4"
              fill="none"
            >
              <circle cx="50" cy="46" r="22" />
              <circle cx="41" cy="42" r="2.4" fill={current.color} />
              <circle cx="59" cy="42" r="2.4" fill={current.color} />
              <path d="M40 58 Q50 65 60 58" />
              <line x1="50" y1="46" x2="50" y2="52" />
            </motion.g>
          </svg>

          {/* detected label chip */}
          <motion.div
            key={current.label}
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full border px-3 py-1 font-mono text-xs"
            style={{ borderColor: current.color, color: current.color }}
          >
            {current.label} · {Math.round(Math.max(...current.values) * 100)}%
          </motion.div>
        </div>
      </div>

      {/* Confidence + audio panel */}
      <div className="flex flex-col justify-between gap-5 rounded-2xl border border-border bg-background/60 p-5">
        <div className="space-y-3">
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Confidence
          </span>
          {EMOTIONS.map((e, i) => {
            const v = current.values[i]
            return (
              <div key={e} className="space-y-1">
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="text-foreground/80">{e}</span>
                  <span className="text-muted-foreground">
                    {Math.round(v * 100)}%
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: current.color }}
                    animate={{ width: `${v * 100}%` }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>
            )
          })}
        </div>

        {/* audio waveform */}
        <div>
          <span className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            <AudioLines className="h-4 w-4" />
            Voice signal
          </span>
          <div className="flex h-12 items-end gap-1">
            {Array.from({ length: 32 }).map((_, i) => (
              <motion.span
                key={i}
                className="flex-1 origin-bottom rounded-full"
                style={{ background: current.color, opacity: 0.7 }}
                animate={{
                  scaleY: live ? [0.2, 0.4 + ((i * 7) % 10) / 12, 0.2] : 0.2,
                }}
                transition={{
                  repeat: Infinity,
                  duration: 0.9 + (i % 5) * 0.12,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
