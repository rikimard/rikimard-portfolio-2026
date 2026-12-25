import { NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <header className="site-header">
      <nav className="pill-nav">
        <NavLink to="/" className="pill-nav__logo" aria-label="Home">
          R
        </NavLink>

        <ul className="pill-nav__links">
          <li><NavLink to="/" end>Work</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/experience">Experience</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>
          <li><NavLink to="/blog">Blog</NavLink></li>
        </ul>

        <a href="mailto:rikimardiyanto@outlook.com" className="pill-nav__cta">
          rikimardiyanto@outlook.com
        </a>
      </nav>
    </header>
  )
}

export default Navbar
