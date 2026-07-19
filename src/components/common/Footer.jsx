import { useApp } from '../../context/AppContext'
import { NAV_LINKS } from '../../constants/data'
import styles from './Footer.module.css'

export default function Footer() {
  const { scrollToSection, setCursorHovered } = useApp()

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.logo}>
          <span className={styles.logoDot} />
          Nexara
        </div>
        <ul className={styles.links}>
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                onClick={(e) => { e.preventDefault(); scrollToSection(link) }}
                onMouseEnter={() => setCursorHovered(true)}
                onMouseLeave={() => setCursorHovered(false)}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.bottom}>
        <p className={styles.copy}>© 2025 Nexara Technologies. All rights reserved.</p>
        <span className={styles.badge}>Crafted with Precision</span>
      </div>
    </footer>
  )
}
