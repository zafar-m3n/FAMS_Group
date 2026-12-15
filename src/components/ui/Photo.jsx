// A responsive photo that fills its frame. `sizes` tells the browser how wide
// the frame is so it can pick the right file; the tone colours the frame
// while the image loads.
export default function Photo({ image, className = '', eager = false, tone = 'light', sizes = '(min-width: 1024px) 50vw, 100vw' }) {
  return (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={sizes}
      alt={image.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      style={{ objectPosition: image.position }}
      className={`h-full w-full object-cover ${tone === 'dark' ? 'bg-deepnavy' : 'bg-mist'} ${className}`}
    />
  )
}
