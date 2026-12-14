// import { useEffect, useRef } from 'react'
// import { T } from '../theme'

// const roles = ['Full-Stack Developer', 'Front-End Developer',  '.NET Developer']

// const techStack = [
//   { name: 'React',      color: '#61dafb' },
//   { name: 'Node.js',    color: '#6cc24a' },
//   { name: 'TypeScript', color: '#3178c6' },
//   { name: 'Next.js',    color: '#6366f1' },
//   { name: 'Tailwind',   color: '#38bdf8' },
//   { name: 'PostgreSQL', color: '#336791' },
// ]

// export default function Hero({ isDark }) {
//   const roleRef   = useRef(null)
//   const tk = isDark ? T.dark : T.light

//   // Typewriter
//   useEffect(() => {
//     let idx = 0, charIdx = 0, deleting = false, timer
//     const tick = () => {
//       if (!roleRef.current) return
//       const cur = roles[idx]
//       if (!deleting) {
//         roleRef.current.textContent = cur.slice(0, charIdx + 1)
//         charIdx++
//         if (charIdx === cur.length) { deleting = true; timer = setTimeout(tick, 2200); return }
//       } else {
//         roleRef.current.textContent = cur.slice(0, charIdx - 1)
//         charIdx--
//         if (charIdx === 0) { deleting = false; idx = (idx + 1) % roles.length }
//       }
//       timer = setTimeout(tick, deleting ? 42 : 85)
//     }
//     timer = setTimeout(tick, 900)
//     return () => clearTimeout(timer)
//   }, [])

//   return (
//     <section style={{
//       minHeight: '100vh',
//       display: 'flex', alignItems: 'center',
//       paddingTop: 80, paddingBottom: 48,
//       position: 'relative', overflow: 'hidden',
//       background: tk.bg,
//       transition: 'background 0.45s ease',
//     }}>

//       {/* Grid overlay */}
//       <div style={{
//         position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
//         backgroundImage: `linear-gradient(${tk.gridLine ?? 'rgba(255,255,255,0.025)'} 1px, transparent 1px), linear-gradient(90deg, ${tk.gridLine ?? 'rgba(255,255,255,0.025)'} 1px, transparent 1px)`,
//         backgroundSize: '56px 56px',
//         maskImage: 'radial-gradient(ellipse 85% 70% at 50% 40%, black 30%, transparent 100%)',
//         WebkitMaskImage: 'radial-gradient(ellipse 85% 70% at 50% 40%, black 30%, transparent 100%)',
//       }} />

//       {/* Ambient orbs */}
//       <div style={{ position: 'absolute', top: '12%', left: '8%', width: 500, height: 500, borderRadius: '50%', background: `radial-gradient(circle, ${tk.orb1}, transparent 70%)`, filter: 'blur(60px)', pointerEvents: 'none', zIndex: 0 }} />
//       <div style={{ position: 'absolute', bottom: '8%', right: '4%', width: 360, height: 360, borderRadius: '50%', background: `radial-gradient(circle, ${tk.orb2}, transparent 70%)`, filter: 'blur(50px)', pointerEvents: 'none', zIndex: 0 }} />

//       {/* Content */}
//       <div style={{ maxWidth: 1120, margin: '0 auto', padding: '0 1.25rem', width: '100%', position: 'relative', zIndex: 1 }}>
//         <div className="hero-grid">

//           {/* ── LEFT ── */}
//           <div className="hero-left">

//             {/* Available badge */}
//             <div className="hero-anim" style={{ animationDelay: '0s', marginBottom: '1.5rem' }}>
//               <span style={{
//                 display: 'inline-flex', alignItems: 'center', gap: 8,
//                 padding: '5px 14px', borderRadius: 100,
//                 border: '1px solid rgba(124,58,237,0.35)',
//                 background: 'rgba(124,58,237,0.09)',
//                 fontSize: '0.72rem', fontWeight: 600,
//                 color: '#a78bfa', letterSpacing: '0.05em', textTransform: 'uppercase',
//               }}>
//                 <span style={{
//                   width: 7, height: 7, borderRadius: '50%',
//                   background: '#a78bfa',
//                   boxShadow: '0 0 8px 3px rgba(167,139,250,0.7)',
//                   animation: 'pulseGlow 2s ease-in-out infinite',
//                 }} />
//                 Available for work
//               </span>
//             </div>

