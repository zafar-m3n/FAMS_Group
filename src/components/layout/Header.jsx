import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Icon } from '@iconify/react'
import { nav } from '@/data/company'
import { useQuote } from '@/context/QuoteContext'
import { FlagRow } from '@/components/ui/SignalFlag'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { count } = useQuote()
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-harbour/95 backdrop-blur transition-shadow duration-300 ${
        scrolled || open ? 'shadow-[0_1px_0_rgba(11,31,58,0.12)]' : ''
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-[88rem] items-center justify-between gap-6 px-5 md:px-8">
        <Link to="/" className="flex items-center gap-3" aria-label="FAMS GROUP home">
          <img src="/images/fams-logo.jpg" alt="" className="h-11 w-auto" />
          <span className="leading-none">
            <span className="wide block text-[1.15rem] font-extrabold tracking-[-0.01em]">FAMS Group</span>
            <span className="label muted mt-1 block !text-[0.8rem]">Ocean Gateway, Maldives</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                `label relative py-1.5 !text-[1rem] transition-colors ${
                  isActive ? 'text-navy after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[3px] after:bg-signal' : 'hover:text-navy'
                }`
              }
            >
              {n.label}
            </NavLink>
          ))}
          <Link
            to="/quote"
            className="label inline-flex items-center gap-2.5 rounded-[3px] bg-navy px-5 py-3 !text-[1rem] text-white transition-colors hover:bg-deepnavy"
          >
            Request a quote
            {count > 0 && (
              <span className="grid h-6 min-w-6 place-items-center rounded-[2px] bg-flag px-1.5 text-[0.8rem] text-ink tabular-nums">
                {count}
              </span>
            )}
          </Link>
        </nav>

        <button
          type="button"
          className="label -mr-2 flex items-center gap-2 p-2 !text-[1rem] lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
          <Icon icon={open ? 'ph:x-bold' : 'ph:list-bold'} width="22" aria-hidden="true" />
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="flex h-[calc(100dvh-4.5rem)] flex-col justify-between bg-navy px-5 pt-6 pb-8 text-white lg:hidden"
        >
          <ul>
            {[{ to: '/', label: 'Home' }, ...nav, { to: '/quote', label: 'Request a quote' }].map((n) => (
              <li key={n.to} className="border-b rule-light">
                <NavLink to={n.to} className="wide block py-4 text-[1.6rem] leading-tight font-extrabold">
                  {n.label}
                  {n.to === '/quote' && count > 0 && <span className="ml-2 text-flag">({count})</span>}
                </NavLink>
              </li>
            ))}
          </ul>
          <FlagRow flagClass="h-8 w-auto" />
        </nav>
      )}
    </header>
  )
}
