import mark from '@/assets/brand/lojayn-mark.webp'
import markReverse from '@/assets/brand/lojayn-mark-reverse.webp'
import wordmark from '@/assets/brand/lojayn-wordmark.webp'
import wordmarkReverse from '@/assets/brand/lojayn-wordmark-reverse.webp'
import full from '@/assets/brand/lojayn-logo.webp'
import fullReverse from '@/assets/brand/lojayn-logo-reverse.webp'

// Header lockup: the globe, the LOJAYN wordmark, and the descriptor set in
// type so it stays sharp at small sizes. The logo always reads left to right.
export function LogoLockup({ tone = 'light', className = '' }) {
  const dark = tone === 'dark'
  return (
    <span dir="ltr" className={`flex items-center gap-2 sm:gap-2.5 ${className}`}>
      <img src={dark ? markReverse : mark} alt="" width="315" height="160" className="h-8 w-auto sm:h-9 md:h-10" />
      <span className="flex flex-col items-start gap-1">
        <img src={dark ? wordmarkReverse : wordmark} alt="Lojayn" width="495" height="96" className="h-[1.15rem] w-auto md:h-[1.3rem]" />
        <span
          className={`text-[0.58rem] leading-none font-semibold tracking-[0.12em] whitespace-nowrap sm:tracking-[0.2em] md:text-[0.62rem] ${
            dark ? 'text-goldlight' : 'text-navy'
          }`}
          style={{ fontStretch: '100%' }}
        >
          GLOBAL SEAFOOD TRADING
        </span>
      </span>
    </span>
  )
}

// The full stacked logo, for larger placements.
export function LogoFull({ tone = 'light', className = '' }) {
  return (
    <img
      src={tone === 'dark' ? fullReverse : full}
      alt="Lojayn Global Seafood Trading"
      width="751"
      height="360"
      className={`h-auto ${className}`}
    />
  )
}
