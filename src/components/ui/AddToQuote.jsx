import { Icon } from '@iconify/react'
import { useQuote } from '@/context/QuoteContext'
import { useT } from '@/i18n'

// Toggle a product in and out of the quote request.
export default function AddToQuote({ id, name, compact = false, tone = 'light', className = '' }) {
  const t = useT()
  const { has, add, remove } = useQuote()
  const added = has(id)
  const idle =
    tone === 'dark' ? 'border-white/50 text-white hover:border-white hover:bg-white/10' : 'border-ink/70 text-ink hover:bg-ink hover:text-white'

  return (
    <button
      type="button"
      onClick={() => (added ? remove(id) : add(id))}
      aria-pressed={added}
      aria-label={t(added ? 'quoteButton.removeAria' : 'quoteButton.addAria', { name })}
      className={`label inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-[3px] border-2 px-3.5 py-2 !text-[0.92rem] whitespace-nowrap transition-colors duration-200 ${
        added ? 'border-kelp bg-kelp text-white hover:bg-[#066635]' : idle
      } ${className}`}
    >
      <Icon icon={added ? 'ph:check-bold' : 'ph:plus-bold'} width="15" aria-hidden="true" />
      {added ? t(compact ? 'quoteButton.addedShort' : 'quoteButton.added') : t(compact ? 'quoteButton.addShort' : 'quoteButton.add')}
    </button>
  )
}
