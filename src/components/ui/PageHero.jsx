import { useEffect } from 'react'
import RouteMap from '@/components/ui/RouteMap'
import { company } from '@/data/company'

// Opening block for inner pages: deep navy, with the trade-lane map faintly behind.
export default function PageHero({ title, kicker, docTitle, children }) {
  useEffect(() => {
    document.title = `${docTitle || title} | ${company.fullName}`
  }, [title, docTitle])

  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <RouteMap
        className="pointer-events-none absolute top-1/2 end-[-14%] w-[90%] max-w-none -translate-y-1/2 text-white opacity-30 md:end-[-8%] md:w-[58%]"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-[88rem] gap-6 px-5 pt-12 pb-12 md:px-8 md:pt-20 md:pb-20 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div className="lg:col-span-7">
          {kicker && <p className="label text-goldlight">{kicker}</p>}
          <h1 className="mt-4 text-[clamp(2.1rem,4.6vw,4rem)]">{title}</h1>
        </div>
        {children && (
          <div className="max-w-[52ch] text-[1.08rem] text-white/80 lg:col-span-4 lg:col-start-9">{children}</div>
        )}
      </div>
    </section>
  )
}
