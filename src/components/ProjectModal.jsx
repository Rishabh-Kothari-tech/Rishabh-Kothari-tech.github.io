import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { projects } from '../data/profile'
import { GitHubIcon } from './BrandIcons'

function Block({ title, children }) {
  return (
    <div className="mt-6">
      <h4 className="font-mono text-[11px] uppercase tracking-widest text-amber">{title}</h4>
      <div className="mt-2 text-[15px] leading-relaxed text-ink/90">{children}</div>
    </div>
  )
}

export default function ProjectModal({ id, onClose, github }) {
  const p = projects.find((x) => x.id === id)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!p) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [p, onClose])

  const live = p?.repo ? github.repos.find((r) => r.name === p.repo) : null

  return (
    <AnimatePresence>
      {p && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-title"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', damping: 26, stiffness: 260 }}
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-line bg-surface p-6 shadow-2xl sm:rounded-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-amber">{p.kicker}</p>
                <h3 id="case-title" className="mt-1 font-display text-2xl font-bold">{p.title}</h3>
                <p className="mt-1 text-sm text-muted">{p.period}</p>
              </div>
              <button ref={closeRef} onClick={onClose} aria-label="Close" className="focus-ring rounded-lg p-2 text-muted hover:bg-raised hover:text-ink">
                <X className="h-5 w-5" />
              </button>
            </div>

            {p.media && (
              <img src={p.media.src} alt={p.media.alt} loading="lazy" className="mt-5 w-full rounded-xl border border-line bg-raised object-contain" />
            )}

            <Block title="Context">{p.caseStudy.context}</Block>
            <Block title="Problem">{p.caseStudy.problem}</Block>
            <Block title="Approach">
              <ul className="list-disc space-y-1.5 pl-5 marker:text-accent">
                {p.caseStudy.approach.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </Block>
            <Block title="My role">{p.caseStudy.role}</Block>
            <Block title="Result">{p.caseStudy.outcome}</Block>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <span key={s} className="rounded-md bg-raised px-2 py-0.5 font-mono text-[11px] text-muted">
                  {s}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              {live ? (
                <a
                  href={live.url}
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 font-semibold text-bg hover:brightness-110"
                >
                  <GitHubIcon /> View repository
                </a>
              ) : (
                <span className="text-sm text-muted">Private repository: happy to walk through it in an interview.</span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
