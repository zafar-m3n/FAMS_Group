import { Link } from 'react-router-dom'

const base =
  'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-[0.95rem] font-medium tracking-[0.01em] transition-[color,background-color,border-color,transform] duration-500 ease-[var(--ease-tide)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50'

const styles = {
  primary: 'bg-pearl text-abyss hover:bg-lagoon',
  quiet: 'border border-pearl/30 text-pearl hover:border-pearl/80 hover:bg-pearl/[0.06]',
  kelp: 'bg-kelp text-white hover:bg-[#23b571]',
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
