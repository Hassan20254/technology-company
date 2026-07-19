import { useEffect } from 'react'
import { useApp } from '../context/AppContext'

export function useCursor() {
  const { setCursorPos } = useApp()

  useEffect(() => {
    const move = (e) => setCursorPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [setCursorPos])
}
