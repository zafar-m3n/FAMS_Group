import { Icon } from '@iconify/react'
import { useQuote } from '@/context/QuoteContext'

// Toggles a product in the enquiry list, and says which state it is in.
export default function AddToEnquiry({ id, name, compact = false }) {
  const { has, add, remove } = useQuote()
  const added = has(id)

  return (
    <button
      type="button"
      onClick={() => (added ? remove(id) : add(id))}
      aria-pressed={added}
      aria-label={added ? `Remove ${name} from enquiry` : `Add ${name} to enquiry`}
      className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-[0.85rem] whitespace-nowrap transition-[color,background-color,border-color] duration-500 ease-[var(--ease-tide)] ${
        added ? 'border-kelp bg-kelp/15 text-[#7fe0b0] hover:bg-kelp/25' : 'border-pearl/25 text-pearl/85 hover:border-pearl/70 hover:text-pearl'
      }`}
    >
      <Icon icon={added ? 'ph:check-light' : 'ph:plus-light'} width="15" aria-hidden="true" />
      {compact ? (added ? 'Added' : 'Enquire') : added ? 'In your enquiry' : 'Add to enquiry'}
    </button>
  )
}
