import PageHero from '@/components/ui/PageHero'
import Photo from '@/components/ui/Photo'
import Button from '@/components/ui/Button'
import { images } from '@/data/images'
import { company, mailto, whatsappLink } from '@/data/company'

const values = [
  ['Integrity', 'One point of contact and clear terms, from the first enquiry to the final payment.'],
  ['Quality', 'Products are checked against species, grade, packaging and food-safety requirements before supply.'],
  ['Reliability', 'We quote only what can be sourced and shipped legally, on the schedule we agree.'],
  ['Professionalism', 'Every enquiry is answered by the company itself, never passed on to a third party.'],
  ['Sustainability', 'Lawful origin and the permits a product needs come first, wherever it is caught.'],
]

const facts = [
  ['Registered company', company.legalName],
  ['Registration number', company.registration],
  ['Established', company.established],
  ['Head office', company.headOffice],
  ['Managing director', company.managingDirector],
  ['Business', 'International seafood trading and wholesale supply'],
]

export default function About() {
  return (
    <>
      <PageHero title="Born on the reef" kicker="About FAMS GROUP">
        <p className="text-slate">
          A Maldivian seafood company, founded in Malé in 2016. We started in processing and export, and now source and
          supply seafood between any two countries.
        </p>
      </PageHero>

      <section>
        <div className="mx-auto grid max-w-[88rem] gap-12 px-5 py-20 md:px-8 md:py-24 lg:grid-cols-12 lg:items-center">
          <div className="aspect-[16/11] overflow-hidden rounded-[3px] lg:col-span-7">
            <Photo image={images.maleHarbour} sizes="(min-width: 1024px) 58vw, 100vw" />
          </div>
          <div className="space-y-5 text-[1.1rem] lg:col-span-4 lg:col-start-9">
            <p>
              {company.legalName} is a private limited company, registered in the Republic of Maldives on{' '}
              {company.established}. Our background is in seafood processing and trade, including dried sea cucumber and
              fish products.
            </p>
            <p className="text-slate">
              Today we focus on international sourcing and wholesale. FAMS GROUP is the only supplier to customers on
              this website: every enquiry, quotation, order and payment is handled by our own team.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-[88rem] gap-14 px-5 py-20 md:px-8 md:py-24 lg:grid-cols-2">
          <div className="border-t-2 border-flag pt-6">
            <p className="label text-flag">Our vision</p>
            <p className="wide mt-4 text-[clamp(1.4rem,2.2vw,1.9rem)] leading-snug font-bold">
              To become a recognised global seafood trading company, connecting international markets through reliable
              sourcing and responsible business.
            </p>
          </div>
          <div className="border-t-2 border-white pt-6">
            <p className="label text-white/70">Our mission</p>
            <p className="wide mt-4 text-[clamp(1.4rem,2.2vw,1.9rem)] leading-snug font-bold">
              To make international procurement simpler, build lasting relationships, and put quality, food safety and
              our customers first.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[88rem] px-5 py-20 md:px-8 md:py-24">
          <h2 className="text-[clamp(2rem,3.6vw,3.2rem)]">What we hold to</h2>
          <dl className="mt-10 border-t-2 border-ink">
            {values.map(([v, d]) => (
              <div key={v} className="grid gap-2 border-b rule py-6 md:grid-cols-12 md:items-baseline md:gap-8">
                <dt className="wide text-[clamp(1.3rem,2vw,1.7rem)] font-extrabold md:col-span-5">{v}</dt>
                <dd className="max-w-[56ch] text-slate md:col-span-6 md:col-start-7">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto grid max-w-[88rem] gap-14 px-5 py-20 md:px-8 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-[clamp(1.8rem,3vw,2.6rem)]">Company details</h2>
            <dl className="mt-8 border-t-2 border-ink">
              {facts.map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b rule py-3.5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                  <dt className="label text-slate">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="text-[clamp(1.8rem,3vw,2.6rem)]">Talk to us</h2>
            <p className="mt-5 max-w-[44ch] text-slate">
              For wholesale orders, availability, prices and shipping, contact FAMS GROUP through our official channels
              only.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={mailto('Enquiry for FAMS GROUP')}>Email us</Button>
              <Button href={whatsappLink()} variant="outline" target="_blank" rel="noreferrer">
                WhatsApp {company.whatsappDisplay}
              </Button>
            </div>
            <p className="mt-5 text-[0.9rem] text-slate">Our WeChat ID will be published here once confirmed.</p>
          </div>
        </div>
      </section>
    </>
  )
}