//             {/* Heading */}
//             <h1 className="hero-anim" style={{
//               fontFamily: 'Syne, sans-serif',
//               fontSize: 'clamp(2.4rem, 7vw, 4.6rem)',
//               fontWeight: 800, lineHeight: 1.07,
//               letterSpacing: '-1.5px', margin: '0 0 1.4rem',
//               animationDelay: '0.12s',
//             }}>
//               <span style={{
//                 display: 'block', color: tk.subRole,
//                 fontSize: '0.5em', fontWeight: 400,
//                 letterSpacing: '0.12em', marginBottom: '0.25em',
//                 textTransform: 'uppercase',
//               }}>
//                 Hello, I'm
//                 </span>
   
//  <span style={{
//                 display: 'block',
//                 background:'linear-gradient(135deg, #afcaee 0%, #8e6df0 55%, #6e0ebd 100%)',
//                 WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
//               }}>
//                 Margreet
//               </span>

//               <span style={{
//                 display: 'block',
//                 background: 'linear-gradient(135deg, #f472b6 0%, #a78bfa 100%)',
//                 WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
//               }}>
//                 Emil.
//               </span>
//             </h1>

//             {/* Typing subtitle */}
//             <p className="hero-anim" style={{
//               fontSize: 'clamp(0.9rem, 2.5vw, 1rem)',
//               fontWeight: 300, lineHeight: 1.85,
//               color: tk.textMuted,
//               maxWidth: 420, margin: '0 0 2.2rem',
//               animationDelay: '0.26s',
//             }}>
//               Crafting{' '}
//               <span style={{ color: tk.textPrimary, fontWeight: 600 }}>
//                 <span ref={roleRef}>Full-Stack Developer</span>
//                 <span style={{
//                   display: 'inline-block', width: 2, height: '1em',
//                   background: '#a78bfa', marginLeft: 3,
//                   verticalAlign: 'text-bottom', borderRadius: 1,
//                   animation: 'blink 1.06s step-end infinite',
//                 }} />
//               </span>{' '}
//               experiences — turning ideas into fast, beautiful, and scalable web apps.
//             </p>

//             {/* CTA buttons */}
//             <div className="hero-anim hero-btns" style={{
//               display: 'flex', flexWrap: 'wrap', gap: '0.75rem',
//               marginBottom: '2.2rem', animationDelay: '0.4s',
//             }}>
//               <a href="#projects" style={{
//                 display: 'inline-flex', alignItems: 'center', gap: 8,
//                 padding: '11px 24px', borderRadius: 10,
//                 background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
//                 color: '#fff', fontWeight: 600, fontSize: '0.88rem',
//                 textDecoration: 'none',
//                 boxShadow: '0 4px 22px rgba(124,58,237,0.4)',
//                 transition: 'transform 0.2s, box-shadow 0.2s',
//               }}
//                 onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(124,58,237,0.55)' }}
//                 onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 22px rgba(124,58,237,0.4)' }}
//               >
//                 View Projects
//                 <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
//                 </svg>
//               </a>

//               <a href="#contact" style={{
//                 display: 'inline-flex', alignItems: 'center', gap: 8,
//                 padding: '11px 24px', borderRadius: 10,
//                 color: tk.btnOutlineText,
//                 fontWeight: 600, fontSize: '0.88rem',
//                 textDecoration: 'none',
//                 border: `1px solid ${tk.btnOutlineBdr}`,
//                 background: tk.btnOutlineBg,
//                 backdropFilter: 'blur(8px)',
//                 transition: 'all 0.25s',
//               }}
//                 onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(167,139,250,0.5)'; e.currentTarget.style.background = 'rgba(124,58,237,0.1)' }}
//                 onMouseLeave={e => { e.currentTarget.style.borderColor = tk.btnOutlineBdr; e.currentTarget.style.background = tk.btnOutlineBg }}
//               >
//                 Let's Connect
//               </a>
//             </div>

