import { useMemo, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { ArrowUpRight, Lock, Star } from 'lucide-react'
import { categories, projects } from '../data/profile'
import { GitHubIcon } from './BrandIcons'
import Section from './Section'

export function repoInfo(github, name) {
  return github.repos.find((r) => r.name === name)
}

function updatedLabel(iso) {
  if (!iso) return null
  return new Date(iso).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })
}

function ProjectCard({ p, live, dimmed, onOpen }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: dimmed ? 0.35 : 1, y: 0, scale: dimmed ? 0.985 : 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.3 }}
      className="card group flex min-w-0 flex-col p-5 transition hover:border-accent/50 sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="font-mono text-[11px] uppercase tracking-wider text-amber">{p.kicker}</p>
        {p.status && <span className="pill border-amber/40 py-0.5 text-amber">{p.status}</span>}
        {p.private && (
          <span className="pill py-0.5">
            <Lock className="h-3 w-3" /> Private
          </span>
        )}
      </div>
      <h3 className="mt-2 font-display text-xl font-bold">{p.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.summary}</p>
      <p className="mt-4 rounded-lg border border-accent/25 bg-accent/5 px-3 py-2 text-sm font-medium text-accent">{p.metric}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {p.stack.map((s) => (
          <span key={s} className="rounded-md bg-raised px-2 py-0.5 font-mono text-[11px] text-muted">
            {s}
          </span>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-line/60 pt-4 text-sm">
        <span className="flex min-w-0 items-center gap-3 text-xs text-muted">
          {live && (
            <span className="inline-flex items-center gap-1">
              <Star className="h-3.5 w-3.5" /> {live.stars}
            </span>
          )}
          <span className="whitespace-nowrap" title="Last updated">{live ? updatedLabel(live.pushedAt) : p.period}</span>
        </span>
        <span className="flex items-center gap-1">
          {live && (
            <a
              href={live.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${p.title} on GitHub`}
              className="focus-ring rounded-lg p-2 text-muted hover:bg-raised hover:text-ink"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
          )}
          <button
            onClick={() => onOpen(p.id)}
            className="focus-ring inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-1.5 font-semibold text-accent hover:bg-accent/10"
          >
            Case study <ArrowUpRight className="h-4 w-4" />
          </button>
        </span>
      </div>
    </motion.article>
  )
}

export default function Projects({ github, highlight, onOpen }) {
  const [filter, setFilter] = useState('all')
  const shown = useMemo(
    () => projects.filter((p) => filter === 'all' || p.categories.includes(filter)),
    [filter],
  )
  const counts = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.id, c.id === 'all' ? projects.length : projects.filter((p) => p.categories.includes(c.id)).length])),
    [],
  )

  return (
    <Section
      id="projects"
      eyebrow="Selected work"
      title="Projects"
      intro="Pulled from my GitHub: stars and dates refresh every time the site is rebuilt. Open a case study for the problem, approach and result."
    >
      <LayoutGroup>
        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
          {categories.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={filter === c.id}
              onClick={() => setFilter(c.id)}
              className={`focus-ring relative rounded-full px-4 py-1.5 text-sm font-medium transition ${
                filter === c.id ? 'text-bg' : 'text-muted hover:text-ink'
              }`}
            >
              {filter === c.id && (
                <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-accent" transition={{ type: 'spring', duration: 0.4 }} />
              )}
              <span className="relative">
                {c.label} <span className="opacity-60">{counts[c.id]}</span>
              </span>
            </button>
          ))}
        </div>
        <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <ProjectCard
                key={p.id}
                p={p}
                live={p.repo ? repoInfo(github, p.repo) : null}
                dimmed={highlight && !highlight.includes(p.id)}
                onOpen={onOpen}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>
    </Section>
  )
}
