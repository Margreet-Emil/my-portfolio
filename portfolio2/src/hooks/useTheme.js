import { useState, useEffect } from 'react'

export function useTheme() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    document.body.classList.toggle('dark', isDark)
    document.body.classList.toggle('light', !isDark)
    document.body.style.background = isDark ? '#09090f' : '#f5f3ff'
    document.body.style.transition = 'background 0.45s ease'
  }, [isDark])

  return { isDark, toggle: () => setIsDark(d => !d) }
}
