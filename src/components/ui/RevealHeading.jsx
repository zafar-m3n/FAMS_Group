import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)

// A heading whose lines rise out of a mask, like a title card. Plays on load
// for page titles, or when scrolled into view for section headings.
export default function RevealHeading({ as: Tag = 'h2', children, className = '', onLoad = false, delay = 0 }) {
  const ref = useRef(null)

  useGSAP(
    () => {
      const el = ref.current
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      let split
      gsap.set(el, { autoAlpha: 0 })
      document.fonts.ready.then(() => {
        if (!el.isConnected) return
        gsap.set(el, { autoAlpha: 1 })
        split = SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          linesClass: 'pt-[0.08em] pb-[0.2em]',
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 115,
              duration: 1.4,
              ease: 'expo.out',
              stagger: 0.09,
              delay,
              scrollTrigger: onLoad ? undefined : { trigger: el, start: 'top 88%', once: true },
            }),
        })
      })
      return () => split?.revert()
    },
    { scope: ref },
  )

  return (
    <Tag ref={ref} className={`reveal ${className}`}>
      {children}
    </Tag>
  )
}
