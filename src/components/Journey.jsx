import { Briefcase, GraduationCap } from 'lucide-react'
import { education, experience } from '../data/profile'
import Section, { Reveal } from './Section'

export default function Journey({ highlight }) {
  const revoltDim = highlight && !highlight.includes('revolt')
  return (
    <Section id="journey" eyebrow="Experience & education" title="Journey" intro="From EV hardware to AI systems.">
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h3 className="mb-5 flex items-center gap-2 font-display text-lg font-bold">
            <Briefcase className="h-5 w-5 text-accent" /> Experience
          </h3>
          <ol className="relative space-y-6 border-l border-line pl-6">
            {experience.map((e, i) => (
              <Reveal key={e.org} delay={i * 0.05}>
                <li className={`relative transition-opacity ${i === 0 && revoltDim ? 'opacity-40' : ''}`}>
                  <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-bg" />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <p className="font-display text-lg font-bold">{e.role}</p>
                    <p className="font-mono text-xs text-muted">{e.period}</p>
                  </div>
                  <p className="text-sm text-amber">
                    {e.org} · {e.place}
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted marker:text-accent">
                    {e.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
        <div>
          <h3 className="mb-5 flex items-center gap-2 font-display text-lg font-bold">
            <GraduationCap className="h-5 w-5 text-accent" /> Education
          </h3>
          <div className="space-y-4">
            {education.map((e, i) => (
              <Reveal key={e.org} delay={i * 0.05}>
                <div className="card p-5">
                  <p className="font-mono text-xs text-muted">{e.period}</p>
                  <p className="mt-1 font-display text-lg font-bold">{e.org}</p>
                  <p className="text-sm text-muted">{e.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
