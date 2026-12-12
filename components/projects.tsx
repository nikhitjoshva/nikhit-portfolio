'use client'

import { motion } from 'motion/react'
import { Cpu, Eye, MessageSquareText } from 'lucide-react'
import { Reveal, RevealGroup, RevealItem } from './reveal'
import { SectionHeading } from './section-heading'
import { EmotionDetector } from './emotion-detector'
import { GithubIcon } from './brand-icons'

const otherProjects = [
  {
    icon: Eye,
    title: 'Vision Toolkit',
    desc: 'Real-time object and gesture recognition pipeline built with OpenCV and a lightweight CNN.',
    tags: ['OpenCV', 'PyTorch', 'CNN'],
  },
  {
    icon: MessageSquareText,
    title: 'Sentiment NLP Engine',
    desc: 'Fine-tuned transformer that classifies tone and intent from short-form text with explainable outputs.',
    tags: ['NLP', 'Transformers', 'Flask'],
  },
  {
    icon: Cpu,
    title: 'Insight Dashboard',
    desc: 'End-to-end analytics app: automated EDA, feature engineering, and interactive model reports.',
    tags: ['Pandas', 'Streamlit', 'ML'],
  },
]

export function Projects() {
  return (
    <section id="projects" className="relative px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="04"
          title="Projects"
          subtitle="Systems that see, hear, and understand."
        />

        {/* Featured: Multimodal emotion detection */}
        <Reveal direction="up">
          <article className="glass glow-ring overflow-hidden rounded-3xl border border-primary/25 p-6 md:p-8">
            <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
                  Featured
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold md:text-3xl">
                  Multimodal Emotion Detection
                </h3>
                <p className="mt-2 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
                  A system that fuses facial expression and voice signals to
                  predict human emotion in real time — combining computer vision
                  and audio deep learning into a single confidence model.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {['OpenCV', 'TensorFlow', 'Librosa', 'Fusion Model'].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-mono text-xs text-primary"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <EmotionDetector />
          </article>
        </Reveal>

        {/* Other projects */}
        <RevealGroup
          className="mt-8 grid gap-4 md:grid-cols-3"
          stagger={0.1}
        >
          {otherProjects.map((p) => (
            <RevealItem key={p.title} direction="up">
              <motion.article
                whileHover={{ y: -6 }}
                data-cursor="hover"
                className="group flex h-full flex-col rounded-2xl border border-border bg-card/40 p-6 transition-colors duration-300 hover:border-primary/50 hover:bg-card/70"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                    <p.icon className="h-5 w-5" />
                  </span>
                  <GithubIcon className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
                </div>
                <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {p.desc}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-secondary px-2 py-0.5 font-mono text-[11px] text-secondary-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
