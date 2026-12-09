import { FileBadge, FileCheck2, ScrollText } from 'lucide-react'
import { research } from '../data/profile'
import Section, { Reveal } from './Section'

export default function Research() {
  return (
    <Section
      id="research"
      eyebrow="Research & IP"
      title="Patent and publications"
      intro="Work on how organisations should use AI in strategic decisions: governed, explainable and accountable."
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {research.map((r, i) => {
          const Icon = r.type === 'Patent' ? FileBadge : ScrollText
          return (
            <Reveal key={r.title} delay={i * 0.06}>
              <article className={`card flex h-full flex-col p-6 ${r.type === 'Patent' ? 'border-amber/40' : ''}`}>
                <div className="flex items-center justify-between">
                  <span className={`pill py-0.5 ${r.type === 'Patent' ? 'border-amber/50 text-amber' : 'border-accent/40 text-accent'}`}>
                    <Icon className="h-3.5 w-3.5" /> {r.type}
                  </span>
                  <span className="text-xs text-muted">{r.role.split(' · ')[0]}</span>
                </div>
                <h3 className="mt-4 font-display text-base font-bold leading-snug">{r.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{r.summary}</p>
                <p className="mt-4 border-t border-line/60 pt-3 font-mono text-[11px] leading-relaxed text-muted">{r.venue}</p>
                {r.role.includes(' · ') && <p className="mt-1 font-mono text-[11px] text-muted">{r.role.split(' · ').slice(1).join(' · ')}</p>}
                {r.link && (
                  <a
                    href={r.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                  >
                    <FileCheck2 className="h-4 w-4" /> {r.link.label} →
                  </a>
                )}
              </article>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
