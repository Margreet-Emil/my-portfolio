import { useState, useEffect } from 'react'
import { T } from '../theme'

const links = [
  { label: 'About',    href: '#about'    },
  { label: 'Skills',   href: '#skills'   },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact',  href: '#contact'  },
]

export default function Navbar({ isDark, onToggle }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const tk = isDark ? T.dark : T.light

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])

  useEffect(() => {
    const h = () => { if (window.innerWidth >= 768) setMenuOpen(false) }
    window.addEventListener('resize', h)
    return () => window.removeEventListener('resize', h)
  }, [])

  return (
    <>
      {/* ── Header bar ── */}
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        height: 68,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 1.5rem',
        background: scrolled ? tk.navBg : 'transparent',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
        boxShadow: scrolled ? `0 1px 0 ${tk.navBorder}` : 'none',
        transition: 'background 0.4s, box-shadow 0.4s',
      }}>

        {/* Logo */}
        <a href="#" style={{
          fontFamily: 'Syne, sans-serif',
          fontWeight: 800, fontSize: '1.25rem',
          textDecoration: 'none', flexShrink: 0,
          background: 'linear-gradient(135deg, #a78bfa, #38bdf8)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
        }}>
          &lt;dev/&gt;
        </a>

        {/* Desktop nav */}
        <nav className="nb-desktop-nav">
          {links.map(l => (
            <a key={l.href} href={l.href} style={{
              color: tk.textNav, textDecoration: 'none',
              fontWeight: 500, fontSize: '0.92rem',
              transition: 'color 0.2s',
            }}
              onMouseEnter={e => e.target.style.color = '#a78bfa'}
              onMouseLeave={e => e.target.style.color = tk.textNav}
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Right controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>

          {/* Dark/light pill toggle */}
          <button
            onClick={onToggle}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            style={{
              position: 'relative',
              width: 64, height: 32, borderRadius: 999,
              cursor: 'pointer', border: 'none', padding: 0,
              background: isDark
                ? 'linear-gradient(135deg, #1e1040, #2d1b69)'
                : 'linear-gradient(135deg, #e0f2fe, #bfdbfe)',
              boxShadow: isDark
                ? '0 0 12px rgba(124,58,237,0.4), inset 0 1px 0 rgba(255,255,255,0.08)'
                : '0 0 12px rgba(56,189,248,0.3), inset 0 1px 0 rgba(255,255,255,0.6)',
              transition: 'all 0.4s cubic-bezier(0.4,0,0.2,1)',
              flexShrink: 0,
            }}
          >
            <span style={{
              position: 'absolute', left: 7, top: '50%', transform: 'translateY(-50%)',
              fontSize: '0.7rem', opacity: isDark ? 0.5 : 1,
              transition: 'opacity 0.3s', pointerEvents: 'none',
            }}>☀️</span>
            <span style={{
              position: 'absolute', right: 7, top: '50%', transform: 'translateY(-50%)',
              fontSize: '0.7rem', opacity: isDark ? 1 : 0.5,
              transition: 'opacity 0.3s', pointerEvents: 'none',
            }}>🌙</span>
            <span style={{
              position: 'absolute',
              top: 3, left: isDark ? 'calc(100% - 29px)' : 3,
              width: 26, height: 26, borderRadius: '50%',
              background: isDark
                ? 'linear-gradient(135deg, #a78bfa, #7c3aed)'
                : 'linear-gradient(135deg, #fbbf24, #f59e0b)',
              boxShadow: isDark
                ? '0 2px 8px rgba(124,58,237,0.6)'
                : '0 2px 8px rgba(245,158,11,0.5)',
              transition: 'left 0.35s cubic-bezier(0.4,0,0.2,1), background 0.4s, box-shadow 0.4s',
            }} />
          </button>

          {/* Hire Me — hidden on mobile */}
          <a href="#contact" className="nb-hire-btn" style={{
            background: 'linear-gradient(135deg, #7c3aed, #6d28d9)',
            color: 'white', textDecoration: 'none',
            padding: '0.48rem 1.1rem', borderRadius: 8,
            fontSize: '0.82rem', fontWeight: 600,
            boxShadow: '0 0 18px rgba(124,58,237,0.35)',
            transition: 'opacity 0.2s, transform 0.2s',
          }}
            onMouseEnter={e => { e.target.style.opacity = '0.85'; e.target.style.transform = 'translateY(-1px)' }}
            onMouseLeave={e => { e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0)' }}
          >
            Hire Me
          </a>

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setMenuOpen(o => !o)}
            className="nb-hamburger"
            aria-label="Toggle menu"
            style={{
              background: 'none',
              border: `1px solid ${tk.hamburgerBdr}`,
              borderRadius: 8,
              color: tk.hamburgerColor,
              cursor: 'pointer',
              width: 38, height: 38,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.1rem',
              transition: 'border-color 0.2s, color 0.4s',
            }}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>

      {/* ── Mobile dropdown ── */}
      <div style={{
        position: 'fixed', top: 68, left: 0, right: 0, zIndex: 99,
        background: tk.mobileBg,
        backdropFilter: 'blur(16px)',
        borderBottom: `1px solid ${tk.mobileItemBdr}`,
        maxHeight: menuOpen ? '340px' : '0',
        padding: menuOpen ? '1.25rem 1.5rem 1.5rem' : '0 1.5rem',
        overflow: 'hidden',
        transition: 'max-height 0.35s cubic-bezier(0.4,0,0.2,1), padding 0.35s ease, background 0.4s',
        display: 'flex', flexDirection: 'column', gap: '0.1rem',
      }}>
        {links.map((l, i) => (
          <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} style={{
            color: tk.textNav, textDecoration: 'none',
            padding: '0.75rem 0', fontSize: '1rem', fontWeight: 500,
            borderBottom: i < links.length - 1 ? `1px solid ${tk.mobileItemBdr}` : 'none',
            opacity: menuOpen ? 1 : 0,
            transform: menuOpen ? 'translateY(0)' : 'translateY(-8px)',
            transition: `color 0.2s, opacity 0.3s ${i * 0.05}s, transform 0.3s ${i * 0.05}s`,
          }}
            onMouseEnter={e => e.target.style.color = '#a78bfa'}
            onMouseLeave={e => e.target.style.color = tk.textNav}
          >
            {l.label}
          </a>
        ))}
        <a href="#contact" onClick={() => setMenuOpen(false)} style={{
          marginTop: '0.75rem',
          background: 'linear-gradient(135deg, #7c3aed, #6d28d9)',
          color: 'white', textDecoration: 'none', textAlign: 'center',
          padding: '0.7rem', borderRadius: 8,
          fontSize: '0.9rem', fontWeight: 600,
          boxShadow: '0 0 18px rgba(124,58,237,0.3)',
          opacity: menuOpen ? 1 : 0,
          transition: 'opacity 0.3s 0.2s',
        }}>
          Hire Me
        </a>
      </div>

      <style>{`
        .nb-desktop-nav { display: flex; gap: 2.5rem; }
        .nb-hire-btn    { display: inline-block; }
        .nb-hamburger   { display: none; }

        @media (max-width: 767px) {
          .nb-desktop-nav { display: none !important; }
          .nb-hire-btn    { display: none !important; }
          .nb-hamburger   { display: flex !important; }
        }
      `}</style>
    </>
  )
}
