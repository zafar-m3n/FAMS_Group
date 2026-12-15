import { lazy, Suspense, useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import SmoothScroll, { useLenis } from '@/components/layout/SmoothScroll'

// Decorative WebGL layer, loaded after the page itself.
const Atmosphere = lazy(() => import('@/components/layout/Atmosphere'))

function RouteScroll() {
  const { pathname, hash } = useLocation()
  const lenis = useLenis()
  const lastPath = useRef(pathname)

  useEffect(() => {
    // Same page, new anchor: glide there. New page: start at the top instantly.
    const samePage = lastPath.current === pathname
    lastPath.current = pathname
    // Wait a frame so lazy pages have laid out before measuring.
    const id = requestAnimationFrame(() => {
      const target = hash && document.getElementById(hash.slice(1))
      if (lenis) lenis.scrollTo(target || 0, { immediate: !(samePage && target), offset: target ? -80 : 0 })
      else if (target) target.scrollIntoView()
      else window.scrollTo(0, 0)
      ScrollTrigger.refresh()
    })
    return () => cancelAnimationFrame(id)
  }, [pathname, hash, lenis])

  return null
}

export default function Layout() {
  return (
    <SmoothScroll>
      <RouteScroll />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:rounded-full focus:bg-pearl focus:px-4 focus:py-2 focus:text-abyss"
      >
        Skip to content
      </a>
      <Suspense fallback={null}>
        <Atmosphere />
      </Suspense>
      <Header />
      <main id="main" className="relative">
        <Outlet />
      </main>
      <Footer />
    </SmoothScroll>
  )
}
