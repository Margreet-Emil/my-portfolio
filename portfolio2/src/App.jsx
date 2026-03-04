import { useState, useEffect } from 'react'
import Navbar   from './components/Navbar'
import Hero     from './components/Hero'
import About    from './components/About'
import Skills   from './components/Skills'
import Projects from './components/Projects'
import Contact  from './components/Contact'
import Footer   from './components/Footer'

function useTheme() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    document.body.classList.toggle('dark',  isDark)
    document.body.classList.toggle('light', !isDark)
    document.body.style.background = isDark ? '#09090f' : '#f5f3ff'
    document.body.style.transition = 'background 0.45s ease'
  }, [isDark])

  // Scroll-reveal observer (shared across all sections)
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return { isDark, toggle: () => setIsDark(d => !d) }
}

export default function App() {
  const { isDark, toggle } = useTheme()

  return (
    <div style={{
      minHeight: '100vh',
      background: isDark ? '#09090f' : '#f5f3ff',
      transition: 'background 0.45s ease',
    }}>
      <Navbar isDark={isDark} onToggle={toggle} />

      <main>
        <Hero     isDark={isDark} />
        <About    isDark={isDark} />
        <Skills   isDark={isDark} />
        <Projects isDark={isDark} />
        <Contact  isDark={isDark} />
      </main>

      <Footer isDark={isDark} />
    </div>
  )
}
