import { useEffect, useState } from 'react'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, FileText, Mail, MapPin } from 'lucide-react'
import { profile } from '../data/profile'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import PipelineArt from './PipelineArt'

function RotatingRole() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2600)
    return () => clearInterval(t)
  }, [])
  return (
    <span className="relative inline-flex h-[1.25em] overflow-hidden whitespace-nowrap align-bottom text-[0.74em] sm:text-[1em]">
      <AnimatePresence mode="wait">
        <motion.span
          key={profile.roles[i]}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="text-accent"
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function Avatar({ src }) {
  const [failed, setFailed] = useState(false)
  if (failed || !src)
    return (
      <span className="flex h-[72px] w-[72px] items-center justify-center rounded-full border-2 border-accent/50 bg-raised font-display text-xl font-bold text-accent">
        {profile.initials}
      </span>
    )
  return (
    <img
      src={src}
      alt="Rishabh Kothari"
      width="72"
      height="72"
      onError={() => setFailed(true)}
      className="h-[72px] w-[72px] rounded-full border-2 border-accent/50 object-cover"
    />
  )
}

const quickLinks = [
  { label: 'GitHub', href: profile.github, icon: GitHubIcon },
  { label: 'LinkedIn', href: profile.linkedin, icon: LinkedInIcon },
  { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
]

export default function Hero({ avatar, onOpenPalette }) {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgb(var(--violet) / 0.35), transparent 65%)' }}
      />
      <div className="relative mx-auto grid max-w-page items-center gap-12 px-5 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="pill border-accent/40 bg-accent/5 text-accent"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {profile.status}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-6 font-display text-[2.1rem] font-bold leading-tight tracking-tight sm:text-5xl xl:text-6xl"
          >
            Hi, I'm Rishabh Kothari.
            <br />
            <RotatingRole />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="focus-ring inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 font-semibold text-bg transition hover:brightness-110"
            >
              View projects <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-5 py-3 font-semibold transition hover:border-accent/60"
            >
              <FileText className="h-4 w-4" /> Resume
            </a>
            <div className="flex items-center gap-1">
              {quickLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="focus-ring rounded-lg p-2.5 text-muted transition hover:bg-raised hover:text-ink"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </motion.div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4" /> {profile.location}
            </span>
            <button onClick={onOpenPalette} className="focus-ring inline-flex items-center gap-1.5 rounded hover:text-ink">
              Press <span className="kbd">Ctrl</span>
              <span className="kbd">K</span> to jump anywhere
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="card relative p-6"
        >
          <div className="flex items-center gap-4">
            <Avatar src={avatar} />
            <div>
              <p className="font-display text-lg font-bold">Rishabh Kothari</p>
              <p className="text-sm text-muted">PG Diploma, AI-ML & Agentic AI · IIT Gandhinagar</p>
            </div>
          </div>
          <PipelineArt />
          <p className="mt-2 font-mono text-[11px] uppercase tracking-widest text-muted">
            data → model → agent → machine
          </p>
        </motion.div>
      </div>
    </section>
  )
}
