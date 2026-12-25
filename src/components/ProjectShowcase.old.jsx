import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import './ProjectShowcase.old.css'

// Jarak scroll (dalam tinggi layar) untuk berpindah ke proyek berikutnya
const STEP_VH = 0.7

const ExternalIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42L17.59 5H14V3Z" />
    <path d="M5 5h6v2H5v12h12v-6h2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
  </svg>
)

const pad = (n) => String(n).padStart(2, '0')

// Lama tiap gambar tampil di slider (ms)
const SLIDE_MS = 3500

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Bingkai jendela browser untuk screenshot mentah (frame: 'browser')
function BrowserChrome({ address }) {
  return (
    <div className="showcase__chrome" aria-hidden="true">
      <span className="showcase__chrome-dots">
        <i /><i /><i />
      </span>
      <span className="showcase__chrome-bar">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M17 9V7a5 5 0 0 0-10 0v2H5v13h14V9h-2ZM9 7a3 3 0 0 1 6 0v2H9V7Z" />
        </svg>
        {address}
      </span>
    </div>
  )
}

// Slider gambar di dalam kartu: berjalan terus selama kartu aktif, berhenti saat di-hover
// frame 'image' = banner jadi, tampil apa adanya
// frame 'device' = gambar sudah berupa mockup perangkat (tampil utuh tanpa kotak)
// frame 'browser' = screenshot mentah, dibungkus bingkai jendela browser
// phone = screenshot versi mobile yang ditumpuk di depan jendela desktop (opsional)
function ShotSlider({ images, title, gradient, playing, frame = 'browser', address, phone }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  // Tiap gambar boleh string atau { src, address } (address per slide untuk address bar)
  const slides = images.map((img) => (typeof img === 'string' ? { src: img } : img))
  const total = slides.length

  useEffect(() => {
    if (!playing || paused || total < 2 || prefersReducedMotion()) return
    const id = setInterval(() => setIndex((i) => (i + 1) % total), SLIDE_MS)
    return () => clearInterval(id)
  }, [playing, paused, total])

  if (total === 0) {
    return (
      <div className="showcase__shot" style={{ background: gradient }}>
        <span>{title}</span>
      </div>
    )
  }

  const shot = (
    <div
      className={`showcase__shot showcase__shot--${frame}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {frame === 'browser' && (
        <BrowserChrome address={slides[index].address || address || title} />
      )}

      <div className="showcase__viewport">
        <div
          className="showcase__slides"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map(({ src }, i) => (
            <img
              key={src}
              src={src}
              alt={`${title} — image ${i + 1} of ${total}`}
              loading="lazy"
              decoding="async"
              aria-hidden={i !== index}
            />
          ))}
        </div>

        {total > 1 && (
          <div className="showcase__slide-dots">
            {slides.map(({ src }, i) => (
              <button
                key={src}
                type="button"
                className={i === index ? 'is-active' : ''}
                aria-label={`Image ${i + 1}`}
                aria-current={i === index ? 'true' : undefined}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )

  if (!phone) return shot

  // Komposisi desktop + mobile dalam satu slide
  return (
    <div className="showcase__duo">
      {shot}
      <div className="showcase__phone">
        <img src={phone} alt={`${title} — mobile version`} loading="lazy" />
      </div>
    </div>
  )
}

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
              style={{ background: p.bg }}
            >
              <header>
                <h3 className="showcase__title">
                  <Link to={`/projects/${p.slug}`}>{p.title}</Link>
                </h3>
              </header>

              <div className="showcase__mockup">
                <ShotSlider
                  images={p.images}
                  title={p.title}
                  gradient={p.gradient}
                  frame={p.frame}
                  address={p.address}
                  phone={p.phone}
                  playing={i === active}
                />
              </div>

              <footer className="showcase__foot">
                <div>
                  <Link
                    to={`/projects/${p.slug}`}
                    className="showcase__link"
                    aria-label={`Read the ${p.title} case study`}
                  >
                    <ExternalIcon />
                  </Link>
                  <ul className="showcase__cats">
                    <li>{p.category}</li>
                    <li>{p.client} – {p.year}</li>
                  </ul>
                </div>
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
