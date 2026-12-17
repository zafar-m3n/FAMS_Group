import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import SmoothScroll, { useLenis } from '@/components/layout/SmoothScroll'
import { useT } from '@/i18n'

function RouteScroll() {
  const { pathname, hash } = useLocation()
  const lenis = useLenis()
  const lastPath = useRef(pathname)

  useEffect(() => {
    // Same page, new anchor: glide there. New page: start at the top.
    const samePage = lastPath.current === pathname
    lastPath.current = pathname
    // Lazy pages may not have rendered yet: look for the anchor for up to a second.
    let id
    let tries = 0
    const go = () => {
      const target = hash && document.getElementById(hash.slice(1))
      if (hash && !target && tries++ < 60) {
        id = requestAnimationFrame(go)
        return
      }
      // Re-measure first: Lenis still holds the previous page's height.
      lenis?.resize()
      if (lenis) lenis.scrollTo(target || 0, { immediate: !(samePage && target), force: true })
      else if (target) window.scrollTo(0, target.getBoundingClientRect().top + window.scrollY - 72)
      else window.scrollTo(0, 0)
    }
    id = requestAnimationFrame(go)
    return () => cancelAnimationFrame(id)
  }, [pathname, hash, lenis])

  return null
}

export default function Layout() {
  const t = useT()
  return (
    <SmoothScroll>
      <RouteScroll />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[80] focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        {t('nav.skip')}
      </a>
      <Header />
      <main id="main" className="pt-[4.5rem]">
        <Outlet />
      </main>
      <Footer />
    </SmoothScroll>
  )
}
