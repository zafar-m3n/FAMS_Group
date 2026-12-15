import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Icon } from '@iconify/react'
import PageHero from '@/components/ui/PageHero'
import Photo from '@/components/ui/Photo'
import AddToEnquiry from '@/components/ui/AddToEnquiry'
import EnquiryBar from '@/components/ui/EnquiryBar'
import { inputClass } from '@/components/ui/Form'
import { products, families, collections } from '@/data/catalogue'
import { images } from '@/data/images'

const PAGE = 40
const FILTERS = ['All', 'Maldivian grouper', 'Dried sea cucumber', ...families.map((f) => f.name)]

// "Dried Sea Cucumber — Curry Fish (L) / 大黄玉" -> { trade, size, chinese }
function parseCucumber(name) {
  const m = name.match(/—\s*(.+?)(?:\s*\((L|M|S)\))?\s*\/\s*(.+)$/)
  const sizes = { L: 'Large', M: 'Medium', S: 'Small' }
  return m ? { trade: m[1], size: m[2] ? sizes[m[2]] : 'Not specified', chinese: m[3] } : { trade: name, size: '', chinese: '' }
}

function ProductRow({ p }) {
  return (
    <li className="grid gap-x-8 gap-y-2 border-b rule py-5 md:grid-cols-12 md:items-center">
      <div className="md:col-span-4">
        <h3 className="!font-bold !tracking-normal text-[1.15rem] leading-snug" style={{ fontStretch: '110%' }}>
          {p.name}
        </h3>
        <p className="label mt-1 !text-[0.85rem] text-navy">{p.category}</p>
      </div>
      <p className="max-w-[60ch] text-[0.95rem] text-slate md:col-span-6">{p.description}</p>
      <div className="md:col-span-2 md:text-right">
        <AddToEnquiry id={p.id} name={p.name} />
      </div>
    </li>
  )
}