//             {/* Social links */}
//             <div className="hero-anim hero-socials" style={{ display: 'flex', gap: '1.5rem', animationDelay: '0.55s' }}>
//               {[
//                 { href: 'https://www.linkedin.com/in/margreet-emil-0054682a3/', label: 'LinkedIn', icon: 'linkedin' },
//                 { href: 'https://github.com/Margreet-Emil',                     label: 'GitHub',   icon: 'github'   },
//               ].map(({ href, label, icon }) => (
//                 <a key={label} href={href} target="_blank" rel="noopener noreferrer" style={{
//                   display: 'inline-flex', alignItems: 'center', gap: 7,
//                   color: tk.socialColor, fontSize: '0.84rem', fontWeight: 500,
//                   textDecoration: 'none', transition: 'color 0.25s',
//                 }}
//                   onMouseEnter={e => e.currentTarget.style.color = '#a78bfa'}
//                   onMouseLeave={e => e.currentTarget.style.color = tk.socialColor}
//                 >
//                   <img
//                     src={`https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/${icon}.svg`}
//                     alt={label}
//                     style={{ width: 17, height: 17, filter: tk.iconFilter }}
//                   />
//                   {label}
//                 </a>
//               ))}
//             </div>
//           </div>

//           {/* ── RIGHT — Card ── */}
//           <div className="hero-right">
//             <div className="hero-anim" style={{ animationDelay: '0.45s', position: 'relative', width: '100%', maxWidth: 400 }}>

//               {/* Glow orbs behind card */}
//               <div style={{ position: 'absolute', width: 280, height: 280, borderRadius: '50%', background: `radial-gradient(circle, ${tk.orb1}, transparent 70%)`, top: -70, left: -60, filter: 'blur(4px)', pointerEvents: 'none' }} />
//               <div style={{ position: 'absolute', width: 200, height: 200, borderRadius: '50%', background: `radial-gradient(circle, ${tk.orb2}, transparent 70%)`, bottom: -40, right: -20, filter: 'blur(4px)', pointerEvents: 'none' }} />

//               {/* Top floating badge */}
//               <div style={{
//                 position: 'absolute', top: -20, right: 12, zIndex: 10,
//                 background: tk.badgeBg, backdropFilter: 'blur(20px)',
//                 border: '1px solid rgba(124,58,237,0.3)',
//                 borderRadius: 12, padding: '8px 13px',
//                 fontSize: '0.72rem', fontWeight: 600, color: '#a78bfa',
//                 display: 'flex', alignItems: 'center', gap: 6,
//                 boxShadow: isDark ? '0 8px 28px rgba(0,0,0,0.45)' : '0 4px 20px rgba(124,58,237,0.12)',
//                 whiteSpace: 'nowrap',
//                 animation: 'floatY 3.5s ease-in-out infinite',
//               }}>
//                 ⚡ React &amp; TypeScript Expert
//               </div>

//               {/* Main profile card */}
//               <div style={{
//                 background: tk.cardBg,
//                 backdropFilter: 'blur(28px)',
//                 border: `1px solid ${tk.cardBorder}`,
//                 borderRadius: 24, padding: '1.75rem',
//                 position: 'relative', zIndex: 2,
//                 boxShadow: tk.shadow,
//                 transition: 'background 0.4s, border-color 0.4s, box-shadow 0.4s',
//               }}>
//                 <div style={{ display: 'flex', alignItems: 'center', gap: 13, marginBottom: '1.4rem' }}>
//                   <div style={{
//                     width: 46, height: 46, borderRadius: 13, flexShrink: 0,
//                     background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
//                     display: 'flex', alignItems: 'center', justifyContent: 'center',
//                     fontSize: '1.15rem', boxShadow: '0 4px 16px rgba(124,58,237,0.4)',
//                   }}>💻</div>
//                   <div>
//                     <div style={{
//                       fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.93rem',
//                       background: 'linear-gradient(135deg, #a78bfa, #38bdf8)',
//                       WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
//                     }}>
//                       Margreet Emil
//                     </div>
//                     <div style={{ fontSize: '0.74rem', color: tk.textFaint, marginTop: 2 }}>
//                       Full-Stack Web Developer
//                     </div>
//                   </div>
//                 </div>

//                 <div style={{ height: 1, background: 'linear-gradient(90deg, rgba(124,58,237,0.35), transparent)', marginBottom: '1.25rem' }} />

//                 <div style={{ fontSize: '0.68rem', fontWeight: 600, color: tk.textFaint, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
//                   Tech Stack
//                 </div>

