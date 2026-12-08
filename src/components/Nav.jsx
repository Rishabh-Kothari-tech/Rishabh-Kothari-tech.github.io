import { useEffect, useState } from 'react'
import { Command, Moon, Sun } from 'lucide-react'

const links = [
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Journey', '#journey'],
  ['Research', '#research'],
  ['Contact', '#contact'],
]

export default function Nav({ dark, onToggleTheme, onOpenPalette }) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition ${scrolled ? 'border-b border-line/60 bg-bg/80 backdrop-blur-md' : ''}`}>
      <nav className="mx-auto flex h-16 max-w-page items-center justify-between px-5" aria-label="Main">
        <a href="#top" className="focus-ring rounded font-display text-lg font-bold">
          RK<span className="text-amber">.</span>
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="focus-ring rounded-lg px-3 py-2 text-sm text-muted transition hover:text-ink">
              {label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenPalette}
            className="focus-ring inline-flex items-center gap-2 rounded-lg border border-line px-2.5 py-1.5 text-sm text-muted hover:text-ink"
            aria-label="Open command palette"
          >
            <Command className="h-4 w-4" />
            <span className="hidden sm:inline">Ctrl K</span>
          </button>
          <button
            onClick={onToggleTheme}
            className="focus-ring rounded-lg border border-line p-2 text-muted hover:text-ink"
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </nav>
    </header>
  )
}
