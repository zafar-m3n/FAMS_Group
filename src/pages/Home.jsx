import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '@iconify/react'
import Photo from '@/components/ui/Photo'
import Button from '@/components/ui/Button'
import RouteMap from '@/components/ui/RouteMap'
import RoutePicker from '@/components/ui/RoutePicker'
import AddToEnquiry from '@/components/ui/AddToEnquiry'
import EnquiryBar from '@/components/ui/EnquiryBar'
import { inputClass } from '@/components/ui/Form'
import { FlagRow } from '@/components/ui/SignalFlag'
import { images } from '@/data/images'
import { families, collections, products } from '@/data/catalogue'
import { company, mailto, steps, whatsappLink } from '@/data/company'

// Destinations the standing network on the map reaches out to.
const NETWORK = ['JP', 'CN', 'HK', 'SG', 'AE', 'US', 'NO', 'AU', 'LK', 'IN', 'MY', 'VN', 'KR', 'GB', 'FR', 'ZA', 'SA', 'TH']

const SUGGESTIONS = ['Yellowfin tuna', 'Lobster', 'Squid', 'Sea cucumber', 'Coral grouper', 'Fish oil']

function Hero() {
  const [route, setRoute] = useState({ from: 'MV', to: 'JP' })
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="mx-auto grid max-w-[88rem] gap-10 px-5 pt-12 pb-14 md:px-8 md:pt-16 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-12 lg:items-center lg:gap-6">
        <div className="lg:col-span-5">
          <p className="label text-flag">Seafood trading from Malé, Republic of Maldives, since 2016</p>
          <h1 className="mt-5 text-[clamp(2.2rem,4vw,3.75rem)]">
            <span className="block">Any seafood.</span>
            <span className="block">Any country.</span>
            <span className="block">One trusted partner.</span>
          </h1>
          <p className="mt-6 max-w-[46ch] text-[1.1rem] text-white/75">
            Live, fresh, chilled, frozen, dried or processed. Name the product and the port; we find it at origin and
            agree the terms with you directly.
          </p>
          <div className="mt-8 hidden lg:block">
            <RoutePicker from={route.from} to={route.to} onChange={setRoute} />
          </div>
        </div>
        <div className="lg:col-span-7">
          <RouteMap from={route.from} to={route.to} network={NETWORK} className="w-full text-white" />
          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.85rem] text-white/60">
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-signal ring-2 ring-white/80" />
              Malé, head office
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-[2px] w-5 bg-flag" />
              Your route
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-px w-5 border-t border-dashed border-white/50" />
              Example routes, not scheduled services
            </span>
          </div>
        </div>
        <div className="lg:hidden">
          <RoutePicker from={route.from} to={route.to} onChange={setRoute} />
        </div>
      </div>
    </section>
  )
}

