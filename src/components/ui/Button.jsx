import { Link } from 'react-router-dom'

const base =
  'label inline-flex items-center justify-center gap-2.5 rounded-[3px] px-6 py-3.5 !text-[1.02rem] transition-colors duration-200 active:translate-y-px disabled:pointer-events-none disabled:opacity-50'

const styles = {
  primary: 'bg-navy text-white hover:bg-deepnavy',
  signal: 'bg-signal text-white hover:bg-[#a91d29]',
  outline: 'border-2 border-ink text-ink hover:bg-ink hover:text-white',
  light: 'bg-white text-ink hover:bg-flag',
  ghost: 'border-2 border-white/60 text-white hover:border-white hover:bg-white/10',
}

export default function Button({ to, href, variant = 'primary', className = '', children, ...rest }) {
  const cls = `${base} ${styles[variant]} ${className}`
  if (to)
    return (
      <Link to={to} className={cls} {...rest}>
        {children}
      </Link>
    )
  if (href)
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    )
  return (
    <button type="button" className={cls} {...rest}>
      {children}
    </button>
  )
}
