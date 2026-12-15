import { Link } from 'react-router-dom'
import { useQuote } from '@/context/QuoteContext'

// Floats at the foot of the screen while browsing, once something is chosen.
export default function EnquiryBar() {
  const { count } = useQuote()
  return (
    <div
      className={`fixed inset-x-0 bottom-5 z-40 flex justify-center px-5 transition-[opacity,transform] duration-700 ease-[var(--ease-tide)] ${
        count ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <div className="flex items-center gap-5 rounded-full border border-pearl/15 bg-deep/80 py-2 pr-2 pl-6 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl">
        <p aria-live="polite" className="text-[0.9rem]">
          <span className="tabular-nums">{count}</span> {count === 1 ? 'product' : 'products'} in your enquiry
        </p>
        <Link
          to="/quote"
          tabIndex={count ? 0 : -1}
          className="rounded-full bg-pearl px-5 py-2.5 text-[0.9rem] font-medium text-abyss transition-colors duration-500 hover:bg-lagoon"
        >
          Review and send
        </Link>
      </div>
    </div>
  )
}
