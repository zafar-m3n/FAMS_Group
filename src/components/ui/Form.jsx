import { cloneElement, isValidElement, useId } from 'react'
import ReactSelect from 'react-select'
import { useI18n } from '@/i18n'

// One look for every control on the site. Light controls sit on the page;
// dark ones sit on navy panels such as the route picker.
const tones = {
  light: {
    box: 'border-ink/20 bg-white text-ink hover:border-ink/40',
    focus: 'border-ocean shadow-[0_0_0_4px_rgba(31,86,168,0.16)]',
    placeholder: 'text-slate/70',
    menu: 'bg-white text-ink shadow-[0_18px_40px_-12px_rgba(11,31,58,0.35)] ring-1 ring-ink/10',
    option: 'text-ink',
    optionFocus: 'bg-mist',
    optionSelected: 'bg-navy text-white',
    icon: 'text-slate',
  },
  dark: {
    box: 'border-white/25 bg-white/[0.06] text-white hover:border-white/45',
    focus: 'border-gold shadow-[0_0_0_4px_rgba(220,162,27,0.22)]',
    placeholder: 'text-white/55',
    menu: 'bg-white text-ink shadow-[0_18px_40px_-12px_rgba(0,0,0,0.6)]',
    option: 'text-ink',
    optionFocus: 'bg-mist',
    optionSelected: 'bg-navy text-white',
    icon: 'text-white/70',
  },
}

const base = 'w-full rounded-[4px] border-[1.5px] text-[1rem] outline-none transition-[border-color,box-shadow] duration-150'

// Tailwind needs whole class names in the source, so the focus styles are spelled out here.
const focusRing = {
  light: 'focus:border-ocean focus:shadow-[0_0_0_4px_rgba(31,86,168,0.16)] placeholder:text-slate/70',
  dark: 'focus:border-gold focus:shadow-[0_0_0_4px_rgba(220,162,27,0.22)] placeholder:text-white/55',
}

export const inputClass = (tone = 'light', extra = '') =>
  `${base} h-12 px-4 ${tones[tone].box} ${focusRing[tone]} ${extra}`

// Label, control, an optional hint and an optional error. The control gets
// the id for the label, and is marked invalid while there is an error.
export function Field({ label, required, hint, error, wide, tone = 'light', className = '', children }) {
  const id = useId()
  const errId = `${id}-err`
  const child = isValidElement(children)
    ? cloneElement(children, {
        id,
        inputId: id,
        ...(error ? { 'aria-invalid': true, 'aria-describedby': errId, invalid: true } : {}),
      })
    : children
  return (
    <div className={`${wide ? 'md:col-span-2' : ''} ${className}`}>
      <label htmlFor={id} className={`label mb-2 block !text-[0.92rem] ${tone === 'dark' ? 'text-white/70' : 'text-ink'}`}>
        {label}
        {required && (
          <span className="text-danger" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>
      {child}
      {hint && !error && <p className={`mt-1.5 text-[0.85rem] ${tone === 'dark' ? 'text-white/55' : 'text-slate'}`}>{hint}</p>}
      {error && (
        <p id={errId} className="mt-1.5 flex items-center gap-1.5 text-[0.88rem] font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  )
}

const bad = '!border-danger'

export function Input({ tone = 'light', className = '', inputId, invalid, ...rest }) {
  return <input className={inputClass(tone, `${invalid ? bad : ''} ${className}`)} {...rest} />
}

export function TextArea({ tone = 'light', className = '', inputId, invalid, ...rest }) {
  return (
    <textarea
      className={inputClass(tone, `!h-auto min-h-32 resize-y py-3 leading-relaxed ${invalid ? bad : ''} ${className}`)}
      {...rest}
    />
  )
}

// The look shared by every react-select on the site.
export const selectClassNames = (tone = 'light', invalid = false) => {
  const t = tones[tone]
  return {
    control: ({ isFocused }) => `${base} cursor-pointer px-4 ${t.box} ${isFocused ? t.focus : ''} ${invalid ? bad : ''}`,
    valueContainer: () => 'gap-1 py-1',
    placeholder: () => t.placeholder,
    input: () => '[&_input]:!text-inherit',
    indicatorsContainer: () => `gap-1 ${t.icon}`,
    indicatorSeparator: () => 'hidden',
    clearIndicator: () => 'cursor-pointer rounded-[3px] p-0.5 hover:text-danger',
    dropdownIndicator: ({ selectProps }) => `transition-transform duration-200 ${selectProps.menuIsOpen ? 'rotate-180' : ''}`,
    menu: () => `mt-2 overflow-hidden rounded-[4px] py-1.5 ${t.menu} z-50`,
    menuList: () => 'max-h-72',
    option: ({ isFocused, isSelected }) =>
      `cursor-pointer px-4 py-2.5 text-[0.98rem] ${t.option} ${isSelected ? t.optionSelected : isFocused ? t.optionFocus : ''}`,
    noOptionsMessage: () => 'px-4 py-3 text-slate',
  }
}

// Searchable dropdown built on react-select. Takes and returns plain values.
export function Dropdown({
  options,
  value,
  onChange,
  placeholder,
  tone = 'light',
  required,
  searchable,
  clearable,
  id,
  inputId,
  'aria-label': ariaLabel,
  'aria-describedby': describedBy,
  invalid,
  className = '',
  formatOptionLabel,
  filterOption,
}) {
  const { t: tr, dir } = useI18n()
  const opts = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o))
  const selected = opts.find((o) => o.value === value) || null

  return (
    <ReactSelect
      inputId={inputId || id}
      aria-label={ariaLabel}
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy}
      className={className}
      formatOptionLabel={formatOptionLabel}
      filterOption={filterOption}
      options={opts}
      value={selected}
      onChange={(o) => onChange(o ? o.value : '')}
      placeholder={placeholder ?? tr('form.select')}
      isRtl={dir === 'rtl'}
      isSearchable={searchable ?? opts.length > 8}
      required={required}
      isClearable={clearable}
      unstyled
      styles={{ control: (b) => ({ ...b, minHeight: 48 }) }}
      menuPlacement="auto"
      noOptionsMessage={() => tr('form.noMatches')}
      classNames={selectClassNames(tone, invalid)}
    />
  )
}
