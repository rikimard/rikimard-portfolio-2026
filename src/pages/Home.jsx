import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { profile, experiences, education, technicalSkills } from '../data/profile'
import ProjectShowcase from '../components/ProjectShowcase'
import useSectionPager from '../hooks/useSectionPager'
import './Home.css'

const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Recent Projects' },
  { id: 'skills', label: 'Skills' },
]
const SECTION_IDS = SECTIONS.map((s) => s.id)

// Menandai section yang sedang terbaca, untuk menyalakan item navigasi sidebar
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const line = window.innerHeight * 0.35
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      setActive(atBottom ? ids[ids.length - 1] : current)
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
  }, [ids])

  return active
}

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
)

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
)

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M7.5 10.5V17M7.5 7v.01M11.5 17v-6.5M11.5 13.5a2.75 2.75 0 0 1 5.5 0V17" />
  </svg>
)

function Sidebar({ active }) {
  return (
    <header className="sidebar">
      <div>
        <h1 className="sidebar__name">
          <Link to="/">{profile.name}</Link>
        </h1>
        <h2 className="sidebar__role">{profile.role}</h2>
        <p className="sidebar__tagline">
          A UI/UX designer who now also builds web interfaces with code.
        </p>

        <nav className="section-nav" aria-label="Section navigation">
          <ul>
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className={active === s.id ? 'is-active' : ''}>
                  <span className="section-nav__dot" />
                  <span className="section-nav__label">{s.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Ikon kontak: saat hover/fokus melebar jadi pil berisi email / nomor WhatsApp */}
      <ul className="socials" aria-label="Contact">
        <li>
          <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`}>
            <MailIcon />
            <span className="socials__label">{profile.email}</span>
          </a>
        </li>
        <li>
          <a
            href={`https://wa.me/${profile.phone.replace(/\D/g, '')}`}
            target="_blank"
            rel="noreferrer"
            aria-label={`WhatsApp ${profile.phoneDisplay}`}
          >
            <PhoneIcon />
            <span className="socials__label">{profile.phoneDisplay}</span>
          </a>
        </li>
        <li>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedInIcon />
            <span className="socials__label">LinkedIn</span>
          </a>
        </li>
      </ul>
    </header>
  )
}

// Inisial sebagai pengganti logo, mis. "Alterra Academy" → "AA".
// Bila kata pertama sudah akronim (mis. "UIN Raden Fatah"), pakai akronim itu: "UIN".
const initials = (name) => {
  const words = name.split(/\s+/).filter((w) => /^[A-Za-z]/.test(w))
  if (/^[A-Z]{2,4}$/.test(words[0])) return words[0]
  return words.slice(0, 2).map((w) => w[0]).join('').toUpperCase()
}

function ExpItem({ logo, logoFull, name, title, subtitle, period, summary }) {
  return (
    <div className="entry exp">
      <div className={`exp__logo${logoFull ? ' exp__logo--full' : ''}`} aria-hidden={!logo}>
        {logo ? <img src={logo} alt={`Logo ${name}`} loading="lazy" /> : initials(name)}
      </div>
      <div className="exp__body">
        <div className="exp__head">
          <h3 className="entry__title exp__title">{title}</h3>
          <p className="entry__period exp__period">{period}</p>
        </div>
        <p className="exp__company">{subtitle}</p>
        {summary && <p className="exp__summary" title={summary}>{summary}</p>}
      </div>
    </div>
  )
}

function Home() {
  const active = useActiveSection(SECTION_IDS)
  useSectionPager()
  const { hash } = useLocation()

  // Datang dari tautan seperti /#experience: scroll ke section-nya
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])

  return (
    <div className="layout snap-page">
      <Sidebar active={active} />

      <main className="content">
        <section id="about" data-snap className="section" aria-label="About me">
          <h2 className="section__heading">About</h2>
          <div className="about">
            <p>
              Hello! I'm Riki. My foundation is in UI/UX design—crafting user flows,
              wireframes, and prototypes for mobile apps and dashboards. Over the last two
              years, I crossed into front-end engineering with{' '}
              <span className="hl">HTML, CSS, JavaScript, and React</span>, turning static
              specs into working UI myself.
            </p>
            <p>
              At <span className="hl">PKIT</span>, where I work as a Product Designer, that
              hybrid workflow helps me drive 30+ projects from early wireframes to live
              implementation, accelerated by AI coding agents such as{' '}
              <span className="hl">Claude Code</span>.
            </p>
            <p>
              Before that, I worked on <span className="hl">Axiapp</span> in collaboration
              with XL Axiata during my time at Alterra Academy, and delivered web UI for
              global clients at Tokenmind. Background: B.Sc. in Information Systems.
            </p>
          </div>
        </section>

        <section id="experience" data-snap className="section" aria-label="Experience and education">
          <h2 className="section__heading">Experience</h2>
          <h3 className="exp-group__title exp-group__title--first">Experience</h3>
          <ol className="list exp-list">
            {experiences.filter((e) => !e.archiveOnly).map((e) => (
              <li key={e.company}>
                <ExpItem
                  logo={e.logo}
                  logoFull={e.logoFull}
                  name={e.company}
                  title={e.role}
                  subtitle={e.company}
                  period={e.period}
                  summary={e.summary}
                />
              </li>
            ))}
          </ol>
          <Link to="/archives" className="more-link more-link--exp">
            View full archive <span aria-hidden="true">→</span>
          </Link>

          <h3 className="exp-group__title">Education</h3>
          <ExpItem
            logo={education.logo}
            name={education.school}
            title={education.degree}
            subtitle={education.school}
            period={education.period}
          />
        </section>

        <section id="projects" className="section" aria-label="Recent projects">
          <h2 className="section__heading">Recent Projects</h2>
          <ProjectShowcase />
        </section>

        <section id="skills" data-snap className="section" aria-label="Skills">
          <h2 className="section__heading">Skills</h2>
          <h3 className="skills__title">Technical Skill</h3>
          <ul className="chips" aria-label="Technical skill">
            {technicalSkills.map((s) => <li key={s}>{s}</li>)}
          </ul>

          <footer className="footer-note">
            <h3 className="footer-note__title">Have a project in mind?</h3>
            <p>
              I can help take it from first wireframe to working interface. Email me at{' '}
              <a href={`mailto:${profile.email}`} className="hl">{profile.email}</a>.
            </p>
          </footer>
        </section>
      </main>
    </div>
  )
}

export default Home
