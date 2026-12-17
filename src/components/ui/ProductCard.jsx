import { Link } from 'react-router-dom'
import Photo from '@/components/ui/Photo'
import AddToQuote from '@/components/ui/AddToQuote'
import { useT } from '@/i18n'

// Small tags for the forms a product comes in: live, frozen, dried...
export function FormTags({ forms, max = 3, className = '' }) {
  const t = useT()
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {forms.slice(0, max).map((f) => (
        <li key={f} className="label rounded-[2px] bg-mist px-2 py-0.5 !text-[0.8rem] text-navy">
          {t(`forms.${f}`)}
        </li>
      ))}
    </ul>
  )
}

// A catalogue entry. On phones it is a row with a square photo; from tablet
// up it becomes a card with the photo on top. The whole card opens the
// product page; the button adds it to the quote request.
export default function ProductCard({ p }) {
  const t = useT()
  return (
    <li className="group relative flex gap-4 rounded-[4px] bg-white p-3 shadow-[0_0_0_1px_rgba(3,27,66,0.08)] transition-shadow hover:shadow-[0_0_0_1px_rgba(3,27,66,0.16),0_14px_30px_-18px_rgba(3,27,66,0.45)] md:flex-col md:gap-0 md:p-0">
      <div className="aspect-square w-24 shrink-0 overflow-hidden rounded-[3px] md:aspect-[4/3] md:w-full md:rounded-b-none">
        <Photo image={p.image} sizes="(min-width: 1280px) 22vw, (min-width: 768px) 33vw, 96px" className="transition-transform duration-500 group-hover:scale-[1.03]" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col md:p-4">
        <p className="label !text-[0.82rem] text-bronze">{t(`categories.${p.slug}.name`)}</p>
        <h3 className="mt-1 !text-[1.08rem] !leading-snug !font-bold !tracking-normal" style={{ fontStretch: '105%' }}>
          <Link to={`/products/${p.id}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            <span dir="auto">{p.name}</span>
          </Link>
        </h3>
        {p.species && <p className="mt-0.5 truncate text-[0.88rem] text-slate italic" dir="ltr">{p.species}</p>}
        <FormTags forms={p.forms} className="mt-2.5" />
        <div className="relative z-10 mt-3 md:mt-auto md:pt-4">
          <AddToQuote id={p.id} name={p.name} compact className="md:w-full" />
        </div>
      </div>
    </li>
  )
}
