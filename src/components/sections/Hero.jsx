import { useApp } from '../../context/AppContext'
import { STATS } from '../../constants/data'
import styles from './Hero.module.css'

export default function Hero() {
  const { scrollToSection, setCursorHovered } = useApp()

  const hover   = () => setCursorHovered(true)
  const unhover = () => setCursorHovered(false)

  return (
    <>
      <section id="home" className={styles.hero}>
        <div className={styles.bg} />
        <div className={styles.grid} />

        <div className={styles.content}>
          <div className={`${styles.tag} fade-in`}>Technology Redefined</div>

          <h1 className={`${styles.title} fade-in`}>
            We Build<br />
            <em>Digital</em><br />
            Empires
          </h1>

          <p className={`${styles.sub} fade-in`}>
            Crafting transformative software solutions with obsessive attention
            to quality, performance, and the elegance your vision deserves.
          </p>

          <div className={`${styles.actions} fade-in`}>
            <button
              className="btn-primary"
              onClick={() => scrollToSection('Portfolio')}
              onMouseEnter={hover}
              onMouseLeave={unhover}
            >
              View Our Work
            </button>
            <button
              className="btn-ghost"
              onClick={() => scrollToSection('Contact')}
              onMouseEnter={hover}
              onMouseLeave={unhover}
            >
              Start a Project
            </button>
          </div>
        </div>

        {/* Decorative circles */}
        <div className={styles.decor}>
          <span className={styles.decorText}>Est. 2012</span>
        </div>

        {/* Scroll indicator */}
        <div className={styles.scrollIndicator}>
          <div className={styles.scrollLine} />
          Scroll to Explore
        </div>
      </section>

      {/* Stats Bar */}
      <div className={styles.statsBar}>
        {STATS.map((s) => (
          <div key={s.label} className={styles.statItem}>
            <span className={styles.statValue}>{s.value}</span>
            <span className={styles.statLabel}>{s.label}</span>
          </div>
        ))}
      </div>
    </>
  )
}
