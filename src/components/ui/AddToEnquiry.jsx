import { Icon } from '@iconify/react'
import { useQuote } from '@/context/QuoteContext'

export default function AddToEnquiry({ id, name, compact = false, tone = 'light' }) {
  const { has, add, remove } = useQuote()
  const added = has(id)
  const idle =
    tone === 'dark' ? 'border-white/50 text-white hover:border-white hover:bg-white/10' : 'border-ink/70 text-ink hover:bg-ink hover:text-white'

  return (
    <button
      type="button"
      onClick={() => (added ? remove(id) : add(id))}
      aria-pressed={added}
      aria-label={`${added ? 'Remove' : 'Add'} ${name} ${added ? 'from' : 'to'} enquiry`}
      className={`label inline-flex shrink-0 items-center gap-2 rounded-[3px] border-2 px-3.5 py-2 !text-[0.9rem] whitespace-nowrap transition-colors duration-200 ${
        added ? 'border-kelp bg-kelp text-white hover:bg-[#066635]' : idle
      }`}
    >
      <Icon icon={added ? 'ph:check-bold' : 'ph:plus-bold'} width="15" aria-hidden="true" />
      {added ? (compact ? 'Added' : 'In your enquiry') : compact ? 'Enquire' : 'Add to enquiry'}
    </button>
  )
}
