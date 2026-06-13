import { useEffect, useRef } from 'react'
import { T } from '../theme'

const groups = [
  {
    title: 'Frontend', icon: '🎨', color: 'rgba(124,58,237,0.15)',
    skills: [
      { name: 'React / Next.js', pct: 95 },
      { name: 'TypeScript',      pct: 90 },
      { name: 'CSS / Tailwind',  pct: 92 },
      { name: 'JavaScript',      pct: 90 },
    ],
  },
  {
    title: 'Backend', icon: '⚙️', color: 'rgba(37,99,235,0.15)',
    skills: [
      { name: 'ASP.NET',           pct: 89 },
      { name: 'SQL',               pct: 90 },
      { name: 'Node.js / Express', pct: 85 },
      { name: 'MongoDB',           pct: 72 },
    ],
  },
  {
    title: 'DevOps & Tools', icon: '🚀', color: 'rgba(6,182,212,0.15)',
    skills: [
      { name: 'Git / GitHub', pct: 75 },
      { name: 'CI/CD',        pct: 75 },
    ],
  },
]

const tags = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'SQL Server',
  'MongoDB', 'GraphQL', 'Docker', 'MySQL', 'Oracle', 'Prisma', 'Redis',
  'Figma', 'Jest', 'Tailwind', 'Angular',
]

function SkillCard({ group, tk }) {
  const cardRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        cardRef.current?.querySelectorAll('.skill-bar-fill').forEach((bar, i) => {
          setTimeout(() => { bar.style.width = bar.dataset.pct + '%' }, i * 150)
        })
        observer.disconnect()
      }
    }, { threshold: 0.3 })
    if (cardRef.current) observer.observe(cardRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={cardRef} style={{
      background: tk.cardBg,
      border: `1px solid ${tk.cardBorder}`,
      borderRadius: 20, padding: '1.75rem',
      backdropFilter: 'blur(14px)',
      transition: 'border-color 0.3s, transform 0.3s, box-shadow 0.3s, background 0.4s',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = tk.cardHoverBdr
        e.currentTarget.style.transform   = 'translateY(-3px)'
        e.currentTarget.style.boxShadow   = '0 12px 40px rgba(124,58,237,0.12)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = tk.cardBorder
        e.currentTarget.style.transform   = 'translateY(0)'
        e.currentTarget.style.boxShadow   = 'none'
      }}
    >
      <div style={{
        width: 46, height: 46, borderRadius: 12,
        background: group.color,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '1.25rem', marginBottom: '1.1rem',
        boxShadow: `0 0 18px ${group.color}`,
      }}>
        {group.icon}
      </div>

      <div style={{
        fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em',
        textTransform: 'uppercase', color: 'rgba(167,139,250,0.9)',
        marginBottom: '1.25rem', paddingBottom: '0.9rem',
        borderBottom: `1px solid ${tk.skillTitleBdr}`,
      }}>
        {group.title}
      </div>

      {group.skills.map(s => (
        <div key={s.name} style={{ marginBottom: '0.95rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
            <span style={{ fontSize: '0.82rem', color: tk.skillNameColor }}>{s.name}</span>
            <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.73rem', color: tk.skillPctColor }}>
              {s.pct}%
            </span>
          </div>
          <div style={{ height: 5, borderRadius: 10, background: tk.skillBarTrack, overflow: 'hidden' }}>
            <div
              className="skill-bar-fill"
              data-pct={s.pct}
              style={{
                height: '100%', width: 0, borderRadius: 10,
                background: 'linear-gradient(90deg, #7c3aed, #38bdf8)',
                transition: 'width 0.8s cubic-bezier(0.4,0,0.2,1)',
                boxShadow: '0 0 8px rgba(124,58,237,0.5)',
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

export default function Skills({ isDark }) {
  const tk = isDark ? T.dark : T.light

  return (
    <section id="skills" style={{
      padding: '7rem 0 6rem',
      background: isDark
        ? 'linear-gradient(180deg, transparent, rgba(124,58,237,0.04) 50%, transparent)'
        : 'linear-gradient(180deg, transparent, rgba(124,58,237,0.03) 50%, transparent)',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 1.25rem' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <h2 style={{
            fontFamily: 'Syne, sans-serif',
            fontSize: 'clamp(1.9rem, 5vw, 3rem)',
            fontWeight: 800, letterSpacing: '-1px', lineHeight: 1.1,
            margin: '0 0 0.75rem', color: tk.textPrimary,
          }}>
            My{' '}
            <span style={{
              background: 'linear-gradient(135deg, #a78bfa, #38bdf8)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              Toolkit
            </span>
          </h2>
          <p style={{ color: tk.textMuted, fontSize: '0.88rem', maxWidth: 360, margin: '0 auto' }}>
            Technologies I use to build beautiful, performant products.
          </p>
        </div>

        {/* Cards grid */}
        <div className="skills-grid">
          {groups.map(g => <SkillCard key={g.title} group={g} tk={tk} />)}
        </div>

        {/* Tag cloud */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 9, marginTop: '3.5rem' }}>
          {tags.map(t => (
            <span key={t} style={{
              padding: '6px 14px', borderRadius: 50,
              fontSize: '0.78rem', fontWeight: 500,
              border: `1px solid ${tk.tagBorder}`,
              background: tk.tagBg,
              color: tk.tagText,
              transition: 'all 0.25s', cursor: 'default',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(124,58,237,0.5)'
                e.currentTarget.style.color       = '#a78bfa'
                e.currentTarget.style.background  = 'rgba(124,58,237,0.1)'
                e.currentTarget.style.transform   = 'translateY(-3px)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = tk.tagBorder
                e.currentTarget.style.color       = tk.tagText
                e.currentTarget.style.background  = tk.tagBg
                e.currentTarget.style.transform   = ''
              }}
            >
              {t}
            </span>
          ))}
        </div>

      </div>

      <style>{`
        .skills-grid { display: grid; grid-template-columns: 1fr; gap: 1.25rem; }
        @media (min-width: 600px)  { .skills-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 900px)  { .skills-grid { grid-template-columns: repeat(3, 1fr); } }
      `}</style>
    </section>
  )
}
