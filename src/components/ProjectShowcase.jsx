import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import './ProjectShowcase.css'

// Jarak scroll (dalam tinggi layar) untuk berpindah ke proyek berikutnya
const STEP_VH = 0.7

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)

const pad = (n) => String(n).padStart(2, '0')

// Posisi atas panggung sticky (0 di mobile karena tidak sticky)
const stickyTopOf = (track) =>
  parseFloat(getComputedStyle(track.firstElementChild).top) || 0

function ProjectShowcase() {
  const trackRef = useRef(null)
  const [active, setActive] = useState(0)
  const count = projects.length

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const track = trackRef.current
      if (!track) return
      const step = window.innerHeight * STEP_VH
      const progress = (stickyTopOf(track) - track.getBoundingClientRect().top) / step
      setActive(Math.min(count - 1, Math.max(0, Math.round(progress))))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [count])

  // Klik indikator → scroll ke posisi proyek tersebut
  const goTo = (i) => {
    const track = trackRef.current
    const top =
      track.getBoundingClientRect().top + window.scrollY - stickyTopOf(track) +
      i * window.innerHeight * STEP_VH
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <div className="showcase" ref={trackRef} style={{ '--count': count }}>
      <div className="showcase__stage">
        <div className="showcase__cards">
          {projects.map((p, i) => (
            <article
              key={p.slug}
              className={[
                'showcase__card',
                i === active && 'is-active',
                i < active && 'is-past',
              ].filter(Boolean).join(' ')}
            >
              {/* Judul di bawah sudah menjadi tautan utama; kotak gambar hanya area klik tambahan */}
              <Link
                to={`/projects/${p.slug}`}
                className="showcase__frame"
                style={{ background: p.bg }}
                tabIndex={-1}
                aria-hidden="true"
              >
                <div className={`showcase__shots showcase__shots--${p.device}`}>
                  {p.shots.map((src) => <img key={src} src={src} alt="" decoding="async" />)}
                </div>
              </Link>

              <footer className="showcase__info">
                <img src={p.logo} alt="" className={`showcase__logo${p.logoFull ? ' showcase__logo--full' : ''}`} />
                <h3 className="showcase__title">
                  <Link to={`/projects/${p.slug}`}>{p.title}</Link>
                </h3>
                <span className="showcase__tag">{p.category}</span>
                <span className="showcase__year">
                  {p.year}
                  <ArrowIcon />
                </span>
              </footer>
            </article>
          ))}
        </div>

        <div className="showcase__nav">
          <span className="showcase__counter">
            {pad(active + 1)} / {pad(count)}
          </span>
          <div className="showcase__dots">
            {projects.map((p, i) => (
              <button
                key={p.slug}
                type="button"
                className={i === active ? 'is-active' : ''}
                aria-label={`View ${p.title}`}
                aria-current={i === active ? 'true' : undefined}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Titik snap (desktop, dibaca useSectionPager): tiap scroll berhenti tepat di satu proyek.
          Diletakkan setelah stage karena stickyTopOf membaca anak pertama. */}
      {projects.map((p, i) => (
        <span key={p.slug} data-snap className="showcase__snap" style={{ '--i': i }} aria-hidden="true" />
      ))}
    </div>
  )
}

export default ProjectShowcase
