import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Copy, FileText, FolderGit2, Hash, Moon, Search } from 'lucide-react'
import { LinkedInIcon } from './BrandIcons'
import { profile, projects } from '../data/profile'

const sections = [
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Experience & education', '#journey'],
  ['Patent & publications', '#research'],
  ['Contact', '#contact'],
  ['Top', '#top'],
]

export default function CommandPalette({ open, onClose, onToggleTheme, onOpenProject, github }) {
  const [q, setQ] = useState('')
  const [idx, setIdx] = useState(0)
  const inputRef = useRef(null)

  const commands = useMemo(() => {
    const list = [
      ...sections.map(([label, hash]) => ({ group: 'Go to', label, icon: Hash, run: () => (window.location.hash = hash) })),
      ...projects.map((p) => ({ group: 'Case studies', label: p.title, icon: ArrowRight, run: () => onOpenProject(p.id) })),
      ...projects
        .filter((p) => p.repo && github.repos.some((r) => r.name === p.repo))
        .map((p) => ({ group: 'Repositories', label: p.repo, icon: FolderGit2, run: () => window.open(`${profile.github}/${p.repo}`, '_blank', 'noopener') })),
      { group: 'Actions', label: 'Copy email address', icon: Copy, run: () => navigator.clipboard?.writeText(profile.email) },
      { group: 'Actions', label: 'Download resume (PDF)', icon: FileText, run: () => window.open(profile.resume, '_blank', 'noopener') },
      { group: 'Actions', label: 'Open LinkedIn', icon: LinkedInIcon, run: () => window.open(profile.linkedin, '_blank', 'noopener') },
      { group: 'Actions', label: 'Open GitHub profile', icon: FolderGit2, run: () => window.open(profile.github, '_blank', 'noopener') },
      { group: 'Actions', label: 'Toggle light / dark theme', icon: Moon, run: onToggleTheme },
    ]
    const s = q.trim().toLowerCase()
    return s ? list.filter((c) => `${c.group} ${c.label}`.toLowerCase().includes(s)) : list
  }, [q, onOpenProject, onToggleTheme, github])

  useEffect(() => {
    if (open) {
      setQ('')
      setIdx(0)
      setTimeout(() => inputRef.current?.focus(), 10)
    }
  }, [open])
  useEffect(() => setIdx(0), [q])

  const run = (c) => {
    onClose()
    setTimeout(c.run, 60)
  }
  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setIdx((i) => Math.min(i + 1, commands.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setIdx((i) => Math.max(i - 1, 0)) }
    else if (e.key === 'Enter' && commands[idx]) { e.preventDefault(); run(commands[idx]) }
    else if (e.key === 'Escape') onClose()
  }
  useEffect(() => {
    document.getElementById(`cmd-${idx}`)?.scrollIntoView({ block: 'nearest' })
  }, [idx])

  let lastGroup = null
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-black/55 px-4 pt-[12vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ y: -12, scale: 0.98, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: -12, scale: 0.98, opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search className="h-4 w-4 text-muted" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={onKey}
                placeholder="Jump to a section, project or action…"
                aria-label="Search commands"
                className="h-14 w-full bg-transparent text-[15px] text-ink outline-none placeholder:text-muted"
              />
              <span className="kbd">Esc</span>
            </div>
            <ul className="max-h-[50vh] overflow-y-auto p-2" role="listbox">
              {commands.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No matches.</li>}
              {commands.map((c, i) => {
                const header = c.group !== lastGroup
                lastGroup = c.group
                const Icon = c.icon
                return (
                  <li key={`${c.group}-${c.label}`}>
                    {header && <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-widest text-muted">{c.group}</p>}
                    <button
                      id={`cmd-${i}`}
                      role="option"
                      aria-selected={i === idx}
                      onMouseEnter={() => setIdx(i)}
                      onClick={() => run(c)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm ${
                        i === idx ? 'bg-accent/15 text-ink' : 'text-muted'
                      }`}
                    >
                      <Icon className={`h-4 w-4 ${i === idx ? 'text-accent' : ''}`} />
                      {c.label}
                    </button>
                  </li>
                )
              })}
            </ul>
            <div className="flex items-center gap-4 border-t border-line px-4 py-2.5 text-[11px] text-muted">
              <span><span className="kbd">↑</span> <span className="kbd">↓</span> move</span>
              <span><span className="kbd">Enter</span> open</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
