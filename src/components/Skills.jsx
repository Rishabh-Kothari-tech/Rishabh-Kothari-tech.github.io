import { projects, skillGroups } from '../data/profile'
import Section, { Reveal } from './Section'

const nameOf = (id) => (id === 'revolt' ? 'Revolt Motors' : projects.find((p) => p.id === id)?.title ?? id)

export default function Skills({ active, onSelect }) {
  return (
    <Section
      id="skills"
      eyebrow="Interactive"
      title="Skills, and where I used them"
      intro="Pick a skill to see the projects behind it. Matching projects and experience stay lit; the rest fade."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, gi) => (
          <Reveal key={g.name} delay={gi * 0.04}>
            <div className="card h-full p-5">
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-amber">{g.name}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {g.skills.map((s) => {
                  const on = active?.name === s.name
                  return (
                    <button
                      key={s.name}
                      onClick={() => onSelect(on ? null : s)}
                      aria-pressed={on}
                      className={`focus-ring rounded-lg border px-3 py-1.5 text-sm transition ${
                        on ? 'border-accent bg-accent text-bg' : 'border-line bg-raised/60 text-ink hover:border-accent/60'
                      }`}
                    >
                      {s.name}
                    </button>
                  )
                })}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-6 min-h-[3rem] text-sm text-muted" aria-live="polite">
        {active ? (
          <p>
            <span className="font-semibold text-ink">{active.name}</span> is used in{' '}
            {active.uses.map((u, i) => (
              <span key={u}>
                <a href={u === 'revolt' ? '#journey' : '#projects'} className="text-accent underline-offset-4 hover:underline">
                  {nameOf(u)}
                </a>
                {i < active.uses.length - 1 ? ', ' : '.'}
              </span>
            ))}{' '}
            <button onClick={() => onSelect(null)} className="ml-2 underline underline-offset-4 hover:text-ink">
              Clear
            </button>
          </p>
        ) : (
          <p>No skill selected.</p>
        )}
      </div>
    </Section>
  )
}
