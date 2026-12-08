import { useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import github from './data/github.json'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Highlights from './components/Highlights'
import Projects from './components/Projects'
import ProjectModal from './components/ProjectModal'
import Skills from './components/Skills'
import Journey from './components/Journey'
import Research from './components/Research'
import Contact from './components/Contact'
import CommandPalette from './components/CommandPalette'

export default function App() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [projectId, setProjectId] = useState(null)
  const [skill, setSkill] = useState(null)

  const toggleTheme = useCallback(() => {
    setDark((d) => {
      const next = !d
      document.documentElement.classList.toggle('dark', next)
      try { localStorage.setItem('theme', next ? 'dark' : 'light') } catch { /* storage unavailable */ }
      return next
    })
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const openProject = useCallback((id) => setProjectId(id), [])
  const closeProject = useCallback(() => setProjectId(null), [])
  const highlight = skill?.uses ?? null

  return (
    <MotionConfig reducedMotion="user">
      <Nav dark={dark} onToggleTheme={toggleTheme} onOpenPalette={() => setPaletteOpen(true)} />
      <main>
        <Hero avatar={github.user.avatar} onOpenPalette={() => setPaletteOpen(true)} />
        <Highlights />
        <Projects github={github} highlight={highlight} onOpen={openProject} />
        <Skills active={skill} onSelect={setSkill} />
        <Journey highlight={highlight} />
        <Research />
        <Contact fetchedAt={github.fetchedAt} />
      </main>
      <ProjectModal id={projectId} onClose={closeProject} github={github} />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onToggleTheme={toggleTheme}
        onOpenProject={openProject}
        github={github}
      />
    </MotionConfig>
  )
}
