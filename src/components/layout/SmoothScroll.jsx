import { createContext, useContext, useEffect, useState } from 'react'
import Lenis from 'lenis'

const LenisContext = createContext(null)
export const useLenis = () => useContext(LenisContext)

// Light, steady smooth scrolling. Off for people who ask for reduced motion.
export default function SmoothScroll({ children }) {
  const [lenis, setLenis] = useState(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const instance = new Lenis({
      duration: 0.9,
      autoRaf: true,
      // Let menus and lists with their own scrollbars scroll themselves.
      prevent: (node) => !!node.closest?.('[role="listbox"], [data-lenis-prevent]'),
    })
    setLenis(instance)
    if (import.meta.env.DEV) window.__lenis = instance
    return () => {
      instance.destroy()
      setLenis(null)
    }
  }, [])

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
}