//                 <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
//                   {techStack.map(({ name, color }) => (
//                     <span key={name} style={{
//                       padding: '5px 11px', borderRadius: 8,
//                       fontSize: '0.72rem', fontWeight: 500,
//                       background: tk.tagBg, color: tk.tagText,
//                       border: `1px solid ${tk.tagBorder}`,
//                       display: 'flex', alignItems: 'center', gap: 5,
//                       cursor: 'default', transition: 'all 0.22s',
//                     }}
//                       onMouseEnter={e => { e.currentTarget.style.borderColor = color + '66'; e.currentTarget.style.color = color; e.currentTarget.style.background = color + '15' }}
//                       onMouseLeave={e => { e.currentTarget.style.borderColor = tk.tagBorder; e.currentTarget.style.color = tk.tagText; e.currentTarget.style.background = tk.tagBg }}
//                     >
//                       <span style={{ width: 6, height: 6, borderRadius: '50%', background: color, opacity: 0.85, flexShrink: 0 }} />
//                       {name}
//                     </span>
//                   ))}
//                 </div>
//               </div>

//               {/* Bottom floating badge */}
//               <div style={{
//                 position: 'absolute', bottom: -20, left: 12, zIndex: 10,
//                 background: tk.badgeBg, backdropFilter: 'blur(20px)',
//                 border: '1px solid rgba(6,182,212,0.3)',
//                 borderRadius: 12, padding: '8px 13px',
//                 fontSize: '0.72rem', fontWeight: 600, color: '#22d3ee',
//                 display: 'flex', alignItems: 'center', gap: 6,
//                 whiteSpace: 'nowrap',
//                 animation: 'floatY 3.5s ease-in-out 1.2s infinite',
//               }}>
//                 🚀 Open to opportunities
//               </div>
//             </div>
//           </div>

//         </div>
//       </div>

//       <style>{`
//         @keyframes pulseGlow {
//           0%, 100% { opacity: 1; transform: scale(1); }
//           50%       { opacity: 0.55; transform: scale(1.35); }
//         }
//         @keyframes floatY {
//           0%, 100% { transform: translateY(0px); }
//           50%       { transform: translateY(-8px); }
//         }
//         @keyframes heroFadeUp {
//           from { opacity: 0; transform: translateY(22px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//         @keyframes blink {
//           0%, 100% { opacity: 1; }
//           50%       { opacity: 0; }
//         }
//         .hero-anim {
//           opacity: 0;
//           animation: heroFadeUp 0.7s ease forwards;
//         }
//         .hero-grid {
//           display: grid;
//           grid-template-columns: 1fr;
//           gap: 3rem;
//           align-items: center;
//         }
//         .hero-left  { order: 2; text-align: center; }
//         .hero-right { order: 1; display: flex; justify-content: center; padding-top: 2.5rem; }

//         @media (min-width: 768px) {
//           .hero-left { text-align: left; }
//           .hero-btns, .hero-socials { justify-content: flex-start !important; }
//         }
//         @media (min-width: 1024px) {
//           .hero-grid  { grid-template-columns: 1fr 1fr; gap: 5rem; }
//           .hero-left  { order: 1; }
//           .hero-right { order: 2; padding-top: 0; }
//         }
//         @media (max-width: 767px) {
//           .hero-btns, .hero-socials { justify-content: center; }
//         }
//         @media (max-width: 480px) {
//           .hero-right > div > div:first-of-type,
//           .hero-right > div > div:last-of-type { display: none; }
//         }
//       `}</style>
//     </section>
//   )
// }
import { useEffect, useRef } from 'react'
import { T } from '../theme'

const roles = ['Full-Stack Developer', 'Front-End Developer', 'React Specialist', '.NET Developer']

const techStack = [
  { name: 'React',      color: '#61dafb' },
  { name: 'Node.js',    color: '#6cc24a' },
  { name: 'TypeScript', color: '#3178c6' },
  { name: 'Next.js',    color: '#6366f1' },
  { name: 'Tailwind',   color: '#38bdf8' },
  { name: 'PostgreSQL', color: '#336791' },
]

