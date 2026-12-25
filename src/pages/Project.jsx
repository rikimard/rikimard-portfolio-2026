import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { marked } from 'marked'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import './Project.css'

const files = import.meta.glob('../content/projects/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

// Tabel dibungkus agar bisa digeser di mobile; gambar bisa diklik untuk ukuran penuh.
// Aman dipakai sebagai HTML: sumbernya hanya file .md milik project ini.
const toHtml = (md) =>
  marked
    .parse(md)
    .replaceAll('<table>', '<div class="case__table"><table>')
    .replaceAll('</table>', '</table></div>')
    .replace(/<img src="([^"]+)"/g, '<a href="$1" target="_blank" rel="noreferrer"><img loading="lazy" src="$1"')
    .replace(/(<img [^>]*>)/g, '$1</a>')

function Project() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  useEffect(() => {
    if (!project) return
    const previous = document.title
    document.title = `${project.title} | Case Study`
    return () => { document.title = previous }
  }, [project])

  if (!project) return <Navigate to="/#projects" replace />

  const meta = [
    ['Client', project.client],
    ['Year', project.year],
    ['Role', project.role],
    ['Services', project.services],
  ]

  return (
    <article className="case">
      <Link to="/#projects" className="case__back">
        <span aria-hidden="true">←</span> {profile.name}
      </Link>

      <header>
        <p className="case__kicker">
          <img src={project.logo} alt="" className={project.logoFull ? 'is-full' : undefined} />
          {project.title}
        </p>
        <h1 className="case__title">{project.caseStudyTitle || project.title}</h1>
        {project.subtitle && <p className="case__lede">{project.subtitle}</p>}
        <dl className="case__meta">
          {meta.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <figure className="case__hero">
        <img src={project.banner} alt={`${project.title} interface mockup`} />
        <figcaption>
          {project.bannerCaption ||
            'Figure 1: High-fidelity visual mockup showcasing the designed interface.'}
        </figcaption>
      </figure>

      <div
        className="case__body"
        dangerouslySetInnerHTML={{ __html: toHtml(files[`../content/projects/${slug}.md`]) }}
      />

      {project.metrics && (
        <section className="case__body">
          <h2>Key Outcomes &amp; Impact</h2>
          <ul>
            {project.metrics.map((m) => (
              <li key={m.label}><strong>{m.value}</strong> — {m.label}</li>
            ))}
          </ul>
        </section>
      )}

      <footer className="case__cta">
        <p>Interested in collaborating or discussing this project?</p>
        <a href={`mailto:${profile.email}`}>Get in touch with Riki</a>
      </footer>
    </article>
  )
}

export default Project
