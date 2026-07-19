import { useApp } from '../../context/AppContext'
import { TEAM } from '../../constants/data'
import styles from './Team.module.css'

export default function Team() {
  const { setCursorHovered } = useApp()

  return (
    <section id="team" className={styles.team}>
      <span className="section-label">The Minds Behind</span>
      <h2 className="section-title">Meet Our <em>Team</em></h2>
      <div className="divider" />

      <div className={styles.grid}>
        {TEAM.map((m) => (
          <div
            key={m.name}
            className={styles.card}
            onMouseEnter={() => setCursorHovered(true)}
            onMouseLeave={() => setCursorHovered(false)}
          >
            <div className={styles.avatar}>{m.initials}</div>
            <h3 className={styles.name}>{m.name}</h3>
            <span className={styles.role}>{m.role}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
