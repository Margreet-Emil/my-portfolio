import { T } from '../theme'

export default function About({ isDark }) {
  const tk = isDark ? T.dark : T.light

  return (
    <section id="about" style={{
      padding: '7rem 0',
      background: tk.bg,
      transition: 'background 0.45s ease',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 1.5rem' }}>
        <div className="about-grid">

          {/* ── Left: Image ── */}
          <div className="reveal about-img-col">
            <div style={{ position: 'relative' }}>
              <div style={{
                width: '100%', aspectRatio: '4/5', maxWidth: 340,
                margin: '0 auto',
                borderRadius: 28,
                background: `linear-gradient(135deg, rgba(124,58,237,0.2), rgba(56,189,248,0.1))`,
                border: '1px solid rgba(124,58,237,0.35)',
                overflow: 'hidden',
                boxShadow: '0 20px 60px rgba(124,58,237,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <img
                  src={`${import.meta.env.BASE_URL}me.jpeg`}
                  alt="Margreet Emil"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  onError={e => { e.target.style.display = 'none' }}
                />
              </div>

              {/* Floating badge */}
              <div style={{
                position: 'absolute', bottom: -16, right: -16,
                background: tk.cardBg,
                backdropFilter: 'blur(14px)',
                border: `1px solid ${tk.cardBorder}`,
                borderRadius: 12, padding: '14px 18px',
                boxShadow: tk.shadow,
                transition: 'background 0.4s, border-color 0.4s',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: 10,
                    background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1rem', boxShadow: '0 4px 12px rgba(124,58,237,0.4)',
                  }}>✨</div>
                  <div>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1rem', color: tk.textPrimary }}>
                      Full-Stack
                    </div>
                    <div style={{ fontSize: '0.72rem', color: tk.textMuted }}>React & .NET</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Right: Text ── */}
          <div>
            <div className="reveal">
              <span style={{
                display: 'inline-block', fontSize: '0.68rem', fontWeight: 700,
                letterSpacing: '0.14em', textTransform: 'uppercase',
                color: 'rgba(167,139,250,0.85)', marginBottom: '0.75rem',
              }}>
                About Me
              </span>
              <h2 style={{
                fontFamily: 'Syne, sans-serif',
                fontSize: 'clamp(1.8rem, 4vw, 3rem)',
                fontWeight: 800, letterSpacing: '-1px',
                lineHeight: 1.1, marginBottom: '1.5rem',
                color: tk.textPrimary,
              }}>
                Passionate about<br />
                <span style={{
                  background: 'linear-gradient(135deg, #a78bfa, #38bdf8)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                }}>
                  great web experiences
                </span>
              </h2>
            </div>

            <div className="reveal reveal-delay-1" style={{
              color: tk.textMuted, lineHeight: 1.9,
              fontSize: '0.95rem', marginBottom: '2rem',
            }}>
              <p>
                Hello! I'm Margreet, a{' '}
                <strong style={{ color: tk.textPrimary, fontWeight: 600 }}>full-stack web developer</strong>{' '}
                specializing in React and .NET technologies. I love building dynamic, responsive,
                and user-friendly web applications that solve real-world problems.
              </p>
              <br />
              <p>
                I enjoy transforming ideas into clean, efficient, and maintainable code — combining
                React's component-based architecture with .NET's robust back-end capabilities to
                create full-stack solutions.
              </p>
              <br />
              <p>
                When I'm not coding, I'm exploring modern web trends, experimenting with new UI
                designs, and finding ways to improve user experiences. Always eager to take on new
                challenges and collaborate with talented teams.
              </p>
            </div>

            <div className="reveal reveal-delay-2">
              <a
               href={`${import.meta.env.BASE_URL}Margreet Emil CV (1).pdf`}
download="Margreet_Emil_CV.pdf"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  padding: '10px 22px', borderRadius: 10,
                  border: '1px solid rgba(124,58,237,0.4)',
                  background: 'rgba(124,58,237,0.08)',
                  color: '#c4b5fd', fontWeight: 600, fontSize: '0.88rem',
                  textDecoration: 'none', transition: 'all 0.3s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(124,58,237,0.2)'
                  e.currentTarget.style.borderColor = 'rgba(124,58,237,0.8)'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(124,58,237,0.35)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(124,58,237,0.08)'
                  e.currentTarget.style.borderColor = 'rgba(124,58,237,0.4)'
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <svg style={{ width: 17, height: 17 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download CV
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: 5rem;
          align-items: center;
        }
        .reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .reveal.visible { opacity: 1; transform: none; }
        .reveal-delay-1 { transition-delay: 0.1s; }
        .reveal-delay-2 { transition-delay: 0.2s; }

        @media (max-width: 1024px) {
          .about-grid { grid-template-columns: 1fr; gap: 3rem; }
          .about-img-col { display: flex; justify-content: center; }
          .about-img-col > div { max-width: 280px !important; }
        }
      `}</style>
    </section>
  )
}
