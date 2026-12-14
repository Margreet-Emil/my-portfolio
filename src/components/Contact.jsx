import { useState } from 'react'
import { T } from '../theme'

const links = [
   { icon: '✉',  label: 'margreetemil73@gmail.com',         href: 'mailto:margreetemil73@gmail.com' },
  { icon: 'in', label: 'linkedin.com/in/margreet-emil',     href: 'https://www.linkedin.com/in/margreet-emil-0054682a3/' },
  { icon: '<>', label: 'github.com/Margreet-Emil',          href: 'https://github.com/Margreet-Emil' },
  { icon: '📞', label: '01203119828',                       href: 'https://wa.me/201203119828' },
]

const labelStyle = {
  display: 'block',
  fontSize: '0.68rem', fontWeight: 600,
  letterSpacing: '0.1em', textTransform: 'uppercase',
  color: 'rgba(226,232,240,0.38)',
  marginBottom: 6,
}

export default function Contact({ isDark }) {
  const [form, setForm]     = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle')
  const tk = isDark ? T.dark : T.light

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = e => {
    e.preventDefault()
    if (status !== 'idle') return
    setStatus('loading')
    setTimeout(() => {
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setStatus('idle'), 3500)
    }, 1200)
  }

  const inputStyle = {
    width: '100%', boxSizing: 'border-box',
    padding: '0.65rem 0.85rem',
    borderRadius: 9,
    border: `1px solid ${tk.inputBorder}`,
    background: tk.inputBg,
    color: tk.inputColor,
    fontSize: '0.86rem',
    outline: 'none',
    transition: 'border-color 0.2s',
    fontFamily: 'inherit',
  }

  return (
    <section id="contact" style={{
      padding: '7rem 0 6rem',
      background: isDark
        ? 'linear-gradient(180deg, transparent, rgba(124,58,237,0.04) 50%, transparent)'
        : 'linear-gradient(180deg, transparent, rgba(124,58,237,0.03) 50%, transparent)',
    }}>
      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 1.25rem' }}>

        {/* Heading */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <h2 style={{
            fontFamily: 'Syne, sans-serif',
            fontSize: 'clamp(1.9rem, 5vw, 3rem)',
            fontWeight: 800, letterSpacing: '-1px', lineHeight: 1.1,
            margin: '0 0 0.75rem', color: tk.textPrimary,
          }}>
            Let's{' '}
            <span style={{
              background: 'linear-gradient(135deg, #a78bfa, #38bdf8)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              Work Together
            </span>
          </h2>
          <p style={{ color: tk.textMuted, fontSize: '0.88rem', maxWidth: 360, margin: '0 auto' }}>
            Have a project in mind? My inbox is always open.
          </p>
        </div>

        {/* Grid */}
        <div className="contact-grid">

          {/* ── Left: info ── */}
          <div>
            <h3 style={{
              fontFamily: 'Syne, sans-serif', fontWeight: 700,
              fontSize: '1rem', marginBottom: '0.7rem', color: tk.textPrimary,
            }}>
              Get in touch
            </h3>
            <p style={{ color: tk.textMuted, fontSize: '0.87rem', lineHeight: 1.85, marginBottom: '1.75rem' }}>
              I'm available for freelance projects and full-time roles.
              Let's build something great together.
            </p>

            {links.map(l => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '0.7rem 0.9rem', marginBottom: '0.5rem',
                  borderRadius: 10,
                  border: `1px solid ${tk.contactLinkBdr}`,
                  background: tk.contactLinkBg,
                  color: tk.contactLinkTxt,
                  fontSize: '0.83rem', fontWeight: 500,
                  textDecoration: 'none', transition: 'all 0.22s',
                  wordBreak: 'break-all',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(167,139,250,0.35)'
                  e.currentTarget.style.background   = 'rgba(124,58,237,0.08)'
                  e.currentTarget.style.color        = '#c4b5fd'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = tk.contactLinkBdr
                  e.currentTarget.style.background   = tk.contactLinkBg
                  e.currentTarget.style.color        = tk.contactLinkTxt
                }}
              >
                <span style={{
                  width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                  background: tk.iconPillBg,
                  border: `1px solid ${tk.iconPillBdr}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.75rem', fontWeight: 700, color: '#a78bfa', fontFamily: 'monospace',
                }}>
                  {l.icon}
                </span>
                <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {l.label}
                </span>
                <span style={{ opacity: 0.3, fontSize: '0.8rem', flexShrink: 0 }}>→</span>
              </a>
            ))}
          </div>

          {/* ── Right: form ── */}
          <div>
            <form
              onSubmit={submit}
              style={{
                background: tk.formBg,
                border: `1px solid ${tk.formBorder}`,
                borderRadius: 24, padding: '2rem',
                backdropFilter: 'blur(12px)',
                transition: 'background 0.4s, border-color 0.4s',
              }}
            >
              {/* Name + Email row */}
              <div className="contact-form-row">
                {[['name','text','Name','Your name'],['email','email','Email','you@email.com']].map(([n,t,l,p]) => (
                  <div key={n} style={{ flex: 1, minWidth: 0 }}>
                    <label style={{ ...labelStyle, color: tk.labelColor }}>{l}</label>
                    <input
                      type={t} name={n} value={form[n]} onChange={handle}
                      placeholder={p} required
                      style={inputStyle}
                      onFocus={e  => e.target.style.borderColor = 'rgba(167,139,250,0.5)'}
                      onBlur={e   => e.target.style.borderColor = tk.inputBorder}
                    />
                  </div>
                ))}
              </div>

              {/* Subject */}
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ ...labelStyle, color: tk.labelColor }}>Subject</label>
                <input
                  type="text" name="subject" value={form.subject} onChange={handle}
                  placeholder="Project inquiry..."
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'rgba(167,139,250,0.5)'}
                  onBlur={e  => e.target.style.borderColor = tk.inputBorder}
                />
              </div>

              {/* Message */}
              <div style={{ marginBottom: '1.4rem' }}>
                <label style={{ ...labelStyle, color: tk.labelColor }}>Message</label>
                <textarea
                  name="message" value={form.message} onChange={handle}
                  rows={5} placeholder="Tell me about your project..." required
                  style={{ ...inputStyle, resize: 'vertical', minHeight: 110 }}
                  onFocus={e => e.target.style.borderColor = 'rgba(167,139,250,0.5)'}
                  onBlur={e  => e.target.style.borderColor = tk.inputBorder}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={status !== 'idle'}
                style={{
                  width: '100%', padding: '0.9rem',
                  borderRadius: 10, border: 'none',
                  cursor: status !== 'idle' ? 'default' : 'pointer',
                  fontSize: '0.88rem', fontWeight: 600, color: 'white',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  background: status === 'success'
                    ? 'linear-gradient(135deg,#059669,#0891b2)'
                    : 'linear-gradient(135deg,#7c3aed,#2563eb)',
                  boxShadow: status === 'success'
                    ? '0 0 25px rgba(5,150,105,0.4)'
                    : '0 0 25px rgba(124,58,237,0.35)',
                  opacity: status === 'loading' ? 0.7 : 1,
                  transition: 'all 0.3s',
                  fontFamily: 'inherit',
                }}
                onMouseEnter={e => { if (status === 'idle') e.currentTarget.style.transform = 'translateY(-1px)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)' }}
              >
                {status === 'loading' ? (
                  <>
                    <span style={{
                      width: 14, height: 14,
                      border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff',
                      borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'inline-block',
                    }} />
                    Sending…
                  </>
                ) : status === 'success' ? '✓ Message Sent!' : 'Send Message →'}
              </button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.35fr;
          gap: 3.5rem;
        }
        .contact-form-row {
          display: flex;
          gap: 1rem;
          margin-bottom: 1rem;
        }
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr; gap: 2.5rem; }
          .contact-form-row { flex-direction: column; }
        }
      `}</style>
    </section>
  )
}
