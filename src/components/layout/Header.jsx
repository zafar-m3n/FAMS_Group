import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Icon } from '@iconify/react'
import { nav } from '@/data/company'
import { useQuote } from '@/context/QuoteContext'
import { useT } from '@/i18n'
import { LogoLockup } from '@/components/ui/Logo'
import LanguageSwitcher from '@/components/ui/LanguageSwitcher'

export default function Header() {
  const t = useT()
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

  const badge = count > 0 && (
    <span className="grid h-6 min-w-6 place-items-center rounded-[2px] bg-gold px-1.5 text-[0.8rem] text-ink tabular-nums">{count}</span>
  )

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur transition-shadow duration-300 ${
        scrolled || open ? 'shadow-[0_1px_0_rgba(3,27,66,0.12)]' : ''
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-[88rem] items-center justify-between gap-2 px-4 sm:gap-4 md:px-8">
        <Link to="/" aria-label={t('nav.homeAria')} className="shrink-0">
          <LogoLockup />
        </Link>

        <nav aria-label={t('nav.main')} className="hidden items-center gap-7 xl:flex">
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                `label relative py-1.5 !text-[1rem] whitespace-nowrap transition-colors ${
                  isActive ? 'text-navy after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[3px] after:bg-gold' : 'hover:text-navy'
                }`
              }
            >
              {t(`nav.${n.key}`)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-0.5 sm:gap-1.5 md:gap-3">
          <LanguageSwitcher />
          <Link
            to="/quote"
            className="label hidden items-center gap-2.5 rounded-[3px] bg-navy px-5 py-3 !text-[1rem] whitespace-nowrap text-white transition-colors hover:bg-deepnavy sm:inline-flex"
          >
            {t('nav.quote')}
            {badge}
          </Link>
          <Link
            to="/quote"
            aria-label={t('nav.quote')}
            className="relative grid h-10 w-10 place-items-center rounded-[3px] text-ink hover:bg-mist sm:hidden"
          >
            <Icon icon="ph:clipboard-text-bold" width="22" aria-hidden="true" />
            {count > 0 && (
              <span className="absolute -end-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[0.72rem] font-bold text-ink tabular-nums">
                {count}
              </span>
            )}
          </Link>
          <button
            type="button"
            className="label -me-1 flex h-10 items-center gap-2 rounded-[3px] px-2 !text-[1rem] hover:bg-mist xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="hidden sm:inline">{open ? t('nav.close') : t('nav.menu')}</span>
            <span className="sr-only sm:hidden">{open ? t('nav.close') : t('nav.menu')}</span>
            <Icon icon={open ? 'ph:x-bold' : 'ph:list-bold'} width="24" aria-hidden="true" />
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label={t('nav.main')}
          className="flex h-[calc(100dvh-4.5rem)] flex-col justify-between overflow-y-auto bg-ink px-5 pt-4 pb-8 text-white xl:hidden"
        >
          <ul>
            {[{ to: '/', key: 'home' }, ...nav, { to: '/terms', key: 'terms' }].map((n) => (
              <li key={n.to} className="border-b rule-light">
                <NavLink to={n.to} className="wide flex items-center justify-between py-4 text-[1.45rem] leading-tight font-extrabold">
                  {t(`nav.${n.key}`)}
                  <Icon icon="ph:arrow-right-bold" width="18" className="flip text-white/40" aria-hidden="true" />
                </NavLink>
              </li>
            ))}
          </ul>
          <Link
            to="/quote"
            className="label mt-8 flex items-center justify-center gap-3 rounded-[3px] bg-gold px-6 py-4 !text-[1.1rem] text-ink"
          >
            {t('nav.quote')}
            {count > 0 && <span className="tabular-nums">({count})</span>}
          </Link>
        </nav>
      )}
    </header>
  )
}
