import { T } from '../theme'

export default function Footer({ isDark }) {
  const tk = isDark ? T.dark : T.light

  return (
    <footer style={{
      borderTop: `1px solid ${tk.cardBorder}`,
      padding: '2rem 0',
      textAlign: 'center',
      position: 'relative', zIndex: 1,
      background: tk.bg,
      transition: 'background 0.45s ease, border-color 0.4s',
    }}>
      <p style={{ fontSize: '0.78rem', color: tk.textMuted }}>
        Designed &amp; built with{' '}
        <span style={{ color: '#ec4899' }}>♥</span>
        {' '}by{' '}
        <strong style={{ color: tk.textPrimary, fontWeight: 500 }}>Margreet Emil</strong>
        {' '}© {new Date().getFullYear()}
      </p>
    </footer>
  )
}
