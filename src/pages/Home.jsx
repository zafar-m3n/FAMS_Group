import { useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Photo from '@/components/ui/Photo'
import Button from '@/components/ui/Button'
import RevealHeading from '@/components/ui/RevealHeading'
import ScrollReveal from '@/components/reactbits/ScrollReveal'
import { images } from '@/data/images'
import { families, collections, products } from '@/data/catalogue'
import { company, mailto, routes, steps, whatsappLink } from '@/data/company'

gsap.registerPlugin(ScrollTrigger, useGSAP)

// Each scene sits at a depth. The backdrop darkens into the scene's water as it
// scrolls in, and the gauge reads out the depth between scenes.
const SCENES = [
  { id: 'surface', depth: 0, color: '#0c3350' },
  { id: 'reef', depth: 30, color: '#082a45' },
  { id: 'catalogue', depth: 200, color: '#061d36' },
  { id: 'process', depth: 600, color: '#041428' },
  { id: 'ports', depth: 1000, color: '#030b17' },
]
const GAUGE_MARKS = [0, 50, 200, 500, 1000]
const gaugePos = (d) => Math.sqrt(d / 1000) * 100

function DepthGauge({ gauge, needle, readout }) {
  return (
    <div ref={gauge} aria-hidden="true" className="fixed top-1/2 left-8 z-40 hidden h-[46vh] -translate-y-1/2 xl:block">
      <div className="relative h-full w-px bg-pearl/20">
        {GAUGE_MARKS.map((m) => (
          <div key={m} className="absolute left-0 flex items-center gap-2.5" style={{ top: `${gaugePos(m)}%` }}>
            <span className="h-px w-2 bg-pearl/40" />
            <span className="-translate-y-px text-[0.65rem] text-pearl/40 tabular-nums">{m}</span>
          </div>
        ))}
        <span ref={needle} className="absolute -left-[5px] block h-[2px] w-[11px] -translate-y-1/2 bg-signal" style={{ top: 0 }} />
      </div>
      <p className="mt-5 -ml-0.5 text-[0.75rem] text-pearl/50">Depth</p>
      <p ref={readout} className="-ml-0.5 font-display text-2xl tabular-nums">
        0 m
      </p>
    </div>
  )
}

// A framed photo that opens out to fill the screen as you scroll into it.
function CollectionScene({ image, title, note, body, to, action }) {
  const root = useRef(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.6 },
        })
        tl.fromTo(
          '[data-plate]',
          { clipPath: 'inset(20% 24% 20% 24% round 6px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', duration: 1 },
        )
          .fromTo('[data-plate-img]', { scale: 1.3 }, { scale: 1, ease: 'none', duration: 1 }, 0)
          .fromTo('[data-plate-text]', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.35 }, 0.6)
          .to({}, { duration: 0.25 })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="relative h-[200svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div data-plate className="absolute inset-0">
          <div data-plate-img className="h-full w-full">
            <Photo image={image} caption={false} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-abyss/90 via-abyss/20 to-abyss/10" />
        </div>
        <div data-plate-text className="absolute inset-x-0 bottom-0">
          <div className="mx-auto grid max-w-[90rem] items-end gap-8 px-5 pb-14 md:px-10 md:pb-20 lg:grid-cols-12 xl:pl-28">
            <div className="lg:col-span-7">
              <p className="caption mb-4">{note}</p>
              <h2 className="text-[clamp(2.5rem,5.8vw,6rem)]">{title}</h2>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="text-pearl/80">{body}</p>
              <Link
                to={to}
                className="mt-5 inline-block border-b border-pearl/40 pb-1 text-[0.95rem] transition-colors hover:border-pearl"
              >
                {action}
              </Link>
            </div>
          </div>
        </div>
        <p className="caption absolute top-24 right-5 max-w-[30ch] text-right md:right-10">Image placeholder: {image.keywords}</p>
      </div>
    </section>
  )
}

