import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import SmoothScroll, { useLenis } from '@/components/layout/SmoothScroll'

function RouteScroll() {
  const { pathname, hash } = useLocation()
  const lenis = useLenis()
  const lastPath = useRef(pathname)

  useEffect(() => {
    // Same page, new anchor: glide there. New page: start at the top.
    const samePage = lastPath.current === pathname
    lastPath.current = pathname
    // Wait a frame so lazy pages have laid out before measuring.
    const id = requestAnimationFrame(() => {
      const target = hash && document.getElementById(hash.slice(1))
      if (lenis) lenis.scrollTo(target || 0, { immediate: !(samePage && target), offset: target ? -72 : 0 })
      else if (target) target.scrollIntoView()
      else window.scrollTo(0, 0)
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
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="pt-[4.5rem]">
        <Outlet />
      </main>
      <Footer />
    </SmoothScroll>
  )
}
