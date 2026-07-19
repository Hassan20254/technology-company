import { useEffect } from 'react'
import { AppProvider } from './context/AppContext'
import { useCursor }    from './hooks/useCursor'
import { useScrollSpy } from './hooks/useScrollSpy'

import Cursor    from './components/common/Cursor'
import Navbar    from './components/common/Navbar'
import Footer    from './components/common/Footer'
import Hero      from './components/sections/Hero'
import About     from './components/sections/About'
import Services  from './components/sections/Services'
import Portfolio from './components/sections/Portfolio'
import Team      from './components/sections/Team'
import Contact   from './components/sections/Contact'

function AppContent() {
  useCursor()
  useScrollSpy()

  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}
