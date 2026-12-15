import { useEffect, useRef, useState } from 'react'
import LightRays from '@/components/reactbits/LightRays'
import Particles from '@/components/reactbits/Particles'
import Noise from '@/components/reactbits/Noise'

// The water every page sits in: sunlight from the surface that fades as you
// descend, marine snow drifting down, and a fine film grain over it all.
export default function Atmosphere() {
  const rays = useRef(null)
  const [mobile] = useState(() => window.matchMedia('(max-width: 767px)').matches)

  useEffect(() => {
    const el = rays.current
    let frame = 0
    const update = () => {
      frame = 0
      const o = Math.max(0, 1 - window.scrollY / (window.innerHeight * 1.4))
      el.style.opacity = String(o)
      el.style.display = o === 0 ? 'none' : ''
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div aria-hidden="true">
      <div ref={rays} className="pointer-events-none fixed inset-0 -z-10">
        <LightRays
          raysOrigin="top-center"
          raysColor="#9fd8e0"
          raysSpeed={0.6}
          lightSpread={0.9}
          rayLength={1.6}
          rayDensity={1.4}
          raySharpness={0.25}
          glow={0.5}
          haze={0.35}
          intensity={0.85}
          fadeDistance={1.1}
          followMouse={false}
          cursorShadow={false}
          clickPulse={false}
          distortion={0.08}
        />
      </div>
      <div className="pointer-events-none fixed inset-0 -z-10">
        <Particles
          particleCount={mobile ? 70 : 160}
          particleSpread={12}
          speed={0.05}
          particleColors={['#eaf2f2', '#9fd8e0', '#cfe6ea']}
          moveParticlesOnHover={false}
          alphaParticles
          particleBaseSize={mobile ? 60 : 70}
          sizeRandomness={1.2}
          cameraDistance={22}
          disableRotation
          glow={0.35}
          twinkle={0.15}
          depthOfField={0.6}
          drift="down"
          driftSpeed={0.35}
          clickBurst={false}
          opacity={0.55}
        />
      </div>
      <Noise fixed opacity={0.06} fps={12} contrast={0.5} zIndex={70} />
    </div>
  )
}
