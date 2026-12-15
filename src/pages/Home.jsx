import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '@iconify/react'
import Photo from '@/components/ui/Photo'
import Button from '@/components/ui/Button'
import SignalFlag, { FlagRow } from '@/components/ui/SignalFlag'
import FlapBoard from '@/components/ui/FlapBoard'
import { images } from '@/data/images'
import { families, collections, products } from '@/data/catalogue'
import { company, mailto, routes, steps, whatsappLink } from '@/data/company'

const HOIST = [
  ['F', 'Foxtrot'],
  ['A', 'Alfa'],
  ['M', 'Mike'],
  ['S', 'Sierra'],
]

// FAMS flown as four signal flags on a halyard, hoisted when the page opens.
function Halyard() {
  return (
    <div className="relative hidden pl-8 lg:block" aria-hidden="true">
      <span className="absolute top-0 bottom-0 left-[11px] w-[3px] rounded-full bg-ink" />
      <span className="absolute -top-2 left-[5px] h-4 w-4 rounded-full bg-ink" />
      <ul className="space-y-3 pt-6">
        {HOIST.map(([l, name], i) => (
          <li key={l} className="flag-hoist flex items-center gap-6" style={{ animationDelay: `${0.25 + i * 0.14}s` }}>
            <span className="relative -ml-[21px] h-[2px] w-5 bg-ink" />
            <span className="flag-flutter block" style={{ animationDelay: `${i * 0.4}s` }}>
              <SignalFlag letter={l} className="h-auto w-[8.5rem] xl:w-[10rem]" />
            </span>
            <span className="label muted">
              <span className="wide mr-2 text-[1.35rem] font-extrabold text-ink">{l}</span>
              {name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Collection({ image, title, note, body, to, action }) {
  return (
    <article>
      <div className="aspect-[4/3] overflow-hidden rounded-[3px]">
        <Photo image={image} tone="dark" />
      </div>
      <p className="label mt-6 text-flag">{note}</p>
      <h3 className="mt-2 text-[clamp(1.7rem,2.6vw,2.4rem)]">{title}</h3>
      <p className="mt-3 max-w-[48ch] text-white/80">{body}</p>
      <Link to={to} className="label mt-5 inline-flex items-center gap-2 !text-[1rem] text-white hover:text-flag">
        {action}
        <Icon icon="ph:arrow-right-bold" width="16" aria-hidden="true" />
      </Link>
    </article>
  )
}

export default function Home() {
  useEffect(() => {
    document.title = 'FAMS GROUP | Seafood sourcing from the Maldives to any port'
  }, [])

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid min-h-[calc(100svh-4.5rem)] max-w-[88rem] items-center gap-12 px-5 py-14 md:px-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <FlagRow className="lg:hidden" flagClass="h-9 w-auto" />
            <p className="label mt-8 text-signal lg:mt-0">Seafood trading from Malé, Republic of Maldives, since 2016</p>
            <h1 className="mt-5 text-[clamp(2.2rem,4.3vw,4rem)]">
              <span className="block">Any seafood.</span>
              <span className="block">Any country.</span>
              <span className="block">One trusted partner.</span>
            </h1>
            <p className="mt-7 max-w-[50ch] text-[1.15rem] text-slate">
              Live, fresh, chilled, frozen, dried or processed. Tell us what you need and where it should land; we find
              it at origin and agree the terms with you directly.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button to="/quote">Request a quote</Button>
              <Button to="/products" variant="outline">
                Browse {products.length} products
              </Button>
            </div>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <Halyard />
            <p className="label muted mt-6 hidden lg:block">FAMS, in the International Code of Signals.</p>
          </div>
        </div>
      </section>

      {/* Home waters */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-[88rem] px-5 py-20 md:px-8 md:py-28">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="text-[clamp(2rem,3.8vw,3.4rem)] lg:col-span-7">Two collections from home waters</h2>
            <p className="max-w-[46ch] text-white/80 lg:col-span-4 lg:col-start-9">
              We began on the reef in Malé, processing what Maldivian waters give. These two still come straight from
              home, each confirmed by species, size and export eligibility before we quote.
            </p>
          </div>
          <div className="mt-14 grid gap-14 md:grid-cols-2 md:gap-10">
            <Collection
              image={images.reefGrouper}
              note={`${collections.grouper.length} species, live from Maldivian reefs`}
              title="Maldivian grouper"
              body="Coral grouper, hinds and lyretails, shipped live or chilled where permitted."
              to="/products#grouper"
              action="See the grouper collection"
            />
            <Collection
              image={images.seaCucumber}
              note={`${collections.seaCucumber.length} trade names, in English and Chinese`}
              title="Dried sea cucumber"
              body="Maldivian dried sea cucumber in pouches, window boxes and glass jars, for wholesale or retail."
              to="/products#sea-cucumber"
              action="See the sea cucumber list"
            />
          </div>
        </div>
      </section>

      {/* Catalogue */}
      <section>
        <div className="mx-auto grid max-w-[88rem] gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className="text-[clamp(2rem,3.4vw,3rem)]">Whatever swims, grows or is caught at sea</h2>
              <p className="mt-6 max-w-[40ch] text-slate">
                Seven families, sourced from whichever country supplies them best. Every listing is a sourcing enquiry,
                not stock on a shelf.
              </p>
              <Button to="/products" variant="outline" className="mt-8">
                Open the catalogue
              </Button>
            </div>
          </div>
          <ul className="border-t-2 border-ink lg:col-span-7 lg:col-start-6">
            {families.map((f) => (
              <li key={f.name} className="border-b rule">
                <Link
                  to={`/products?family=${encodeURIComponent(f.name)}#catalogue`}
                  className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 px-1 py-6 transition-colors hover:bg-mist md:px-4"
                >
                  <span className="wide text-[clamp(1.35rem,2.2vw,1.9rem)] leading-tight font-extrabold group-hover:text-navy">
                    {f.name}
                  </span>
                  <span className="label muted row-span-2 flex items-center gap-3 tabular-nums">
                    {f.count}
                    <Icon
                      icon="ph:arrow-right-bold"
                      width="18"
                      className="text-navy transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-[0.95rem] text-slate">{f.line}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="bg-mist">
        <div className="mx-auto max-w-[88rem] px-5 py-20 md:px-8 md:py-28">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="text-[clamp(2rem,3.8vw,3.4rem)] lg:col-span-6">From enquiry to cargo</h2>
            <p className="max-w-[46ch] text-slate lg:col-span-4 lg:col-start-9">
              No checkout and no third-party sellers. One conversation with FAMS GROUP, from the first question to the
              bill of lading.
            </p>
          </div>
          <ol className="mt-14 border-t-2 border-ink">
            {steps.map((s, i) => (
              <li key={s.title} className="grid gap-x-8 gap-y-2 border-b rule py-8 md:grid-cols-12 md:items-baseline">
                <span className="narrow text-[2.6rem] leading-none font-extrabold text-signal tabular-nums md:col-span-1">
                  {i + 1}
                </span>
                <h3 className="text-[clamp(1.35rem,2vw,1.75rem)] md:col-span-4">{s.title}</h3>
                <p className="max-w-[56ch] text-slate md:col-span-6 md:col-start-7">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Routes */}
      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-[88rem] gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-[clamp(2rem,3.8vw,3.4rem)]">Any port to any port</h2>
            <p className="mt-6 max-w-[42ch] text-white/75">
              Goods travel straight from the country of origin to yours, without passing through the Maldives. Each
              route is checked against availability, the law at both ends, permits and logistics.
            </p>
            <p className="mt-6 text-[0.9rem] text-white/55">
              Example routes buyers can ask for. They are not scheduled services or completed shipments.
            </p>
          </div>
          <div className="lg:col-span-8">
            <FlapBoard rows={routes} />
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="bg-signal text-white">
        <div className="mx-auto grid max-w-[88rem] gap-14 px-5 py-20 md:px-8 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(2.2rem,4.4vw,3.9rem)]">Tell us what you need</h2>
            <p className="mt-6 max-w-[48ch] text-[1.1rem] text-white/90">
              Product, quantity, origin, destination and shipping terms. Build an enquiry from the catalogue, or message
              us directly.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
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
            <h3 className="text-[1.5rem]">Producer, processor or exporter?</h3>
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
    </>
  )
}
