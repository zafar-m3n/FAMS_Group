import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const QuoteContext = createContext(null)
const KEY = 'fams-enquiry'

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {}
  } catch {
    return {}
  }
}

// The enquiry list: product id -> { quantity, unit }. Kept in localStorage so a
// buyer can browse several pages before sending one enquiry.
export function QuoteProvider({ children }) {
  const [items, setItems] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items))
    } catch {
      /* storage unavailable: the list still works for this visit */
    }
  }, [items])

  const value = useMemo(
    () => ({
      items,
      count: Object.keys(items).length,
      has: (id) => id in items,
      add: (id) => setItems((s) => (id in s ? s : { ...s, [id]: { quantity: '', unit: 'kg' } })),
      remove: (id) =>
        setItems((s) => {
          const next = { ...s }
          delete next[id]
          return next
        }),
      update: (id, patch) => setItems((s) => ({ ...s, [id]: { ...s[id], ...patch } })),
      clear: () => setItems({}),
    }),
    [items],
  )

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>
}

export const useQuote = () => useContext(QuoteContext)
