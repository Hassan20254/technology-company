import { useApp } from '../../context/AppContext'
import styles from './Cursor.module.css'

export default function Cursor() {
  const { cursorPos, cursorHovered } = useApp()

  return (
    <>
      <div
        className={styles.dot}
        style={{ left: cursorPos.x, top: cursorPos.y }}
      />
      <div
        className={`${styles.ring} ${cursorHovered ? styles.hovered : ''}`}
        style={{ left: cursorPos.x, top: cursorPos.y }}
      />
    </>
  )
}
