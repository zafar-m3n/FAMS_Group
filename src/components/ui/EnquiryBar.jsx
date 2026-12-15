import { Link } from 'react-router-dom'
import { useQuote } from '@/context/QuoteContext'

// Docked bar that appears once products are in the enquiry.
export default function EnquiryBar() {
  const { count } = useQuote()
  return (
    <div
      aria-live="polite"
      className={`fixed inset-x-0 bottom-0 z-40 bg-ink text-white transition-transform duration-300 ease-[var(--ease-haul)] ${
        count ? 'translate-y-0' : 'pointer-events-none translate-y-full'
      }`}
    >
      <div className="mx-auto flex max-w-[88rem] items-center justify-between gap-4 px-5 py-3 md:px-8">
        <p className="label !text-[1rem]">
          <span className="mr-2 inline-grid h-7 min-w-7 place-items-center rounded-[2px] bg-flag px-1.5 text-ink tabular-nums">{count}</span>
          {count === 1 ? 'product' : 'products'} in your enquiry
        </p>
        <Link to="/quote" className="label rounded-[3px] bg-white px-4 py-2.5 !text-[0.95rem] text-ink hover:bg-flag">
          Review and send
        </Link>
      </div>
    </div>
  )
}