export default function Home() {
  const root = useRef(null)
  const backdrop = useRef(null)
  const gauge = useRef(null)
  const needle = useRef(null)
  const readout = useRef(null)

  useGSAP(
    () => {
      const scenes = SCENES.map((s) => root.current.querySelector(`[data-scene="${s.id}"]`))

      scenes.forEach((el, i) => {
        if (i === 0) return
        gsap.fromTo(
          backdrop.current,
          { backgroundColor: SCENES[i - 1].color },
          {
            backgroundColor: SCENES[i].color,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 20%', scrub: true },
          },
        )
      })

      ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: () => {
          const mid = window.innerHeight / 2
          let depth = 0
          for (let i = 0; i < scenes.length; i++) {
            const top = scenes[i].getBoundingClientRect().top
            if (top > mid) break
            const next = scenes[i + 1]
            if (!next) {
              depth = SCENES[i].depth
              break
            }
            const t = Math.min(1, Math.max(0, (mid - top) / (next.getBoundingClientRect().top - top)))
            depth = SCENES[i].depth + (SCENES[i + 1].depth - SCENES[i].depth) * t
          }
          needle.current.style.top = `${gaugePos(depth)}%`
          readout.current.textContent = `${Math.round(depth).toLocaleString('en')} m`
        },
      })

      gsap.to(gauge.current, {
        autoAlpha: 0,
        scrollTrigger: { trigger: scenes[4], start: 'top 40%', end: 'top 5%', scrub: true },
      })

      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Opening title card.
        gsap
          .timeline({ defaults: { ease: 'expo.out' }, delay: 0.2 })
          .from('[data-hero-line]', { yPercent: 115, duration: 1.6, stagger: 0.12 })
          .from('[data-hero-fade]', { autoAlpha: 0, y: 20, duration: 1.2, stagger: 0.1 }, '-=1.1')
          .from(gauge.current, { autoAlpha: 0, duration: 1 }, '-=1')

        // Hero type sinks and fades as you descend.
        gsap.to('[data-hero-type]', {
          yPercent: 18,
          autoAlpha: 0.15,
          ease: 'none',
          scrollTrigger: { trigger: scenes[0], start: 'top top', end: 'bottom top', scrub: true },
        })

        // Each step brightens as it reaches the middle of the screen.
        gsap.utils.toArray('[data-step]').forEach((step) => {
          ScrollTrigger.create({
            trigger: step,
            start: 'top 60%',
            end: 'bottom 40%',
            toggleClass: { targets: step, className: 'is-active' },
          })
        })
        gsap.fromTo(
          '[data-step-progress]',
          { scaleY: 0 },
          { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '[data-steps]', start: 'top 60%', end: 'bottom 40%', scrub: true } },
        )

        // Route lines draw from origin to destination.
        gsap.utils.toArray('[data-route-line]').forEach((line) => {
          gsap.fromTo(
            line,
            { scaleX: 0 },
            { scaleX: 1, ease: 'none', scrollTrigger: { trigger: line, start: 'top 92%', end: 'top 60%', scrub: true } },
          )
        })

        // Port photograph drifts slower than the page.
        gsap.fromTo(
          '[data-port-img]',
          { yPercent: -12 },
          { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '[data-port]', start: 'top bottom', end: 'bottom top', scrub: true } },
        )
      })
      mm.add('(prefers-reduced-motion: reduce)', () => {
        root.current.querySelectorAll('[data-step]').forEach((s) => s.classList.add('is-active'))
      })

    },
    { scope: root },
  )

  return (
    <div ref={root} className="relative">
      <div ref={backdrop} aria-hidden="true" className="fixed inset-0 -z-20" style={{ backgroundColor: SCENES[0].color }} />
      <DepthGauge gauge={gauge} needle={needle} readout={readout} />

      {/* 0 m: the surface */}
      <section data-scene="surface" className="relative flex min-h-[100svh] flex-col justify-end pt-32 pb-10 md:pb-14">
        <div className="mx-auto w-full max-w-[90rem] px-5 md:px-10 xl:pl-28">
          <div data-hero-type>
            <p data-hero-fade className="caption mb-8">
              Seafood trading from Malé, Republic of Maldives, since 2016
            </p>
            <h1 className="text-[clamp(2.7rem,min(6.8vw,10.5svh),7.75rem)] leading-[1.02]">
              <span className="-mt-[0.08em] -mb-[0.2em] block overflow-hidden pt-[0.08em] pb-[0.2em]">
                <span data-hero-line className="block">
                  Any seafood.
                </span>
              </span>
              <span className="-mt-[0.08em] -mb-[0.2em] block overflow-hidden pt-[0.08em] pb-[0.2em] md:pl-[14%]">
                <span data-hero-line className="block">
                  Any country.
                </span>
              </span>
              <span className="-mt-[0.08em] -mb-[0.2em] block overflow-hidden pt-[0.08em] pb-[0.2em] md:pl-[5%]">
                <span data-hero-line className="block italic">
                  One trusted partner.
                </span>
              </span>
            </h1>
          </div>

          <div className="mt-12 grid items-end gap-10 md:mt-16 lg:grid-cols-12">
            <div data-hero-fade className="hidden items-center gap-4 lg:col-span-4 lg:flex">
              <span className="relative block h-14 w-px overflow-hidden bg-pearl/15">
                <span className="absolute inset-x-0 top-0 h-1/2 animate-[descend_2.4s_var(--ease-tide)_infinite] bg-pearl/80" />
              </span>
              <span className="caption">Scroll to descend</span>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <p data-hero-fade className="max-w-[46ch] text-lg text-pearl/80">
                Live, fresh, chilled, frozen, dried or processed. Tell us what you need and where it should land; we
                find it at origin and agree the terms with you directly.
              </p>
              <div data-hero-fade className="mt-8 flex flex-wrap gap-3">
                <Button to="/quote">Request a quote</Button>
                <Button to="/products" variant="quiet">
                  Browse {products.length} products
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 30 m: the reef */}
      <section data-scene="reef" className="relative pt-40 md:pt-56">
        <div className="mx-auto max-w-[90rem] px-5 md:px-10 xl:pl-28">
          <ScrollReveal
            textClassName="max-w-[21ch] font-display text-[clamp(1.75rem,3.3vw,3.4rem)] leading-[1.2] tracking-[-0.02em]"
            baseOpacity={0.14}
            baseRotation={0}
            blurStrength={6}
            wordAnimationEnd="bottom 55%"
          >
            We began on the reef in Malé, processing what Maldivian waters give. Today we find seafood wherever it is
            caught, and bring it to whichever port you name.
          </ScrollReveal>
          <p className="mt-14 max-w-[52ch] text-pearl/70 md:ml-[38%]">
            Two collections still come straight from home waters. Each is confirmed by species, size and export
            eligibility before we quote.
          </p>
        </div>

        <div className="mt-24 md:mt-32">
          <CollectionScene
            image={images.reefGrouper}
            note={`${collections.grouper.length} species, live from Maldivian waters`}
            title="Maldivian grouper"
            body="Coral grouper, hinds and lyretails from Maldivian reefs, shipped live or chilled where permitted."
            to="/products#grouper"
            action="See the grouper collection"
          />
          <CollectionScene
            image={images.seaCucumber}
            note={`${collections.seaCucumber.length} trade names and sizes, in English and Chinese`}
            title="Dried sea cucumber"
            body="Maldivian dried sea cucumber in pouches, window boxes and glass jars, for wholesale or retail."
            to="/products#sea-cucumber"
            action="See the sea cucumber list"
          />
        </div>
      </section>

      {/* 200 m: open water, the catalogue */}
      <section data-scene="catalogue" className="relative py-40 md:py-56">
        <div className="mx-auto max-w-[90rem] px-5 md:px-10 xl:pl-28">
          <div className="grid gap-10 lg:grid-cols-12">
            <RevealHeading className="text-[clamp(2.3rem,4.6vw,4.6rem)] lg:col-span-8">
              Whatever swims, grows or is caught at sea
            </RevealHeading>
            <p className="self-end text-pearl/70 lg:col-span-4">
              Seven families, sourced from whichever country supplies them best. Every listing is a sourcing enquiry,
              not stock on a shelf.
            </p>
          </div>

          <ul data-families className="group/list mt-20 border-t hairline">
            {families.map((f, i) => (
              <li key={f.name} className="border-b hairline">
                <Link
                  to={`/products?family=${encodeURIComponent(f.name)}#catalogue`}
                  className="grid items-baseline gap-x-10 gap-y-2 py-7 transition-opacity duration-500 group-hover/list:opacity-35 hover:!opacity-100 focus-visible:!opacity-100 md:grid-cols-12 md:py-9"
                >
                  <span className="font-display text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.1] md:col-span-7">
                    {f.name}
                    <sup className="ml-2 align-super font-sans text-[0.8rem] tracking-normal text-pearl/50 tabular-nums">{f.count}</sup>
                  </span>
                  <span className="max-w-[44ch] text-pearl/65 md:col-span-5">{f.line}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 600 m: from enquiry to cargo */}
      <section data-scene="process" className="relative py-40 md:py-56">
        <div className="mx-auto grid max-w-[90rem] gap-16 px-5 md:px-10 lg:grid-cols-12 xl:pl-28">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <RevealHeading className="text-[clamp(2.3rem,4.4vw,4.4rem)]">From enquiry to cargo</RevealHeading>
              <p className="mt-8 max-w-[40ch] text-pearl/70">
                No checkout and no third-party sellers. One conversation with FAMS GROUP, from the first question to
                the bill of lading.
              </p>
            </div>
          </div>
          <ol data-steps className="relative lg:col-span-6 lg:col-start-7">
            <span aria-hidden="true" className="absolute top-0 bottom-0 left-0 w-px bg-pearl/15" />
            <span aria-hidden="true" data-step-progress className="absolute top-0 bottom-0 left-0 w-px origin-top bg-lagoon" />
            {steps.map((s, i) => (
              <li
                key={s.title}
                data-step
                className="group/step py-12 pl-10 opacity-30 transition-opacity duration-700 [&.is-active]:opacity-100 md:py-16 md:pl-14"
              >
                <p className="font-display text-xl text-lagoon italic tabular-nums">Step {i + 1}</p>
                <h3 className="mt-3 text-[clamp(1.8rem,2.8vw,2.7rem)]">{s.title}</h3>
                <p className="mt-4 max-w-[48ch] text-pearl/75">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 1,000 m, and out to the ports */}
      <section data-scene="ports" className="relative pt-40 md:pt-56">
        <div className="mx-auto max-w-[90rem] px-5 md:px-10 xl:pl-28">
          <div className="grid gap-10 lg:grid-cols-12">
            <RevealHeading className="text-[clamp(2.3rem,4.6vw,4.6rem)] lg:col-span-7">Any port to any port</RevealHeading>
            <p className="self-end text-pearl/70 lg:col-span-4 lg:col-start-9">
              Goods travel straight from the country of origin to yours, without passing through the Maldives. Each
              route is checked against availability, the law at both ends, permits and logistics.
            </p>
          </div>

          <ul className="mt-20 border-t hairline">
            {routes.map(([from, to]) => (
              <li
                key={from + to}
                className="grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b hairline py-5 font-display text-[clamp(1.2rem,2.5vw,2.3rem)] leading-[1.15] md:gap-10 md:py-7"
              >
                <span>{from}</span>
                <span className="relative h-px">
                  <span className="absolute inset-0 bg-pearl/10" />
                  <span data-route-line className="absolute inset-0 origin-left bg-gradient-to-r from-lagoon/10 via-lagoon/70 to-lagoon" />
                  <span className="absolute top-1/2 right-0 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-lagoon" />
                </span>
                <span className="text-right italic">{to}</span>
              </li>
            ))}
          </ul>
          <p className="caption mt-5">Example routes buyers can ask for. They are not scheduled services or completed shipments.</p>
        </div>

        <div data-port className="relative mt-32 h-[70svh] overflow-hidden md:mt-44">
          <div data-port-img className="absolute -inset-y-[14%] inset-x-0">
            <Photo image={images.port} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-abyss via-transparent to-abyss" />
        </div>

        <div className="mx-auto grid max-w-[90rem] gap-16 px-5 py-32 md:px-10 md:py-44 lg:grid-cols-12 xl:pl-28">
          <div className="lg:col-span-7">
            <RevealHeading className="text-[clamp(2.5rem,5.2vw,5.2rem)]">Tell us what you need</RevealHeading>
            <p className="mt-8 max-w-[46ch] text-lg text-pearl/75">
              Product, quantity, origin, destination and shipping terms. Build an enquiry from the catalogue, or
              message us directly.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button to="/quote">Request a quote</Button>
              <Button
                href={whatsappLink('Hello FAMS GROUP, I would like a seafood quotation.')}
                variant="quiet"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp {company.whatsappDisplay}
              </Button>
            </div>
            <a className="mt-6 inline-block text-pearl/60 transition-colors hover:text-pearl" href={mailto('Seafood quotation request')}>
              {company.email}
            </a>
          </div>
          <div className="self-end border-t hairline pt-8 lg:col-span-4 lg:col-start-9">
            <h3 className="text-3xl">Producer, processor or exporter?</h3>
            <p className="mt-4 text-pearl/70">
              Propose your products for the FAMS catalogue. We review every offer on quality, legality and terms.
            </p>
            <Link to="/partners" className="mt-5 inline-block border-b border-pearl/40 pb-1 transition-colors hover:border-pearl">
              Become a supply partner
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
