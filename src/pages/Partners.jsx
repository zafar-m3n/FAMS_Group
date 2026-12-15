import PageHero from '@/components/ui/PageHero'
import Photo from '@/components/ui/Photo'
import Button from '@/components/ui/Button'
import RevealHeading from '@/components/ui/RevealHeading'
import { images } from '@/data/images'
import { company, mailto, whatsappLink } from '@/data/company'

const checklist = [
  ['Who you are', 'Company name, country and contact details.'],
  ['What you supply', 'Product names, species and country of origin.'],
  ['How it comes', 'Condition, size, grade and packaging.'],
  ['How much', 'Supply capacity, minimum order and indicative wholesale prices.'],
  ['Proof', 'Licences, certificates and product photos, where you have them.'],
]

const template = [
  'FAMS GROUP OCEAN GATEWAY: supply partnership proposal',
  '',
  'Company name: ',
  'Country: ',
  'Contact person: ',
  'Email / phone / WeChat: ',
  'Products and species: ',
  'Country of origin: ',
  'Condition, grade and packaging: ',
  'Supply capacity and minimum order: ',
  'Indicative wholesale price and terms: ',
  'Licences and certificates: ',
  'Anything else: ',
].join('\n')

export default function Partners() {
  return (
    <>
      <PageHero title="Supply the gateway" kicker="For producers, processors and exporters">
        <p>
          Fishermen, farms, processors, wholesalers and exporters anywhere in the world can propose their products for
          the FAMS GROUP catalogue. We review every offer on quality, legality, availability and terms.
        </p>
      </PageHero>

      <section className="relative pb-32 md:pb-44">
        <div className="mx-auto grid max-w-[90rem] gap-16 px-5 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <RevealHeading className="text-[clamp(2.2rem,4vw,4rem)]">What to send us</RevealHeading>
            <dl className="mt-12 border-t hairline">
              {checklist.map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b hairline py-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
                  <dt className="font-display text-xl italic">{k}</dt>
                  <dd className="text-pearl/75">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-12 flex flex-wrap gap-3">
              <Button href={mailto('Supply partnership proposal', template)}>Propose by email</Button>
              <Button href={whatsappLink(template)} variant="quiet" target="_blank" rel="noreferrer">
                Propose on WhatsApp
              </Button>
            </div>
            <p className="caption mt-5 max-w-[52ch]">
              Both open a message with these headings filled in. WeChat details will be added once confirmed.
            </p>
          </div>
          <div className="aspect-[4/5] overflow-hidden rounded-[4px] lg:col-span-5 lg:col-start-8">
            <Photo image={images.catch} />
          </div>
        </div>
      </section>

      <section className="relative border-t hairline bg-deep/50 py-32 md:py-48">
        <div className="mx-auto max-w-[90rem] px-5 md:px-10">
          <RevealHeading className="max-w-[18ch] text-[clamp(2.3rem,4.8vw,4.9rem)]">
            Worldwide suppliers, worldwide buyers, one trading partner
          </RevealHeading>
          <div className="mt-20 grid gap-12 md:grid-cols-2 lg:w-[80%]">
            <p className="max-w-[48ch] text-lg text-pearl/80">
              FAMS GROUP is the only authorised supplier and point of contact for buyers on this website. Approved
              products are listed and sold through FAMS alone.
            </p>
            <p className="max-w-[48ch] text-lg text-pearl/80">
              Supply partners cannot publish their own listings, contact buyers through the site, or take orders and
              payments on it. Sending a proposal does not guarantee a listing, a purchase or a supply agreement.
            </p>
          </div>
          <p className="mt-20 text-pearl/60">
            Questions before you send a proposal? Write to{' '}
            <a
              className="text-pearl underline decoration-pearl/30 underline-offset-4 hover:decoration-pearl"
              href={mailto('Supply partnership question')}
            >
              {company.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  )
}
