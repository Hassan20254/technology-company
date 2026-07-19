import { useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { NAV_LINKS } from '../constants/data'

export function useScrollSpy() {
  const { setActiveSection } = useApp()

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id
            const match = NAV_LINKS.find((l) => l.toLowerCase() === id)
            if (match) setActiveSection(match)
          }
        })
      },
      { threshold: 0.4 }
    )

    NAV_LINKS.forEach((link) => {
      const el = document.getElementById(link.toLowerCase())
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [setActiveSection])
}