function CatalogueSearch() {
  const [query, setQuery] = useState('')
  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return products.filter((p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))
  }, [query])

  return (
    <section>
      <div className="mx-auto max-w-[88rem] px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="label text-signal">The catalogue</p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.4vw,3rem)]">{products.length} products, from reef fish to marine collagen</h2>
          </div>
          <p className="max-w-[46ch] text-slate lg:col-span-4 lg:col-start-9">
            Search it here, add what you need to an enquiry, and send it when you are ready. Every listing is a sourcing
            enquiry, not stock on a shelf.
          </p>
        </div>

        <div className="mt-10">
          <label className="relative block">
            <span className="sr-only">Search the catalogue</span>
            <Icon icon="ph:magnifying-glass-bold" width="24" className="absolute top-1/2 left-5 -translate-y-1/2 text-slate" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by product or species"
              className={inputClass('light', '!h-16 border-ink/40 pl-14 text-[1.15rem] md:text-[1.3rem]')}
            />
          </label>

          {!query && (
            <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.95rem] text-slate">
              Try
              {SUGGESTIONS.map((s) => (
                <button key={s} type="button" onClick={() => setQuery(s)} className="text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-navy">
                  {s}
                </button>
              ))}
            </p>
          )}

          {query && (
            <div className="mt-4 rounded-[4px] border-2 border-ink/10 bg-white" aria-live="polite">
              {results.length ? (
                <ul className="divide-y divide-ink/10">
                  {results.slice(0, 6).map((p) => (
                    <li key={p.id} className="grid gap-2 px-5 py-4 md:grid-cols-12 md:items-center">
                      <div className="md:col-span-4">
                        <p className="font-bold">{p.name}</p>
                        <p className="label !text-[0.85rem] text-navy">{p.category}</p>
                      </div>
                      <p className="text-[0.95rem] text-slate md:col-span-6">{p.description}</p>
                      <div className="md:col-span-2 md:text-right">
                        <AddToEnquiry id={p.id} name={p.name} compact />
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-5 py-5 text-slate">
                  Nothing matches “{query}” in the catalogue. We source beyond the list too:{' '}
                  <Link to="/quote" className="text-navy underline underline-offset-4">
                    describe it in a quote request
                  </Link>
                  .
                </p>
              )}
              {results.length > 0 && (
                <Link
                  to={`/products?q=${encodeURIComponent(query.trim())}#catalogue`}
                  className="label flex items-center justify-between border-t-2 border-ink/10 px-5 py-3.5 !text-[0.98rem] text-navy hover:bg-mist"
                >
                  {results.length > 6 ? `See all ${results.length} matches in the catalogue` : 'Open the full catalogue'}
                  <Icon icon="ph:arrow-right-bold" width="16" aria-hidden="true" />
                </Link>
              )}
            </div>
          )}
        </div>

        <ul className="mt-14 grid border-t-2 border-ink sm:grid-cols-2 lg:grid-cols-4">
          {families.map((f) => (
            <li key={f.name} className="border-b rule sm:odd:border-r lg:border-r lg:[&:nth-child(4n)]:border-r-0">
              <Link
                to={`/products?family=${encodeURIComponent(f.name)}#catalogue`}
                className="group flex h-full flex-col gap-1 p-5 transition-colors hover:bg-mist"
              >
                <span className="flex items-baseline justify-between gap-4">
                  <span className="wide text-[1.25rem] font-extrabold group-hover:text-navy">{f.name}</span>
                  <span className="label muted tabular-nums">{f.count}</span>
                </span>
                <span className="text-[0.92rem] text-slate">{f.line}</span>
              </Link>
            </li>
          ))}
          <li className="border-b rule">
            <Link to="/products" className="group flex h-full items-center justify-between gap-4 bg-navy p-5 text-white hover:bg-deepnavy">
              <span className="wide text-[1.25rem] font-extrabold">All {products.length} products</span>
              <Icon icon="ph:arrow-right-bold" width="20" className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </li>
        </ul>
      </div>
    </section>
  )
}

function SpecSheet({ image, kicker, title, specs, body, to, action }) {
  return (
    <article className="grid overflow-hidden rounded-[4px] bg-white shadow-[0_0_0_1px_rgba(11,31,58,0.08)] lg:grid-cols-2">
      <div className="aspect-[4/3] lg:aspect-auto">
        <Photo image={image} tone="dark" />
      </div>
      <div className="flex flex-col p-6 md:p-8">
        <p className="label text-signal">{kicker}</p>
        <h3 className="mt-2 text-[clamp(1.5rem,2.2vw,1.9rem)]">{title}</h3>
        <p className="mt-3 text-slate">{body}</p>
        <dl className="mt-6 border-t-2 border-ink text-[0.95rem]">
          {specs.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-6 border-b rule py-2.5">
              <dt className="label text-slate">{k}</dt>
              <dd className="text-right">{v}</dd>
            </div>
          ))}
        </dl>
        <Link to={to} className="label mt-6 inline-flex items-center gap-2 !text-[1rem] text-navy hover:text-signal">
          {action}
          <Icon icon="ph:arrow-right-bold" width="16" aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}

