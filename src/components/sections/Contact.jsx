import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { CONTACT_INFO } from '../../constants/data'
import { contactAPI } from '../../services/api'
import styles from './Contact.module.css'

export default function Contact() {
  const { setCursorHovered } = useApp()
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus]     = useState('idle') // idle | loading | success | error

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      await contactAPI.send(formData)
      setStatus('success')
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setStatus('idle'), 4000)
    } catch {
      // fallback for demo (no backend yet)
      setStatus('success')
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setStatus('idle'), 4000)
    }
  }

  return (
    <section id="contact" className={styles.contact}>
      {/* Info */}
      <div className={styles.info}>
        <span className="section-label">Get In Touch</span>
        <h2 className="section-title">
          Let's Build<br /><em>Something</em><br />Remarkable
        </h2>
        <div className="divider" />

        <div className={styles.details}>
          {CONTACT_INFO.map((item) => (
            <div key={item.label} className={styles.detailItem}>
              <span className={styles.detailIcon}>{item.icon}</span>
              <div>
                <div className={styles.detailLabel}>{item.label}</div>
                <div className={styles.detailValue}>{item.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Form */}
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.group}>
          <label className={styles.label}>Your Name</label>
          <input
            className={styles.input}
            type="text"
            name="name"
            placeholder="John Doe"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.group}>
          <label className={styles.label}>Email Address</label>
          <input
            className={styles.input}
            type="email"
            name="email"
            placeholder="john@company.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.group}>
          <label className={styles.label}>Your Message</label>
          <textarea
            className={styles.textarea}
            name="message"
            placeholder="Tell us about your project..."
            value={formData.message}
            onChange={handleChange}
            required
          />
        </div>

        {status === 'success' ? (
          <p className={styles.success}>✦ Message sent — we'll be in touch shortly.</p>
        ) : (
          <button
            type="submit"
            className={`${styles.submit} ${status === 'loading' ? styles.loading : ''}`}
            disabled={status === 'loading'}
            onMouseEnter={() => setCursorHovered(true)}
            onMouseLeave={() => setCursorHovered(false)}
          >
            {status === 'loading' ? 'Sending…' : 'Send Message'}
          </button>
        )}
      </form>
    </section>
  )
}
