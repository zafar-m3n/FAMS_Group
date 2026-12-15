import { useEffect } from 'react'

// Opening block for inner pages: a label, the page title, and a short intro.
export default function PageHero({ title, kicker, children, aside }) {
  useEffect(() => {
    document.title = `${title} | FAMS GROUP`
  }, [title])

  return (
    <section className="border-b-4 border-navy">
      <div className="mx-auto grid max-w-[88rem] gap-8 px-5 pt-16 pb-14 md:px-8 md:pt-24 md:pb-20 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          {kicker && <p className="label text-signal">{kicker}</p>}
          <h1 className="mt-4 text-[clamp(2.4rem,5.4vw,4.6rem)]">{title}</h1>
        </div>
        <div className="max-w-[52ch] text-[1.1rem] lg:col-span-4 lg:col-start-9">
          {children}
          {aside}
        </div>
      </div>
    </section>
  )
}
