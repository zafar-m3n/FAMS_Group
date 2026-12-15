import PageHero from '@/components/ui/PageHero'
import Photo from '@/components/ui/Photo'
import Button from '@/components/ui/Button'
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
        <p className="text-slate">
          Fishermen, farms, processors, wholesalers and exporters anywhere in the world can propose their products for
          the FAMS GROUP catalogue. We review every offer on quality, legality, availability and terms.
        </p>
      </PageHero>

      <section>
        <div className="mx-auto grid max-w-[88rem] gap-14 px-5 py-20 md:px-8 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-[clamp(1.8rem,3vw,2.6rem)]">What to send us</h2>
            <dl className="mt-8 border-t-2 border-ink">
              {checklist.map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b rule py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <dt className="label text-navy">{k}</dt>
                  <dd className="text-slate">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={mailto('Supply partnership proposal', template)}>Propose by email</Button>
              <Button href={whatsappLink(template)} variant="outline" target="_blank" rel="noreferrer">
                Propose on WhatsApp
              </Button>
            </div>
            <p className="mt-4 max-w-[52ch] text-[0.9rem] text-slate">
              Both open a message with these headings filled in. WeChat details will be added once confirmed.
            </p>
          </div>
          <div className="aspect-[4/5] overflow-hidden rounded-[3px] lg:col-span-5 lg:col-start-8">
            <Photo image={images.catch} sizes="(min-width: 1024px) 42vw, 100vw" />
          </div>
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="mx-auto max-w-[88rem] px-5 py-20 md:px-8 md:py-24">
          <h2 className="max-w-[24ch] text-[clamp(1.9rem,3.4vw,3rem)]">
            Worldwide suppliers, worldwide buyers, one trading partner
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-2 lg:w-[80%]">
            <p className="max-w-[50ch] border-t-2 border-flag pt-5 text-[1.05rem] text-white/85">
              FAMS GROUP is the only authorised supplier and point of contact for buyers on this website. Approved
              products are listed and sold through FAMS alone.
            </p>
            <p className="max-w-[50ch] border-t-2 border-white pt-5 text-[1.05rem] text-white/85">
              Supply partners cannot publish their own listings, contact buyers through the site, or take orders and
              payments on it. Sending a proposal does not guarantee a listing, a purchase or a supply agreement.
            </p>
          </div>
          <p className="mt-12 text-white/70">
            Questions before you send a proposal? Write to{' '}
            <a className="text-white underline underline-offset-4 hover:text-flag" href={mailto('Supply partnership question')}>
              {company.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  )
}
