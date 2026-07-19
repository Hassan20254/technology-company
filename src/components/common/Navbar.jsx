import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { useScrolled } from '../../hooks/useScrolled'
import { NAV_LINKS } from '../../constants/data'
import styles from './Navbar.module.css'

export default function Navbar() {
  const { activeSection, scrollToSection, setCursorHovered } = useApp()
  const scrolled  = useScrolled()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleNav = (link) => {
    scrollToSection(link)
    setMenuOpen(false)
  }

  const hover  = () => setCursorHovered(true)
  const unhover = () => setCursorHovered(false)

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        {/* Logo */}
        <div className={styles.logo}>
          <span className={styles.logoDot} />
          Nexara
        </div>

        {/* Desktop Links */}
        <ul className={styles.links}>
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className={activeSection === link ? styles.active : ''}
                onClick={(e) => { e.preventDefault(); handleNav(link) }}
                onMouseEnter={hover}
                onMouseLeave={unhover}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          className={styles.cta}
          onClick={() => handleNav('Contact')}
          onMouseEnter={hover}
          onMouseLeave={unhover}
        >
          Get In Touch
        </button>

        {/* Hamburger */}
        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span style={{ transform: menuOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none' }} />
          <span style={{ opacity: menuOpen ? 0 : 1 }} />
          <span style={{ transform: menuOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none' }} />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.open : ''}`}>
        {NAV_LINKS.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            onClick={(e) => { e.preventDefault(); handleNav(link) }}
          >
            {link}
          </a>
        ))}
      </div>
    </>
  )
}
