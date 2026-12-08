import { useState } from 'react'
import { Check, Copy, FileText, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import Section from './Section'

export default function Contact({ fetchedAt }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }
  return (
    <>
      <Section id="contact" eyebrow="Contact" title="Let's build something useful">
        <div className="card flex flex-col gap-6 p-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-muted">
            I'm looking for <span className="text-ink">AI/ML Engineer, Applied AI and Forward Deployed Engineer</span> roles, especially in
            manufacturing, robotics and industrial operations. The quickest way to reach me is email or LinkedIn.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="focus-ring inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 font-semibold text-bg hover:brightness-110">
              <Mail className="h-4 w-4" /> Email me
            </a>
            <button onClick={copy} className="focus-ring inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 font-semibold hover:border-accent/60">
              {copied ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />} {copied ? 'Copied' : 'Copy email'}
            </button>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="focus-ring inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 font-semibold hover:border-accent/60">
              <LinkedInIcon /> LinkedIn
            </a>
          </div>
        </div>
      </Section>
      <footer className="border-t border-line/60 py-8">
        <div className="mx-auto flex max-w-page flex-col gap-3 px-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Rishabh Kothari · {profile.location}</p>
          <div className="flex items-center gap-4">
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-ink">
              <GitHubIcon /> GitHub
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-ink">
              <FileText className="h-4 w-4" /> Resume
            </a>
            <span className="font-mono text-[11px]">GitHub data {new Date(fetchedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
          </div>
        </div>
      </footer>
    </>
  )
}
