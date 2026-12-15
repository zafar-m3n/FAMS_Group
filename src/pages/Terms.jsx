import PageHero from '@/components/ui/PageHero'
import { company } from '@/data/company'

const policy = [
  'FAMS GROUP arranges international seafood sourcing and supply from any country to any country, subject to product availability in the country of origin and to applicable local and international law.',
  'Every enquiry is assessed on its own: species, specifications, quantity, origin, destination, export and import rules, and logistics.',
  'Prices, payment terms, shipping arrangements, delivery schedules and all other commercial conditions are negotiated directly between the customer and FAMS GROUP.',
  'Business goes ahead only once both parties agree and every applicable legal and regulatory requirement is met.',
  'FAMS GROUP is the only commercial point of contact for enquiries, negotiations, quotations, orders and payments, through our official email, WhatsApp and WeChat channels.',
  'Goods can move directly from the country of origin to the destination without passing through the Maldives.',
]

const payment = [
  ['Bank transfer (TT)', 'International telegraphic transfer to the official FAMS GROUP company bank account.'],
  ['USDT (Tether)', 'Payment to a designated company wallet, where the law allows it. Confirm the wallet address and blockchain network with us before sending funds.'],
  ['Schedule', 'Currency, deposit and balance terms are agreed with each customer and set out in the proforma invoice or sales agreement.'],
  ['Payment details', 'Bank account and wallet details are only ever shared through verified FAMS GROUP communications. If you receive payment instructions any other way, contact us before paying.'],
]

const sections = [
  { id: 'trading', title: 'Supply and trading policy' },
  { id: 'payment', title: 'Payment' },
  { id: 'enquiries', title: 'Enquiries and privacy' },
  { id: 'marine-compliance', title: 'Marine speciality products' },
]

const link = 'text-pearl underline decoration-pearl/30 underline-offset-4 hover:decoration-pearl'

function Block({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-28 border-t hairline py-16 md:py-20">
      <h2 className="text-[clamp(2.2rem,3.8vw,3.6rem)]">{title}</h2>
      <div className="mt-8 max-w-[66ch] space-y-5 text-pearl/80">{children}</div>
    </section>
  )
}

export default function Terms() {
  return (
    <>
      <PageHero title="Terms of trade" kicker="Terms and payment">
        <p>How FAMS GROUP trades, how payment works, and what we can and cannot supply.</p>
      </PageHero>

      <div className="relative pb-32">
        <div className="mx-auto grid max-w-[90rem] gap-12 px-5 md:px-10 lg:grid-cols-12">
          <nav aria-label="On this page" className="hidden lg:col-span-3 lg:block">
            <ul className="sticky top-28 space-y-3 border-t hairline pt-6">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-[0.9rem] text-pearl/55 transition-colors hover:text-pearl">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-8 lg:col-start-5">
            <Block id="trading" title="Supply and trading policy">
              <ol className="space-y-5">
                {policy.map((p, i) => (
                  <li key={p} className="grid grid-cols-[2.5rem_1fr]">
                    <span className="font-display text-lg text-lagoon italic tabular-nums">{i + 1}</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ol>
            </Block>

            <Block id="payment" title="Payment">
              <dl className="border-t hairline">
                {payment.map(([k, v]) => (
                  <div key={k} className="grid gap-1 border-b hairline py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                    <dt className="font-display text-xl">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <p>All transactions are subject to the applicable compliance requirements.</p>
            </Block>

            <Block id="enquiries" title="Enquiries and privacy">
              <p>
                Listings on this website are sourcing enquiries, not confirmed stock. An enquiry is not an order and is
                not binding on either side until FAMS GROUP and the customer agree terms in writing.
              </p>
              <p>
                Nothing you type into the quote form is stored on this website. When you send an enquiry by email or
                WhatsApp, FAMS GROUP keeps your business contact details and requirements to reply and manage your
                enquiry. For privacy requests, write to{' '}
                <a className={link} href={`mailto:${company.email}`}>
                  {company.email}
                </a>
                .
              </p>
            </Block>

            <Block id="marine-compliance" title="Marine speciality products">
              <p>
                Ambergris is a non-food marine product. FAMS GROUP does not offer it for sale or quotation while the
                legal origin, possession, export, import and transit requirements remain unverified. No availability or
                trade eligibility is implied.
              </p>
              <p>
                Rules differ by country. The United States, for example, prohibits collecting, keeping and selling
                ambergris, and Australia does not grant commercial export permits for it. See the{' '}
                <a className={link} href="https://www.fisheries.noaa.gov/national/permits/protected-species-parts" target="_blank" rel="noreferrer">
                  U.S. NOAA guidance
                </a>{' '}
                and the{' '}
                <a
                  className={link}
                  href="https://www.dcceew.gov.au/environment/marine/marine-species/cetaceans/ambergris"
                  target="_blank"
                  rel="noreferrer"
                >
                  Australian guidance
                </a>
                .
              </p>
              <p>
                Sea cucumber and other regulated species are supplied only with lawful origin and the permits they
                require, including CITES where applicable.
              </p>
            </Block>

            <p className="caption border-t hairline pt-8">
              {company.legalName}, {company.headOffice}. Registration {company.registration}.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
