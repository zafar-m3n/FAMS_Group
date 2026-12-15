import { useEffect, useRef, useState } from 'react'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

// One line of split-flap characters. Letters spin, then settle left to right.
function FlapText({ text, run, delay = 0, className = '' }) {
  const target = text.toUpperCase()
  const [shown, setShown] = useState(() => target.replace(/[^ ]/g, ' '))

  useEffect(() => {
    if (!run) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(target)
      return
    }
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
      }, 45)
    }, delay)
    return () => {
      clearTimeout(start)
      clearInterval(id)
    }
  }, [run, target, delay])

  // Characters are grouped by word so a line only ever breaks between words.
  let i = 0
  const words = target.split(' ').map((w) => {
    const start = i
    i += w.length + 1
    return { start, length: w.length }
  })
  return (
    <span className={`inline-flex flex-wrap gap-x-[0.5em] gap-y-[2px] ${className}`} aria-hidden="true">
      {words.map((w) => (
        <span key={w.start} className="inline-flex gap-[2px] whitespace-nowrap">
          {[...shown.slice(w.start, w.start + w.length)].map((c, j) => (
            <span
              key={j}
              className="relative inline-grid h-[1.6em] w-[0.95em] place-items-center rounded-[2px] bg-[#0f2a4d] after:absolute after:inset-x-0 after:top-1/2 after:h-px after:bg-black/50"
            >
              {c}
            </span>
          ))}
        </span>
      ))}
    </span>
  )
}

// Departures board of example routes, run once when it comes into view.
export default function FlapBoard({ rows }) {
  const ref = useRef(null)
  const [run, setRun] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setRun(true)
          io.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className="rounded-[4px] bg-[#071a33] p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)] md:p-8">
      <table className="w-full text-left">
        <caption className="sr-only">Example sourcing routes</caption>
        <thead>
          <tr className="label text-white/55">
            <th scope="col" className="pb-4 font-semibold">From</th>
            <th scope="col" className="pb-4 font-semibold">To</th>
            <th scope="col" className="hidden pb-4 font-semibold md:table-cell">Status</th>
          </tr>
        </thead>
        <tbody className="narrow text-[0.8rem] font-bold text-flag sm:text-[0.95rem] lg:text-[1.05rem]">
          {rows.map(([from, to], i) => (
            <tr key={from + to} className="border-t border-white/10">
              <td className="py-2.5 pr-4 align-top">
                <span className="sr-only">{from}</span>
                <FlapText text={from} run={run} delay={i * 120} />
              </td>
              <td className="py-2.5 pr-4 align-top">
                <span className="sr-only">{to}</span>
                <FlapText text={to} run={run} delay={i * 120 + 60} />
              </td>
              <td className="hidden py-2.5 align-top text-white md:table-cell">
                <span className="sr-only">On request</span>
                <FlapText text="On request" run={run} delay={i * 120 + 120} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
