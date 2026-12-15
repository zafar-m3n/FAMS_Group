import { useEffect, useState } from 'react'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const blank = (s) => s.replace(/[^ ]/g, ' ')

// Split-flap lettering, like a port departures board. Whenever the text
// changes, the letters spin and settle from left to right.
export default function FlapText({ text, delay = 0, className = '', cell = 'bg-[#0f2a4d] text-flag' }) {
  const target = text.toUpperCase()
  const [shown, setShown] = useState(() => blank(target))

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(target)
      return
    }
    setShown(blank(target))
    let tick = 0
    let id
    const start = setTimeout(() => {
      id = setInterval(() => {
        tick++
        const settled = Math.floor(tick / 2)
        setShown(
          [...target]
            .map((c, i) => (c === ' ' || i < settled ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
            .join(''),
        )
        if (settled >= target.length) clearInterval(id)
      }, 40)
    }, delay)
    return () => {
      clearTimeout(start)
      clearInterval(id)
    }
  }, [target, delay])

  // Characters are grouped by word so a line only ever breaks between words.
  let i = 0
  const words = target.split(' ').map((w) => {
    const start = i
    i += w.length + 1
    return { start, length: w.length }
  })

  return (
    <span className={`inline-flex flex-wrap gap-x-[0.45em] gap-y-[3px] ${className}`}>
      <span className="sr-only">{text}</span>
      {words.map((w) => (
        <span key={w.start} aria-hidden="true" className="inline-flex gap-[2px] whitespace-nowrap">
          {[...shown.slice(w.start, w.start + w.length).padEnd(w.length)].map((c, j) => (
            <span
              key={j}
              className={`relative inline-grid h-[1.55em] w-[0.92em] place-items-center rounded-[2px] ${cell} after:absolute after:inset-x-0 after:top-1/2 after:h-px after:bg-black/45`}
            >
              {c}
            </span>
          ))}
        </span>
      ))}
    </span>
  )
}
