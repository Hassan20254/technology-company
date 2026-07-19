import { useApp } from '../../context/AppContext'
import { SERVICES } from '../../constants/data'
import styles from './Services.module.css'

export default function Services() {
  const { setCursorHovered } = useApp()

  return (
    <section id="services" className={styles.services}>
      <span className="section-label">What We Do</span>
      <h2 className="section-title">Our <em>Services</em></h2>
      <div className="divider" />

      <div className={styles.grid}>
        {SERVICES.map((s) => (
          <div
            key={s.title}
            className={styles.card}
            onMouseEnter={() => setCursorHovered(true)}
            onMouseLeave={() => setCursorHovered(false)}
          >
            <span className={styles.icon}>{s.icon}</span>
            <h3 className={styles.title}>{s.title}</h3>
            <p className={styles.desc}>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
