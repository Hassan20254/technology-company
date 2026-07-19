import { useApp } from '../../context/AppContext'
import { PORTFOLIO } from '../../constants/data'
import styles from './Portfolio.module.css'

export default function Portfolio() {
  const { setCursorHovered } = useApp()

  return (
    <section id="portfolio" className={styles.portfolio}>
      <div className={styles.header}>
        <div>
          <span className="section-label">Our Work</span>
          <h2 className="section-title">Selected <em>Projects</em></h2>
          <div className="divider" />
        </div>
        <button
          className="btn-ghost"
          onMouseEnter={() => setCursorHovered(true)}
          onMouseLeave={() => setCursorHovered(false)}
        >
          All Projects
        </button>
      </div>

      <div className={styles.grid}>
        {PORTFOLIO.map((p) => (
          <div
            key={p.title}
            className={styles.card}
            onMouseEnter={() => setCursorHovered(true)}
            onMouseLeave={() => setCursorHovered(false)}
          >
            <span className={styles.tag}>{p.tag}</span>
            <h3 className={styles.title}>{p.title}</h3>
            <p className={styles.desc}>{p.desc}</p>
            <span className={styles.year}>{p.year}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