export default function Hero({ isDark }) {
  const roleRef   = useRef(null)
  const tk = isDark ? T.dark : T.light

  // Typewriter
  useEffect(() => {
    let idx = 0, charIdx = 0, deleting = false, timer
    const tick = () => {
      if (!roleRef.current) return
      const cur = roles[idx]
      if (!deleting) {
        roleRef.current.textContent = cur.slice(0, charIdx + 1)
        charIdx++
        if (charIdx === cur.length) { deleting = true; timer = setTimeout(tick, 2200); return }
      } else {
        roleRef.current.textContent = cur.slice(0, charIdx - 1)
        charIdx--
        if (charIdx === 0) { deleting = false; idx = (idx + 1) % roles.length }
      }
      timer = setTimeout(tick, deleting ? 42 : 85)
    }
    timer = setTimeout(tick, 900)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex', alignItems: 'center',
      paddingTop: 80, paddingBottom: 48,
      position: 'relative', overflow: 'hidden',
      background: tk.bg,
      transition: 'background 0.45s ease',
    }}>

      {/* Grid overlay */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
        backgroundImage: `linear-gradient(${tk.gridLine ?? 'rgba(255,255,255,0.025)'} 1px, transparent 1px), linear-gradient(90deg, ${tk.gridLine ?? 'rgba(255,255,255,0.025)'} 1px, transparent 1px)`,
        backgroundSize: '56px 56px',
        maskImage: 'radial-gradient(ellipse 85% 70% at 50% 40%, black 30%, transparent 100%)',
        WebkitMaskImage: 'radial-gradient(ellipse 85% 70% at 50% 40%, black 30%, transparent 100%)',
      }} />

      {/* Ambient orbs */}
      <div style={{ position: 'absolute', top: '12%', left: '8%', width: 500, height: 500, borderRadius: '50%', background: `radial-gradient(circle, ${tk.orb1}, transparent 70%)`, filter: 'blur(60px)', pointerEvents: 'none', zIndex: 0 }} />
      <div style={{ position: 'absolute', bottom: '8%', right: '4%', width: 360, height: 360, borderRadius: '50%', background: `radial-gradient(circle, ${tk.orb2}, transparent 70%)`, filter: 'blur(50px)', pointerEvents: 'none', zIndex: 0 }} />

      {/* Content */}
      <div style={{ maxWidth: 1120, margin: '0 auto', padding: '0 1.25rem', width: '100%', position: 'relative', zIndex: 1 }}>
        <div className="hero-grid">

          {/* ── LEFT ── */}
          <div className="hero-left">

            {/* Available badge */}
            <div className="hero-anim" style={{ animationDelay: '0s', marginBottom: '1.5rem' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '5px 14px', borderRadius: 100,
                border: '1px solid rgba(124,58,237,0.35)',
                background: 'rgba(124,58,237,0.09)',
                fontSize: '0.72rem', fontWeight: 600,
                color: '#a78bfa', letterSpacing: '0.05em', textTransform: 'uppercase',
              }}>
                <span style={{
                  width: 7, height: 7, borderRadius: '50%',
                  background: '#a78bfa',
                  boxShadow: '0 0 8px 3px rgba(167,139,250,0.7)',
                  animation: 'pulseGlow 2s ease-in-out infinite',
                }} />
                Available for work
              </span>
            </div>

            {/* Heading */}
            <h1 className="hero-anim" style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: 'clamp(2.4rem, 7vw, 4.6rem)',
              fontWeight: 800, lineHeight: 1.07,
              letterSpacing: '-1.5px', margin: '0 0 1.4rem',
              animationDelay: '0.12s',
            }}>
              <span style={{
                display: 'block', color: tk.subRole,
                fontSize: '0.5em', fontWeight: 400,
                letterSpacing: '0.12em', marginBottom: '0.25em',
                textTransform: 'uppercase',
              }}>
                Hello, I'm
                </span>
   
 <span style={{
                display: 'block',
                background:'linear-gradient(135deg, #afcaee 0%, #8e6df0 55%, #6e0ebd 100%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>
                Margreet
              </span>

              <span style={{
                display: 'block',
                background: 'linear-gradient(135deg, #f472b6 0%, #a78bfa 100%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>
                Emil.
              </span>
            </h1>

            {/* Typing subtitle */}
            <p className="hero-anim" style={{
              fontSize: 'clamp(0.9rem, 2.5vw, 1rem)',
              fontWeight: 300, lineHeight: 1.85,
              color: tk.textMuted,
              maxWidth: 420, margin: '0 0 2.2rem',
              animationDelay: '0.26s',
            }}>
              Crafting{' '}
              <span style={{ color: tk.textPrimary, fontWeight: 600 }}>
                <span ref={roleRef}>Full-Stack Developer</span>
                <span style={{
                  display: 'inline-block', width: 2, height: '1em',
                  background: '#a78bfa', marginLeft: 3,
                  verticalAlign: 'text-bottom', borderRadius: 1,
                  animation: 'blink 1.06s step-end infinite',
                }} />
              </span>{' '}
              experiences — turning ideas into fast, beautiful, and scalable web apps.
            </p>

            {/* CTA buttons */}
            <div className="hero-anim hero-btns" style={{
              display: 'flex', flexWrap: 'wrap', gap: '0.75rem',
              marginBottom: '2.2rem', animationDelay: '0.4s',
            }}>
              <a href="#projects" style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '11px 24px', borderRadius: 10,
                background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
                color: '#fff', fontWeight: 600, fontSize: '0.88rem',
                textDecoration: 'none',
                boxShadow: '0 4px 22px rgba(124,58,237,0.4)',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(124,58,237,0.55)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 22px rgba(124,58,237,0.4)' }}
              >
                View Projects
                <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>

              <a href="#contact" style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '11px 24px', borderRadius: 10,
                color: tk.btnOutlineText,
                fontWeight: 600, fontSize: '0.88rem',
                textDecoration: 'none',
                border: `1px solid ${tk.btnOutlineBdr}`,
                background: tk.btnOutlineBg,
                backdropFilter: 'blur(8px)',
                transition: 'all 0.25s',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(167,139,250,0.5)'; e.currentTarget.style.background = 'rgba(124,58,237,0.1)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = tk.btnOutlineBdr; e.currentTarget.style.background = tk.btnOutlineBg }}
              >
                Let's Connect
              </a>
            </div>

            {/* Social links */}
            <div className="hero-anim hero-socials" style={{ display: 'flex', gap: '1.5rem', animationDelay: '0.55s' }}>
              {[
                { href: 'https://www.linkedin.com/in/margreet-emil-0054682a3/', label: 'LinkedIn', icon: 'linkedin' },
                { href: 'https://github.com/Margreet-Emil',                     label: 'GitHub',   icon: 'github'   },
              ].map(({ href, label, icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" style={{
                  display: 'inline-flex', alignItems: 'center', gap: 7,
                  color: tk.socialColor, fontSize: '0.84rem', fontWeight: 500,
                  textDecoration: 'none', transition: 'color 0.25s',
                }}
                  onMouseEnter={e => e.currentTarget.style.color = '#a78bfa'}
                  onMouseLeave={e => e.currentTarget.style.color = tk.socialColor}
                >
                  <img
                    src={`https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/${icon}.svg`}
                    alt={label}
                    style={{ width: 17, height: 17, filter: tk.iconFilter }}
                  />
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* ── RIGHT — Card ── */}
          <div className="hero-right">
            <div className="hero-anim" style={{ animationDelay: '0.45s', position: 'relative', width: '100%', maxWidth: 400 }}>

              {/* Glow orbs behind card */}
              <div style={{ position: 'absolute', width: 280, height: 280, borderRadius: '50%', background: `radial-gradient(circle, ${tk.orb1}, transparent 70%)`, top: -70, left: -60, filter: 'blur(4px)', pointerEvents: 'none' }} />
              <div style={{ position: 'absolute', width: 200, height: 200, borderRadius: '50%', background: `radial-gradient(circle, ${tk.orb2}, transparent 70%)`, bottom: -40, right: -20, filter: 'blur(4px)', pointerEvents: 'none' }} />

              {/* Top floating badge */}
              <div style={{
                position: 'absolute', top: -20, right: 12, zIndex: 10,
                background: tk.badgeBg, backdropFilter: 'blur(20px)',
                border: '1px solid rgba(124,58,237,0.3)',
                borderRadius: 12, padding: '8px 13px',
                fontSize: '0.72rem', fontWeight: 600, color: '#a78bfa',
                display: 'flex', alignItems: 'center', gap: 6,
                boxShadow: isDark ? '0 8px 28px rgba(0,0,0,0.45)' : '0 4px 20px rgba(124,58,237,0.12)',
                whiteSpace: 'nowrap',
                animation: 'floatY 3.5s ease-in-out infinite',
              }}>
                ⚡ React &amp; TypeScript Expert
              </div>

              {/* Main profile card */}
              <div style={{
                background: tk.cardBg,
                backdropFilter: 'blur(28px)',
                border: `1px solid ${tk.cardBorder}`,
                borderRadius: 24, padding: '1.75rem',
                position: 'relative', zIndex: 2,
                boxShadow: tk.shadow,
                transition: 'background 0.4s, border-color 0.4s, box-shadow 0.4s',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 13, marginBottom: '1.4rem' }}>
                  <div style={{
                    width: 46, height: 46, borderRadius: 13, flexShrink: 0,
                    background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.15rem', boxShadow: '0 4px 16px rgba(124,58,237,0.4)',
                  }}>💻</div>
                  <div>
                    <div style={{
                      fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.93rem',
                      background: 'linear-gradient(135deg, #a78bfa, #38bdf8)',
                      WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                    }}>
                      Margreet Emil
                    </div>
                    <div style={{ fontSize: '0.74rem', color: tk.textFaint, marginTop: 2 }}>
                      Full-Stack Web Developer
                    </div>
                  </div>
                </div>

                <div style={{ height: 1, background: 'linear-gradient(90deg, rgba(124,58,237,0.35), transparent)', marginBottom: '1.25rem' }} />

                <div style={{ fontSize: '0.68rem', fontWeight: 600, color: tk.textFaint, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                  Tech Stack
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                  {techStack.map(({ name, color }) => (
                    <span key={name} style={{
                      padding: '5px 11px', borderRadius: 8,
                      fontSize: '0.72rem', fontWeight: 500,
                      background: tk.tagBg, color: tk.tagText,
                      border: `1px solid ${tk.tagBorder}`,
                      display: 'flex', alignItems: 'center', gap: 5,
                      cursor: 'default', transition: 'all 0.22s',
                    }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = color + '66'; e.currentTarget.style.color = color; e.currentTarget.style.background = color + '15' }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = tk.tagBorder; e.currentTarget.style.color = tk.tagText; e.currentTarget.style.background = tk.tagBg }}
                    >
                      <span style={{ width: 6, height: 6, borderRadius: '50%', background: color, opacity: 0.85, flexShrink: 0 }} />
                      {name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom floating badge */}
              <div style={{
                position: 'absolute', bottom: -20, left: 12, zIndex: 10,
                background: tk.badgeBg, backdropFilter: 'blur(20px)',
                border: '1px solid rgba(6,182,212,0.3)',
                borderRadius: 12, padding: '8px 13px',
                fontSize: '0.72rem', fontWeight: 600, color: '#22d3ee',
                display: 'flex', alignItems: 'center', gap: 6,
                whiteSpace: 'nowrap',
                animation: 'floatY 3.5s ease-in-out 1.2s infinite',
              }}>
                🚀 Open to opportunities
              </div>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @keyframes pulseGlow {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.55; transform: scale(1.35); }
        }
        @keyframes floatY {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-8px); }
        }
        @keyframes heroFadeUp {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
        .hero-anim {
          opacity: 0;
          animation: heroFadeUp 0.7s ease forwards;
        }
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
          align-items: center;
        }
        
        .hero-left  { order: 1; text-align: center; } 
        .hero-right { order: 2; display: flex; justify-content: center; padding-top: 2.5rem; }

        @media (min-width: 768px) {
          .hero-left { text-align: left; }
          .hero-btns, .hero-socials { justify-content: flex-start !important; }
        }
        @media (min-width: 1024px) {
          .hero-grid  { grid-template-columns: 1fr 1fr; gap: 5rem; }
          .hero-left  { order: 1; }
          .hero-right { order: 2; padding-top: 0; }
        }
        @media (max-width: 767px) {
          .hero-btns, .hero-socials { justify-content: center; }
        }
        @media (max-width: 480px) {
          .hero-right > div > div:first-of-type,
          .hero-right > div > div:last-of-type { display: none; }
        }
      `}</style>
    </section>
  )
}