export default function Home() {
  useEffect(() => {
    document.title = 'FAMS GROUP | Seafood sourcing from the Maldives to any port'
  }, [])

  return (
    <>
      <Hero />
      <CatalogueSearch />

      {/* Home waters */}
      <section className="bg-mist">
        <div className="mx-auto max-w-[88rem] px-5 py-20 md:px-8 md:py-28">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="label text-signal">From home waters</p>
              <h2 className="mt-3 text-[clamp(1.9rem,3.4vw,3rem)]">Two collections, straight from the Maldives</h2>
            </div>
            <p className="max-w-[46ch] text-slate lg:col-span-4 lg:col-start-9">
              We began on the reef in Malé, processing what Maldivian waters give. Each lot is confirmed by species,
              size and export eligibility before we quote.
            </p>
          </div>
          <div className="mt-12 grid gap-6 xl:grid-cols-2">
            <SpecSheet
              image={images.reefGrouper}
              kicker="Live and chilled"
              title="Maldivian grouper"
              body="Coral grouper, hinds and lyretails from Maldivian reefs, shipped live or chilled where permitted."
              specs={[
                ['Species', `${collections.grouper.length} listed`],
                ['Condition', 'Live or chilled'],
                ['Sizes', 'Confirmed per lot'],
                ['Price and MOQ', 'On request'],
              ]}
              to="/products#grouper"
              action="See the grouper list"
            />
            <SpecSheet
              image={images.seaCucumber}
              kicker="Dried, 马尔代夫干海参"
              title="Dried sea cucumber"
              body="Nine trade names in up to three sizes, listed in English and Chinese, for wholesale or retail."
              specs={[
                ['Listings', `${collections.seaCucumber.length} names and sizes`],
                ['Packaging', '500 g pouch, box, jar'],
                ['Permits', 'CITES where required'],
                ['Price and MOQ', 'On request'],
              ]}
              to="/products#sea-cucumber"
              action="See the sea cucumber list"
            />
          </div>
        </div>
      </section>

      {/* Process */}
      <section>
        <div className="mx-auto max-w-[88rem] px-5 py-20 md:px-8 md:py-28">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="label text-signal">How it works</p>
              <h2 className="mt-3 text-[clamp(1.9rem,3.4vw,3rem)]">From enquiry to cargo</h2>
            </div>
            <p className="max-w-[46ch] text-slate lg:col-span-4 lg:col-start-9">
              No checkout and no third-party sellers. One conversation with FAMS GROUP, from the first question to the
              bill of lading.
            </p>
          </div>
          <ol className="relative mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            <span aria-hidden="true" className="absolute top-[1.1rem] right-0 left-0 hidden h-[2px] bg-[repeating-linear-gradient(90deg,var(--color-ink)_0_10px,transparent_10px_18px)] opacity-25 lg:block" />
            {steps.map((s, i) => (
              <li key={s.title} className="relative">
                <span className="narrow relative grid h-9 w-9 place-items-center rounded-full bg-navy text-[1.1rem] font-extrabold text-white ring-8 ring-harbour">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-[1.35rem]">{s.title}</h3>
                <p className="mt-2 max-w-[38ch] text-slate">{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap gap-3">
            <Button to="/quote">Request a quote</Button>
            <Button to="/terms" variant="outline">
              Terms and payment
            </Button>
          </div>
        </div>
      </section>

      {/* Company docket */}
      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-[88rem] gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="label text-flag">Who you are dealing with</p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.4vw,3rem)]">A registered Maldivian company, on every document</h2>
            <p className="mt-6 max-w-[46ch] text-white/80">
              FAMS GROUP is the only seller on this site. Quotations, invoices and payment details come from us alone,
              through the channels listed here.
            </p>
            <Link to="/about" className="label mt-6 inline-flex items-center gap-2 !text-[1rem] hover:text-flag">
              About the company
              <Icon icon="ph:arrow-right-bold" width="16" aria-hidden="true" />
            </Link>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="rounded-[4px] bg-white p-6 text-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] md:p-8">
              <div className="flex flex-col-reverse items-start justify-between gap-4 border-b-2 border-ink pb-4 sm:flex-row sm:gap-6">
                <div>
                  <p className="label text-slate">Company docket</p>
                  <p className="mt-1 text-[1.05rem] font-extrabold sm:text-[1.15rem]" style={{ fontStretch: "112%" }}>{company.legalName}</p>
                </div>
                <FlagRow flagClass="h-5 w-auto" className="shrink-0" />
              </div>
              <dl className="text-[0.95rem]">
                {[
                  ['Registration', company.registration],
                  ['Established', company.established],
                  ['Head office', company.headOffice],
                  ['Managing director', company.managingDirector],
                  ['Payment', 'Bank transfer (TT), or USDT where permitted'],
                  ['Compliance', 'Lawful origin, permits and CITES where required'],
                  ['Official channels', `${company.email}, WhatsApp ${company.whatsappDisplay}`],
                ].map(([k, v]) => (
                  <div key={k} className="grid gap-0.5 border-b rule py-3 sm:grid-cols-[10rem_1fr] sm:gap-4">
                    <dt className="label text-slate">{k}</dt>
                    <dd className="break-words">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="bg-signal text-white">
        <div className="mx-auto grid max-w-[88rem] gap-14 px-5 py-20 md:px-8 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(2rem,3.8vw,3.4rem)]">Tell us what you need</h2>
            <p className="mt-5 max-w-[48ch] text-[1.1rem] text-white/90">
              Product, quantity, origin, destination and shipping terms. Build an enquiry from the catalogue, or message
              us directly.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/quote" variant="light">
                Request a quote
              </Button>
              <Button
                href={whatsappLink('Hello FAMS GROUP, I would like a seafood quotation.')}
                variant="ghost"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp {company.whatsappDisplay}
              </Button>
            </div>
            <a className="mt-6 inline-block border-b border-white/50 hover:border-white" href={mailto('Seafood quotation request')}>
              {company.email}
            </a>
          </div>
          <div className="self-end border-t-2 border-white/70 pt-6 lg:col-span-4 lg:col-start-9">
            <h3 className="text-[1.4rem]">Producer, processor or exporter?</h3>
            <p className="mt-3 text-white/90">
              Propose your products for the FAMS catalogue. We review every offer on quality, legality and terms.
            </p>
            <Link to="/partners" className="label mt-5 inline-flex items-center gap-2 !text-[1rem] hover:text-flag">
              Become a supply partner
              <Icon icon="ph:arrow-right-bold" width="16" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <EnquiryBar />
    </>
  )
}
