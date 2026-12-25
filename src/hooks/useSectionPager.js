import { useEffect } from 'react'

// Pager scroll untuk desktop: satu gesture (wheel / trackpad / keyboard) = pindah satu
// "titik" dengan animasi halus. Titik = semua elemen [data-snap] (section & tiap proyek).
// Menggantikan CSS scroll-snap yang terasa patah-patah di showcase sticky.

const DESKTOP = '(min-width: 1024px)'
const GESTURE_GAP_MS = 160 // jeda antar event wheel lebih dari ini = gesture baru
const MIN_DELTA = 6 // px; abaikan getaran kecil
// Gesture trackpad: delta naik (jari mendorong) lalu turun (inersia), dengan nilai yang
// tidak rata. Dorongan baru di tengah inersia dideteksi dari RATA-RATA, bukan satu event:
// setelah gesture melewati puncaknya, rata-rata WINDOW event terbaru harus ≥ BOOST ×
// rata-rata WINDOW event sebelumnya.
const PAST_PEAK = 0.7 // delta < 70% puncak = gesture sudah masuk fase inersia
const WINDOW = 6
const BOOST = 2
const BOOST_MIN = 25 // px; rata-rata terbaru harus cukup besar (dorongan jari nyata)
const avg = (arr) => arr.reduce((a, b) => a + b, 0) / arr.length

const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

const docTop = (el) => el.getBoundingClientRect().top + window.scrollY

// Firefox bisa melaporkan delta dalam baris / halaman, bukan piksel
const deltaPx = (e) =>
  e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1)

function getStops() {
  const max = document.documentElement.scrollHeight - window.innerHeight
  const stops = [...document.querySelectorAll('[data-snap]')]
    // Lewati elemen tanpa layout (display: none): posisinya tidak valid
    .filter((el) => el.getClientRects().length > 0)
    .map((el) => Math.round(Math.min(max, Math.max(0, docTop(el)))))
  stops.push(0, Math.round(max))
  return [...new Set(stops)].sort((a, b) => a - b)
}

export default function useSectionPager() {
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0
    let animating = false
    let target = null // tujuan animasi yang sedang berjalan
    let pending = 0 // arah gesture yang masuk saat animasi berjalan, dijalankan sesudahnya

    // Pelacak gesture wheel
    let lastTime = 0
    let lastDir = 0
    let consumed = false // gesture saat ini sudah memicu perpindahan
    let peak = 0 // delta terbesar gesture saat ini
    let history = [] // |delta| fase inersia gesture saat ini (maks 2 × WINDOW)

    const animateTo = (to) => {
      const start = window.scrollY
      const dist = to - start
      if (Math.abs(dist) < 1) return
      if (reduced.matches) {
        window.scrollTo({ top: to, behavior: 'instant' })
        return
      }
      const duration = Math.min(900, Math.max(550, Math.abs(dist) * 0.55))
      const t0 = performance.now()
      animating = true
      target = to
      const step = (now) => {
        const t = Math.min(1, (now - t0) / duration)
        window.scrollTo({ top: start + dist * easeInOutCubic(t), behavior: 'instant' })
        if (t < 1) {
          raf = requestAnimationFrame(step)
          return
        }
        animating = false
        target = null
        if (pending) {
          const dir = pending
          pending = 0
          go(dir)
        }
      }
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(step)
    }

    // Arah +1 / -1 dari posisi `from`. Section yang lebih tinggi dari layar digulir
    // per satu layar dulu supaya isinya tidak terlewat.
    const go = (dir, from = window.scrollY) => {
      const vh = window.innerHeight
      const stops = getStops()
      let to
      if (dir > 0) {
        const next = stops.find((s) => s > from + 2)
        if (next === undefined) return
        to = Math.min(next, from + vh)
      } else {
        const prev = [...stops].reverse().find((s) => s < from - 2)
        if (prev === undefined) return
        to = Math.max(prev, from - vh)
      }
      animateTo(to)
    }

    // Khusus keyboard: tombol yang ditekan saat animasi diantrikan (pasti disengaja)
    const request = (dir) => {
      if (animating) {
        // Gesture baru di tengah animasi: berbalik arah langsung, searah diantrikan
        if (dir !== Math.sign(target - window.scrollY)) go(dir)
        else pending = dir
      } else {
        go(dir)
      }
    }

    const onWheel = (e) => {
      if (!mq.matches || e.ctrlKey) return // ctrl + wheel = zoom
      e.preventDefault()

      const d = deltaPx(e)
      if (!d) return // event horizontal murni: abaikan, jangan ganggu riwayat
      const abs = Math.abs(d)
      const dir = Math.sign(d)
      const now = performance.now()

      // Gesture baru bila: ada jeda, arah berubah dengan dorongan nyata (bukan getaran
      // inersia), atau rata-rata delta melonjak (jari mendorong lagi saat inersia).
      // Fase naik di awal gesture tidak dicatat: riwayat baru diisi setelah melewati puncak.
      const gap = now - lastTime > GESTURE_GAP_MS
      const reversed = dir && dir !== lastDir && abs >= MIN_DELTA * 2
      if (abs > peak && !history.length) peak = abs
      else if (history.length || abs < peak * PAST_PEAK) history.push(abs)
      if (history.length > WINDOW * 2) history.shift()
      let boosted = false
      if (history.length === WINDOW * 2) {
        const older = avg(history.slice(0, WINDOW))
        const recent = avg(history.slice(WINDOW))
        boosted = recent >= BOOST_MIN && recent >= older * BOOST
      }
      const isNew = gap || reversed || boosted

      if (isNew) {
        consumed = false
        peak = abs
        history = []
      }

      lastTime = now
      if (dir && (reversed || isNew || !lastDir)) lastDir = dir

      // Selama animasi wheel tidak pernah diantrikan: sisa inersia yang lolos deteksi
      // akan membuat halaman lanjut sendiri ke section berikutnya. Gesture yang
      // dimulai setelah jeda tetap dihitung begitu animasi selesai.
      if (animating) {
        if (!gap) consumed = true
        return
      }

      if (consumed || abs < MIN_DELTA) return
      consumed = true
      go(dir)
    }

    const onKey = (e) => {
      if (!mq.matches || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return
      const tag = document.activeElement?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      const down = ['ArrowDown', 'PageDown'].includes(e.key) || (e.key === ' ' && !e.shiftKey)
      const up = ['ArrowUp', 'PageUp'].includes(e.key) || (e.key === ' ' && e.shiftKey)
      if (!down && !up) return
      e.preventDefault()
      if (!e.repeat) request(down ? 1 : -1)
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKey)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
    }
  }, [])
}
