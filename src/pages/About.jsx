import PageHero from '@/components/ui/PageHero'
import Photo from '@/components/ui/Photo'
import Button from '@/components/ui/Button'
import RevealHeading from '@/components/ui/RevealHeading'
import ScrollReveal from '@/components/reactbits/ScrollReveal'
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
        <p>
          A Maldivian seafood company, founded in Malé in 2016. We started in processing and export, and now source
          and supply seafood between any two countries.
        </p>
      </PageHero>

      <section className="relative pb-32 md:pb-44">
        <div className="mx-auto grid max-w-[90rem] gap-14 px-5 md:px-10 lg:grid-cols-12">
          <div className="aspect-[16/11] overflow-hidden rounded-[4px] lg:col-span-7">
            <Photo image={images.maleHarbour} />
          </div>
          <div className="space-y-6 self-end text-lg text-pearl/80 lg:col-span-4 lg:col-start-9">
            <p>
              {company.legalName} is a private limited company, registered in the Republic of Maldives on{' '}
              {company.established}. Our background is in seafood processing and trade, including dried sea cucumber
              and fish products.
            </p>
            <p>
              Today we focus on international sourcing and wholesale. FAMS GROUP is the only supplier to customers on
              this website: every enquiry, quotation, order and payment is handled by our own team.
            </p>
          </div>
        </div>
      </section>

      <section className="relative border-t hairline py-32 md:py-44">
        <div className="mx-auto grid max-w-[90rem] gap-20 px-5 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="caption mb-6">Our vision</p>
            <ScrollReveal
              textClassName="font-display text-[clamp(1.7rem,2.8vw,2.8rem)] leading-[1.2]"
              baseOpacity={0.14}
              baseRotation={0}
              blurStrength={5}
              wordAnimationEnd="bottom 60%"
            >
              To become a recognised global seafood trading company, connecting international markets through reliable
              sourcing and responsible business.
            </ScrollReveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:pt-40">
            <p className="caption mb-6">Our mission</p>
            <ScrollReveal
              textClassName="font-display text-[clamp(1.7rem,2.8vw,2.8rem)] leading-[1.2] italic"
              baseOpacity={0.14}
              baseRotation={0}
              blurStrength={5}
              wordAnimationEnd="bottom 60%"
            >
              To make international procurement simpler, build lasting relationships, and put quality, food safety and
              our customers first.
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="relative border-t hairline bg-deep/50 py-32 md:py-44">
        <div className="mx-auto max-w-[90rem] px-5 md:px-10">
          <RevealHeading className="text-[clamp(2.3rem,4.6vw,4.6rem)]">What we hold to</RevealHeading>
          <dl className="mt-16 border-t hairline">
            {values.map(([v, d]) => (
              <div key={v} className="grid gap-3 border-b hairline py-8 md:grid-cols-12 md:items-baseline md:gap-10">
                <dt className="font-display text-[clamp(1.9rem,3.2vw,3.1rem)] leading-[1.1] md:col-span-6">{v}</dt>
                <dd className="max-w-[46ch] text-pearl/70 md:col-span-5 md:col-start-8">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="relative border-t hairline py-32 md:py-44">
        <div className="mx-auto grid max-w-[90rem] gap-20 px-5 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <RevealHeading className="text-[clamp(2.2rem,4vw,4rem)]">Company details</RevealHeading>
            <dl className="mt-12 border-t hairline">
              {facts.map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b hairline py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
                  <dt className="text-pearl/55">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="self-end lg:col-span-5 lg:col-start-8">
            <RevealHeading className="text-[clamp(2.2rem,4vw,4rem)]">Talk to us</RevealHeading>
            <p className="mt-6 max-w-[42ch] text-pearl/70">
              For wholesale orders, availability, prices and shipping, contact FAMS GROUP through our official channels
              only.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={mailto('Enquiry for FAMS GROUP')}>Email us</Button>
              <Button href={whatsappLink()} variant="quiet" target="_blank" rel="noreferrer">
                WhatsApp {company.whatsappDisplay}
              </Button>
            </div>
            <p className="caption mt-6">Our WeChat ID will be published here once confirmed.</p>
          </div>
        </div>
      </section>
    </>
  )
}
