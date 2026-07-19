import { createContext, useContext, useState } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [activeSection, setActiveSection] = useState('Home')
  const [cursorPos, setCursorPos]         = useState({ x: -100, y: -100 })
  const [cursorHovered, setCursorHovered] = useState(false)

  const scrollToSection = (name) => {
    setActiveSection(name)
    const el = document.getElementById(name.toLowerCase())
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <AppContext.Provider value={{
      activeSection, setActiveSection,
      cursorPos, setCursorPos,
      cursorHovered, setCursorHovered,
      scrollToSection,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
