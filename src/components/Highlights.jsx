import { Award, BookOpen, Cpu, GraduationCap } from 'lucide-react'
import { highlights } from '../data/profile'
import { Reveal } from './Section'

const icons = [Award, BookOpen, GraduationCap, Cpu]

export default function Highlights() {
  return (
    <div className="mx-auto max-w-page px-5">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((h, i) => {
          const Icon = icons[i]
          return (
            <Reveal key={h.label} delay={i * 0.05}>
              <a href={h.href} className="card focus-ring group flex h-full items-start gap-4 p-5 transition hover:border-accent/50">
                <span className="rounded-xl bg-accent/10 p-2.5 text-accent">
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-muted">{h.label}</span>
                  <span className="mt-1 block font-display text-lg font-bold">{h.value}</span>
                  <span className="mt-0.5 block text-sm text-muted">{h.note}</span>
                </span>
              </a>
            </Reveal>
          )
        })}
      </div>
    </div>
  )
}
