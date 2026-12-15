import { useEffect } from 'react'
import RevealHeading from '@/components/ui/RevealHeading'

// Opening scene for inner pages: lit from the surface by the shared light rays.
export default function PageHero({ title, kicker, children, aside }) {
  useEffect(() => {
    document.title = `${title} | FAMS GROUP`
    return () => {
      document.title = 'FAMS GROUP | Seafood sourcing from the Maldives to any port'
    }
  }, [title])

  return (
    <section className="relative flex min-h-[78svh] items-end pt-36 pb-16 md:pb-24">
      <div className="mx-auto grid w-full max-w-[90rem] gap-12 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {kicker && <p className="caption mb-6">{kicker}</p>}
          <RevealHeading as="h1" onLoad delay={0.15} className="text-[clamp(2.8rem,7vw,7rem)]">
            {title}
          </RevealHeading>
        </div>
        {(children || aside) && (
          <div className="self-end lg:col-span-4">
            {children && <div className="max-w-[44ch] text-lg text-pearl/75">{children}</div>}
            {aside}
          </div>
        )}
      </div>
    </section>
  )
}
