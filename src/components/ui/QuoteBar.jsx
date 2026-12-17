import { Link } from 'react-router-dom'
import { Icon } from '@iconify/react'
import { useQuote } from '@/context/QuoteContext'
import { useT } from '@/i18n'

// Docked bar that appears once products are in the quote request.
export default function QuoteBar() {
  const t = useT()
  const { count } = useQuote()
  return (
    <div
      aria-live="polite"
      className={`fixed inset-x-0 bottom-0 z-40 bg-ink text-white shadow-[0_-10px_30px_-12px_rgba(3,27,66,0.5)] transition-transform duration-300 ease-[var(--ease-haul)] ${
        count ? 'translate-y-0' : 'pointer-events-none translate-y-full'
      }`}
    >
      <div className="mx-auto flex max-w-[88rem] items-center justify-between gap-4 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:px-8">
        <p className="label flex items-center gap-2.5 !text-[1rem]">
          <span className="inline-grid h-7 min-w-7 place-items-center rounded-[2px] bg-gold px-1.5 text-ink tabular-nums">{count}</span>
          {t(count === 1 ? 'quoteBar.one' : 'quoteBar.many', { count })}
        </p>
        <Link
          to="/quote"
          className="label inline-flex items-center gap-2 rounded-[3px] bg-white px-4 py-2.5 !text-[0.95rem] whitespace-nowrap text-ink hover:bg-goldlight"
        >
          {t('quoteBar.cta')}
          <Icon icon="ph:arrow-right-bold" width="15" className="flip" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}