export default function Products() {
  const [params, setParams] = useSearchParams()
  const family = FILTERS.includes(params.get('family')) ? params.get('family') : 'All'
  const [query, setQuery] = useState(() => params.get('q') || '')
  const [limit, setLimit] = useState(PAGE)

  useEffect(() => setLimit(PAGE), [family, query])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter(
      (p) =>
        (family === 'All' || p.category === family) &&
        (!q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)),
    )
  }, [family, query])

  const setFamily = (f) => {
    const next = new URLSearchParams(params)
    if (f === 'All') next.delete('family')
    else next.set('family', f)
    setParams(next, { replace: true })
  }

  return (
    <>
      <PageHero title="The catalogue" kicker={`${products.length} products, sourced from any country`}>
        <p className="text-slate">
          From live Maldivian grouper to marine collagen. Add what you need to an enquiry and FAMS GROUP comes back with
          availability, origin options and a price.
        </p>
      </PageHero>

      <section id="catalogue" className="scroll-mt-[4.5rem] pb-24">
        <div className="sticky top-[4.5rem] z-30 border-b rule bg-harbour/95 backdrop-blur">
          <div className="mx-auto max-w-[88rem] px-5 pt-5 md:px-8">
            <label className="relative block">
              <span className="sr-only">Search products</span>
              <Icon
                icon="ph:magnifying-glass-bold"
                width="20"
                className="absolute top-1/2 left-4 -translate-y-1/2 text-slate"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name or species: yellowfin, Epinephelus, squid rings"
                className={inputClass('light', 'pl-12 text-[1.05rem]')}
              />
            </label>
            <div className="relative -mx-5 mt-3 overflow-x-auto px-5 md:mx-0 md:px-0" role="group" aria-label="Filter by family">
              <div className="flex gap-6 whitespace-nowrap">
                {FILTERS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFamily(f)}
                    aria-pressed={family === f}
                    className={`label relative py-3 !text-[0.98rem] transition-colors ${
                      family === f
                        ? 'text-navy after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-signal'
                        : 'text-slate hover:text-ink'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-[88rem] px-5 md:px-8">
          <p className="label muted mt-8 mb-2" aria-live="polite">
            {results.length === products.length
              ? `Showing all ${products.length} products`
              : `${results.length} ${results.length === 1 ? 'product' : 'products'} found`}
          </p>

          {results.length ? (
            <ul className="border-t-2 border-ink">
              {results.slice(0, limit).map((p) => (
                <ProductRow key={p.id} p={p} />
              ))}
            </ul>
          ) : (
            <div className="mt-10 max-w-[52ch] border-t-2 border-ink pt-8">
              <h3 className="text-[1.8rem]">Not in the catalogue?</h3>
              <p className="mt-4 text-slate">
                Nothing matches “{query}”. We source products outside this list too: describe what you need in a quote
                request and we will look for it.
              </p>
              <Link to="/quote" className="label mt-5 inline-flex items-center gap-2 !text-[1rem] text-navy">
                Request a custom product
                <Icon icon="ph:arrow-right-bold" width="16" aria-hidden="true" />
              </Link>
            </div>
          )}

          {limit < results.length && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setLimit((l) => l + PAGE * 2)}
                className="label rounded-[3px] border-2 border-ink px-6 py-3 !text-[1rem] hover:bg-ink hover:text-white"
              >
                Show more, {results.length - limit} remaining
              </button>
            </div>
          )}

          <p className="mt-12 max-w-[75ch] text-[0.9rem] text-slate">
            Listings are sourcing enquiries, not confirmed stock. Every product is subject to availability at origin,
            the trade laws of both countries, permits and mutually agreed terms.
          </p>
        </div>
      </section>

      <section id="grouper" className="scroll-mt-[4.5rem] bg-navy text-white">
        <div className="mx-auto grid max-w-[88rem] gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="label text-flag">Maldivian collection</p>
              <h2 className="mt-3 text-[clamp(2rem,3.6vw,3.2rem)]">Live grouper</h2>
              <p className="mt-5 max-w-[42ch] text-white/80">
                From Maldivian reefs. Species, sizes, seasonal supply, export eligibility and shipping terms are
                confirmed for each enquiry.
              </p>
              <div className="mt-8 aspect-[4/3] overflow-hidden rounded-[3px]">
                <Photo image={images.reefGrouper} tone="dark" />
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ul className="border-t-2 border-white">
              {collections.grouper.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-6 border-b rule-light py-4">
                  <div>
                    <p className="text-[1.1rem] font-bold">{p.name.replace('Maldivian ', '')}</p>
                    <p className="mt-0.5 text-[0.9rem] text-white/65 italic">{p.description}</p>
                  </div>
                  <AddToEnquiry id={p.id} name={p.name} compact tone="dark" />
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[0.9rem] text-white/60">
              Species names follow the company’s grouper report. Identification is confirmed before supply; market
              names vary by country.
            </p>
          </div>
        </div>
      </section>

      <section id="sea-cucumber" className="scroll-mt-[4.5rem]">
        <div className="mx-auto max-w-[88rem] px-5 py-20 md:px-8 md:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="label text-signal">Maldivian collection</p>
              <h2 className="mt-3 text-[clamp(2rem,3.6vw,3.2rem)]">Dried sea cucumber</h2>
              <p className="mt-2 text-[1.4rem] font-semibold text-navy" lang="zh-Hans">
                马尔代夫干海参
              </p>
              <p className="mt-6 max-w-[52ch] text-slate">
                Nine trade names in up to three sizes, packed in 500 g pouches, window boxes or glass jars. For
                wholesale, retail packs or destination-specific requirements, ask for a quotation.
              </p>
              <dl className="mt-8 grid max-w-xl grid-cols-[auto_1fr] border-t-2 border-ink text-[0.98rem]">
                {[
                  ['Origin', 'Republic of Maldives'],
                  ['Condition', 'Dried'],
                  ['Packaging', '500 g pouch, window boxes, jars'],
                  ['Size, grade, MOQ', 'On request'],
                  ['Price', 'On request'],
                ].map(([k, v]) => (
                  <div key={k} className="contents">
                    <dt className="label border-b rule py-3 pr-10 text-slate">{k}</dt>
                    <dd className="border-b rule py-3">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="aspect-[4/5] overflow-hidden rounded-[3px] lg:col-span-5">
              <Photo image={images.seaCucumber} sizes="(min-width: 1024px) 42vw, 100vw" />
            </div>
          </div>

          <div className="relative mt-16 overflow-x-auto">
            <table className="w-full min-w-[36rem] text-left">
              <caption className="sr-only">Sea cucumber trade names in English and Chinese, by size</caption>
              <thead>
                <tr className="label border-b-2 border-ink text-slate">
                  <th scope="col" className="py-3 pr-6 font-semibold">English name</th>
                  <th scope="col" className="py-3 pr-6 font-semibold">中文名</th>
                  <th scope="col" className="py-3 pr-6 font-semibold">Size</th>
                  <th scope="col" className="py-3 text-right font-semibold">
                    <span className="sr-only">Enquiry</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {collections.seaCucumber.map((p) => {
                  const c = parseCucumber(p.name)
                  return (
                    <tr key={p.id} className="border-b rule">
                      <td className="py-3.5 pr-6 text-[1.05rem] font-bold">{c.trade}</td>
                      <td className="py-3.5 pr-6 text-[1.05rem]" lang="zh-Hans">
                        {c.chinese}
                      </td>
                      <td className="py-3.5 pr-6 text-slate">{c.size}</td>
                      <td className="py-3.5 text-right">
                        <AddToEnquiry id={p.id} name={p.name} compact />
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-8 max-w-[80ch] text-[0.9rem] text-slate">
            “Elephant / 象牙” is a sea cucumber trade name, not ivory. These are supplier trade names, not scientific
            identifications; exact dimensions and pieces per kilogram are agreed per order. Lawful origin, stock and any
            permits (including CITES where required) are verified before a sale is agreed.
          </p>
        </div>
      </section>

      <EnquiryBar />
    </>
  )
}
