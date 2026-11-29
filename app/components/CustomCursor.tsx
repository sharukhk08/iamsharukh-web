'use client'
import { useEffect, useRef } from 'react'

// Cursor: a small orange dot that follows the pointer exactly, and a ring that trails it.
// The ring grows over links and buttons, and over project cards it becomes an orange "View" bubble.
// Hidden on touch screens and when the user prefers reduced motion.
export default function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const d = dot.current!
    const r = ring.current!
    const l = label.current!
    document.documentElement.classList.add('has-cursor')
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0
    const move = (e: MouseEvent) => {
      x = e.clientX
      y = e.clientY
      d.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`
      d.style.opacity = r.style.opacity = '1'
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>('a, button, [role=button], input, textarea, select, [data-cursor]')
      const card = t?.closest<HTMLElement>('[data-cursor]') ?? (t?.classList.contains('card-lift') ? t : null)
      const text = card?.dataset.cursor || (card ? 'View' : '')
      r.dataset.state = text ? 'view' : t ? 'link' : 'idle'
      l.textContent = text
    }
    const tick = () => {
      rx += (x - rx) * 0.18
      ry += (y - ry) * 0.18
      r.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`
      raf = requestAnimationFrame(tick)
    }
    const leave = () => { d.style.opacity = r.style.opacity = '0' }
    window.addEventListener('mousemove', move)
    document.documentElement.addEventListener('mouseleave', leave)
    raf = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('mousemove', move)
      document.documentElement.removeEventListener('mouseleave', leave)
      cancelAnimationFrame(raf)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [])

  return (
    <>
      <div ref={dot} aria-hidden="true" className="cursor-dot" style={{ opacity: 0 }} />
      <div ref={ring} aria-hidden="true" className="cursor-ring" data-state="idle" style={{ opacity: 0 }}>
        <span ref={label} />
      </div>
    </>
  )
}
