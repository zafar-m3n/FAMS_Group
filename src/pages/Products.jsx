import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Icon } from '@iconify/react'
import PageHero from '@/components/ui/PageHero'
import RevealHeading from '@/components/ui/RevealHeading'
import Photo from '@/components/ui/Photo'
import AddToEnquiry from '@/components/ui/AddToEnquiry'
import EnquiryBar from '@/components/ui/EnquiryBar'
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
    <li className="grid gap-x-10 gap-y-3 border-b hairline py-7 md:grid-cols-12 md:items-baseline">
      <div className="md:col-span-5">
        <h3 className="font-display text-[1.7rem] leading-tight">{p.name}</h3>
        <p className="caption mt-1.5">{p.category}</p>
      </div>
      <p className="max-w-[56ch] text-[0.95rem] text-pearl/65 md:col-span-5">{p.description}</p>
      <div className="md:col-span-2 md:text-right">
        <AddToEnquiry id={p.id} name={p.name} />
      </div>
    </li>
  )
}

export default function Products() {
  const [params, setParams] = useSearchParams()
  const family = FILTERS.includes(params.get('family')) ? params.get('family') : 'All'
  const [query, setQuery] = useState('')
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
        <p>
          From live Maldivian grouper to marine collagen. Add what you need to an enquiry and FAMS GROUP comes back
          with availability, origin options and a price.
        </p>
      </PageHero>

      <section id="catalogue" className="relative pb-32">
        <div className="sticky top-0 z-30 border-y hairline bg-abyss/70 backdrop-blur-xl">
          <div className="mx-auto max-w-[90rem] px-5 pt-5 pb-3 md:px-10">
            <label className="relative block">
              <span className="sr-only">Search products</span>
              <Icon
                icon="ph:magnifying-glass-light"
                width="22"
                className="absolute top-1/2 left-0 -translate-y-1/2 text-pearl/50"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name or species: yellowfin, Epinephelus, squid rings"
                className="w-full bg-transparent py-2 pl-9 font-display text-2xl outline-none placeholder:text-pearl/30 md:text-3xl"
              />
            </label>
            <div className="relative -mx-5 mt-3 overflow-x-auto px-5 md:mx-0 md:px-0" role="group" aria-label="Filter by family">
              <div className="flex gap-7 whitespace-nowrap">
                {FILTERS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFamily(f)}
                    aria-pressed={family === f}
                    className={`relative py-2 text-[0.9rem] transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-lagoon after:transition-transform after:duration-500 after:ease-[var(--ease-tide)] ${
                      family === f ? 'text-pearl after:scale-x-100' : 'text-pearl/50 after:scale-x-0 hover:text-pearl/85'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-[90rem] px-5 md:px-10">
          <p className="caption mt-8" aria-live="polite">
            {results.length === products.length
              ? `Showing all ${products.length} products`
              : `${results.length} ${results.length === 1 ? 'product' : 'products'} found`}
          </p>

          {results.length ? (
            <ul className="mt-2">
              {results.slice(0, limit).map((p) => (
                <ProductRow key={p.id} p={p} />
              ))}
            </ul>
          ) : (
            <div className="mt-14 max-w-[52ch]">
              <h3 className="text-5xl">Not in the catalogue?</h3>
              <p className="mt-5 text-pearl/70">
                Nothing matches “{query}”. We source products outside this list too: describe what you need in a quote
                request and we will look for it.
              </p>
              <Link to="/quote" className="mt-6 inline-block border-b border-pearl/40 pb-1 hover:border-pearl">
                Request a custom product
              </Link>
            </div>
          )}

          {limit < results.length && (
            <div className="mt-12 flex justify-center">
              <button
                type="button"
                onClick={() => setLimit((l) => l + PAGE * 2)}
                className="rounded-full border border-pearl/25 px-8 py-3.5 text-[0.95rem] transition-colors duration-500 hover:border-pearl/70"
              >
                Show more, {results.length - limit} remaining
              </button>
            </div>
          )}

          <p className="caption mt-14 max-w-[75ch]">
            Listings are sourcing enquiries, not confirmed stock. Every product is subject to availability at origin,
            the trade laws of both countries, permits and mutually agreed terms.
          </p>
        </div>
      </section>

      <section id="grouper" className="relative scroll-mt-10 border-t hairline bg-deep/60 py-32 md:py-44">
        <div className="mx-auto grid max-w-[90rem] gap-16 px-5 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="caption mb-5">Maldivian collection</p>
              <RevealHeading className="text-[clamp(2.4rem,4.6vw,4.6rem)]">Live grouper</RevealHeading>
              <p className="mt-6 max-w-[42ch] text-pearl/75">
                From Maldivian reefs. Species, sizes, seasonal supply, export eligibility and shipping terms are
                confirmed for each enquiry.
              </p>
              <div className="mt-10 aspect-[4/3] overflow-hidden rounded-[4px]">
                <Photo image={images.reefGrouper} />
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ul className="border-t hairline">
              {collections.grouper.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-6 border-b hairline py-5">
                  <div>
                    <p className="font-display text-[1.6rem] leading-tight">{p.name.replace('Maldivian ', '')}</p>
                    <p className="mt-1 text-[0.9rem] text-pearl/55 italic">{p.description}</p>
                  </div>
                  <AddToEnquiry id={p.id} name={p.name} compact />
                </li>
              ))}
            </ul>
            <p className="caption mt-6">
              Species names follow the company’s grouper report. Identification is confirmed before supply; market
              names vary by country.
            </p>
          </div>
        </div>
      </section>

      <section id="sea-cucumber" className="relative scroll-mt-10 border-t hairline bg-ocean/40 py-32 md:py-44">
        <div className="mx-auto max-w-[90rem] px-5 md:px-10">
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="caption mb-5">Maldivian collection</p>
              <RevealHeading className="text-[clamp(2.4rem,4.6vw,4.6rem)]">Dried sea cucumber</RevealHeading>
              <p className="mt-3 font-display text-3xl text-lagoon italic" lang="zh-Hans">
                马尔代夫干海参
              </p>
              <p className="mt-8 max-w-[52ch] text-pearl/75">
                Nine trade names in up to three sizes, packed in 500 g pouches, window boxes or glass jars. For
                wholesale, retail packs or destination-specific requirements, ask for a quotation.
              </p>
              <dl className="mt-10 grid max-w-xl grid-cols-[auto_1fr] border-t hairline text-[0.95rem]">
                {[
                  ['Origin', 'Republic of Maldives'],
                  ['Condition', 'Dried'],
                  ['Packaging', '500 g pouch, window boxes, jars'],
                  ['Size, grade, MOQ', 'On request'],
                  ['Price', 'On request'],
                ].map(([k, v]) => (
                  <div key={k} className="contents">
                    <dt className="border-b hairline py-3 pr-10 text-pearl/55">{k}</dt>
                    <dd className="border-b hairline py-3">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="aspect-[4/5] overflow-hidden rounded-[4px] lg:col-span-5">
              <Photo image={images.seaCucumber} />
            </div>
          </div>

          <div className="relative mt-24 overflow-x-auto">
            <table className="w-full min-w-[36rem] text-left">
              <caption className="sr-only">Sea cucumber trade names in English and Chinese, by size</caption>
              <thead>
                <tr className="caption border-b hairline">
                  <th scope="col" className="py-4 pr-6 font-normal">English name</th>
                  <th scope="col" className="py-4 pr-6 font-normal">中文名</th>
                  <th scope="col" className="py-4 pr-6 font-normal">Size</th>
                  <th scope="col" className="py-4 text-right font-normal">
                    <span className="sr-only">Enquiry</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {collections.seaCucumber.map((p) => {
                  const c = parseCucumber(p.name)
                  return (
                    <tr key={p.id} className="border-b hairline">
                      <td className="py-4 pr-6 font-display text-[1.5rem]">{c.trade}</td>
                      <td className="py-4 pr-6 text-lg" lang="zh-Hans">
                        {c.chinese}
                      </td>
                      <td className="py-4 pr-6 text-pearl/65">{c.size}</td>
                      <td className="py-4 text-right">
                        <AddToEnquiry id={p.id} name={p.name} compact />
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <p className="caption mt-8 max-w-[80ch]">
            “Elephant / 象牙” is a sea cucumber trade name, not ivory. These are supplier trade names, not scientific
            identifications; exact dimensions and pieces per kilogram are agreed per order. Lawful origin, stock and
            any permits (including CITES where required) are verified before a sale is agreed.
          </p>
        </div>
      </section>

      <EnquiryBar />
    </>
  )
}
