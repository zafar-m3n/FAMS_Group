import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Icon } from '@iconify/react'
import gsap from 'gsap'
import { nav } from '@/data/company'
import { useQuote } from '@/context/QuoteContext'

// Clear over the hero; a glass bar once you scroll; slides away while you read
// downwards and returns the moment you scroll back up.
function useScrollState() {
  const [state, setState] = useState({ solid: false, hidden: false })
  useEffect(() => {
    let last = window.scrollY
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      const delta = y - last
      last = y
      setState((s) => {
        const solid = y > 40
        const hidden = y > 400 && (delta > 4 ? true : delta < -4 ? false : s.hidden)
        return s.solid === solid && s.hidden === hidden ? s : { solid, hidden }
      })
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return state
}

export default function Header() {
  const { solid, hidden } = useScrollState()
  const [open, setOpen] = useState(false)
  const { count } = useQuote()
  const { pathname } = useLocation()
  const menu = useRef(null)

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    if (!open || !menu.current) return
    const ctx = gsap.context(() => {
      gsap.from('[data-menu-item]', { yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.06 })
    }, menu)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      ctx.revert()
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-700 ease-[var(--ease-tide)] ${
        hidden && !open ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div
        className={`absolute inset-0 -z-10 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
          solid || open ? 'border-pearl/10 bg-abyss/55 backdrop-blur-xl' : 'border-transparent'
        }`}
      />
      <div className="mx-auto flex h-20 max-w-[90rem] items-center justify-between gap-6 px-5 md:px-10">
        <Link to="/" className="flex items-center gap-3.5" aria-label="FAMS GROUP home">
          <span className="grid h-10 w-8 place-items-center rounded-[4px] bg-white p-[3px]">
            <img src="/images/fams-logo.jpg" alt="" className="h-full w-full object-contain" />
          </span>
          <span className="leading-none">
            <span className="block font-display text-[1.35rem] tracking-[-0.01em]">FAMS Group</span>
            <span className="caption mt-1 block !text-[0.7rem]">Ocean Gateway, Maldives</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                `relative py-1 text-[0.9rem] transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-pearl after:transition-transform after:duration-500 after:ease-[var(--ease-tide)] ${
                  isActive ? 'text-pearl after:scale-x-100' : 'text-pearl/70 after:scale-x-0 hover:text-pearl hover:after:scale-x-100'
                }`
              }
            >
              {n.label}
            </NavLink>
          ))}
          <Link
            to="/quote"
            className="inline-flex items-center gap-2.5 rounded-full bg-pearl px-5 py-2.5 text-[0.9rem] font-medium text-abyss transition-colors duration-500 hover:bg-lagoon"
          >
            Request a quote
            {count > 0 && (
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-abyss px-1.5 text-[0.7rem] text-pearl tabular-nums">
                {count}
              </span>
            )}
          </Link>
        </nav>

        <button
          type="button"
          className="-mr-2 flex items-center gap-2 p-2 text-[0.9rem] lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span>{open ? 'Close' : 'Menu'}</span>
          <Icon icon={open ? 'ph:x-light' : 'ph:list-light'} width="24" aria-hidden="true" />
        </button>
      </div>

      {open && (
        <nav
          ref={menu}
          id="mobile-menu"
          aria-label="Main"
          className="flex h-[calc(100dvh-5rem)] flex-col justify-between bg-abyss/95 px-5 pt-8 pb-10 backdrop-blur-xl lg:hidden"
        >
          <ul>
            {[{ to: '/', label: 'Home' }, ...nav].map((n) => (
              <li key={n.to} className="overflow-hidden">
                <NavLink data-menu-item to={n.to} className="block py-1.5 font-display text-[2.9rem] leading-tight">
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link to="/quote" className="rounded-full bg-pearl px-6 py-4 text-center font-medium text-abyss">
            Request a quote{count > 0 && ` (${count})`}
          </Link>
        </nav>
      )}
    </header>
  )
}
