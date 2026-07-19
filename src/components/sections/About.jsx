import styles from './About.module.css'

export default function About() {
  return (
    <section id="about" className={styles.about}>
      {/* Visual Side */}
      <div className={styles.visual}>
        <div className={styles.mainBox}>
          <p className={styles.quote}>
            "Excellence is not a destination but a continuous journey of craftsmanship."
          </p>
        </div>
        <div className={styles.accentBox} />
      </div>

      {/* Text Side */}
      <div className={styles.text}>
        <span className="section-label">About Nexara</span>
        <h2 className="section-title">
          Where <em>Vision</em><br />Meets Execution
        </h2>
        <div className="divider" />
        <p>
          Founded on the principle that software should be as beautiful as it is functional,
          Nexara has been at the forefront of digital transformation for over a decade.
        </p>
        <p>
          We partner with ambitious organizations to architect solutions that don't just
          meet today's needs — they anticipate tomorrow's challenges.
        </p>
        <ul className={styles.list}>
          {[
            'ISO 27001 Certified Security Standards',
            'Agile-first development methodology',
            '24/7 dedicated support & monitoring',
            'Global delivery with local expertise',
          ].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
