import { Link } from 'react-router-dom'
import { profile, experiences } from '../data/profile'
import './Archives.css'

function Archives() {
  return (
    <div className="archives">
      <Link to="/" className="archives__back">
        <span aria-hidden="true">←</span> {profile.name}
      </Link>
      <h1 className="archives__title">Archives</h1>
      <p className="archives__lede">A record of my work over the years.</p>

      <div className="archives__table-wrap">
        <table className="archives__table">
          <thead>
            <tr>
              <th>Year</th>
              <th>Role</th>
              <th>Company</th>
              <th>Summary</th>
            </tr>
          </thead>
          <tbody>
            {experiences.map((e) => (
              <tr key={e.company}>
                <td className="archives__year">{e.year}</td>
                <td className="archives__role">{e.role}</td>
                <td>
                  <span className="archives__company">
                    <img
                      src={e.logo}
                      alt=""
                      className={`archives__logo${e.logoFull ? ' archives__logo--full' : ''}`}
                    />
                    {e.company}
                  </span>
                </td>
                <td>{e.summary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Archives
