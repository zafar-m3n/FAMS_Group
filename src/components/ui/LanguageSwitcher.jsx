import { useEffect, useId, useRef, useState } from 'react'
import { Icon } from '@iconify/react'
import { LANGUAGES, useI18n } from '@/i18n'

// Globe button with the current language; opens a short list of languages,
// each written in its own script.
export default function LanguageSwitcher({ tone = 'light', align = 'end', className = '' }) {
  const { lang, setLang, t } = useI18n()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const listId = useId()
  const current = LANGUAGES.find((l) => l.code === lang)

  useEffect(() => {
    if (!open) return
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const dark = tone === 'dark'

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${t('nav.language')}: ${current.name}`}
        className={`label inline-flex h-10 min-w-10 items-center justify-center gap-1.5 rounded-[3px] px-2 sm:px-2.5 !text-[0.95rem] transition-colors ${
          dark ? 'text-white hover:bg-white/10' : 'text-ink hover:bg-mist'
        }`}
      >
        <Icon icon="ph:globe-simple-bold" width="20" aria-hidden="true" />
        <span className="hidden min-w-[1.4em] text-center sm:inline">{current.short}</span>
        <Icon icon="ph:caret-down-bold" width="12" className={`hidden transition-transform sm:block ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      {open && (
        <ul
          id={listId}
          className={`drop-in absolute top-full z-[60] mt-2 w-48 overflow-hidden rounded-[4px] bg-white py-1.5 text-ink shadow-[0_18px_40px_-12px_rgba(3,27,66,0.4)] ring-1 ring-ink/10 ${
            align === 'end' ? 'end-0' : 'start-0'
          }`}
        >
          {LANGUAGES.map((l) => (
            <li key={l.code}>
              <button
                type="button"
                lang={l.code === 'zh' ? 'zh-Hans' : l.code}
                dir={l.dir || 'ltr'}
                onClick={() => {
                  setLang(l.code)
                  setOpen(false)
                }}
                aria-current={l.code === lang}
                className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-start text-[1rem] hover:bg-mist ${
                  l.code === lang ? 'font-bold text-navy' : ''
                }`}
              >
                {l.name}
                {l.code === lang && <Icon icon="ph:check-bold" width="16" className="text-gold" aria-hidden="true" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
