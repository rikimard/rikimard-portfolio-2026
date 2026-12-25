import { useEffect, useRef } from 'react'
import './CursorGlow.css'

// Spotlight lembut di latar yang mengikuti kursor, di semua halaman.
// Tidak aktif di perangkat sentuh dan saat pengguna memilih reduced motion.
function CursorGlow() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!el || !canHover || reduceMotion) return

    let raf = 0
    let x = 0
    let y = 0

    const onMove = (e) => {
      x = e.clientX
      y = e.clientY
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        el.style.setProperty('--x', `${x}px`)
        el.style.setProperty('--y', `${y}px`)
        el.classList.add('is-visible')
      })
    }
    const onLeave = () => el.classList.remove('is-visible')

    window.addEventListener('mousemove', onMove)
    document.documentElement.addEventListener('mouseleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return <div className="cursor-glow" ref={ref} aria-hidden="true" />
}

export default CursorGlow
