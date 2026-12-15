import { useEffect } from 'react'
import RouteMap from '@/components/ui/RouteMap'

// Opening block for inner pages: navy, with the world map faintly behind.
export default function PageHero({ title, kicker, children }) {
  useEffect(() => {
    document.title = `${title} | FAMS GROUP`
  }, [title])

  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <RouteMap
        className="pointer-events-none absolute top-1/2 right-[-12%] w-[85%] max-w-none -translate-y-1/2 text-white opacity-35 md:right-[-8%] md:w-[58%]"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-[88rem] gap-8 px-5 pt-14 pb-14 md:px-8 md:pt-20 md:pb-20 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          {kicker && <p className="label text-flag">{kicker}</p>}
          <h1 className="mt-4 text-[clamp(2.3rem,4.8vw,4.2rem)]">{title}</h1>
        </div>
        <div className="max-w-[52ch] text-[1.08rem] text-white/80 lg:col-span-4 lg:col-start-9 [&_.text-slate]:text-white/80">
          {children}
        </div>
      </div>
    </section>
  )
}
