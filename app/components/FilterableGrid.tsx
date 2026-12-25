'use client'

import { Fragment, useState, type ReactNode } from 'react'

type Item = { key: string; text: string; type?: string; card: ReactNode }

// Χωρίς τόνους και κεφαλαία, ώστε το «Ζοτα» να βρίσκει το «Ζότα».
function normalize(text: string) {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
}

const field =
  'min-h-12 w-full rounded border border-[#4a5a78] bg-raised px-4 text-[17px] text-chalk placeholder:text-muted sm:w-auto'

export default function FilterableGrid({
  items,
  searchLabel,
  types,
  className,
}: {
  items: Item[]
  searchLabel: string
  types?: { value: string; label: string }[]
  className: string
}) {
  const [search, setSearch] = useState('')
  const [type, setType] = useState('')

  const term = normalize(search.trim())
  const visible = items.filter(
    (item) => normalize(item.text).includes(term) && (!type || item.type === type),
  )

  return (
    <>
      <div className="mb-10 flex flex-col gap-3 sm:flex-row">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={searchLabel}
          aria-label={searchLabel}
          className={`${field} sm:min-w-80`}
        />
        {types && (
          <select
            value={type}
            onChange={(event) => setType(event.target.value)}
            aria-label="Είδος ανάλυσης"
            className={field}
          >
            <option value="">Όλα τα είδη</option>
            {types.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        )}
      </div>

      <p role="status" className={visible.length ? 'sr-only' : 'text-soft'}>
        {visible.length ? `Αποτελέσματα: ${visible.length}` : 'Δεν βρέθηκε κάτι. Δοκίμασε άλλο όνομα ή ομάδα.'}
      </p>
      <ul className={className}>
        {visible.map((item) => (
          <Fragment key={item.key}>{item.card}</Fragment>
        ))}
      </ul>
    </>
  )
}
