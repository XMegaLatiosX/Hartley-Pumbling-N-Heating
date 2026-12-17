import { useState } from 'react'
import { SITE } from '../site'

// "Do you cover me?" — type the start of a postcode, get an honest answer.
export function checkPostcode(raw) {
  const pc = raw.toUpperCase().replace(/\s+/g, ' ').trim()
  const m = pc.match(/^([A-Z]{1,2})(\d{1,2})/)
  if (!m) return null
  const area = SITE.coverage.find((c) => c.prefix === m[1])
  const district = m[1] + m[2]
  if (!area) return { ok: false, district }
  return { ok: true, district, ...area }
}

export default function Postcode({ value, onChange, dark = false }) {
  const [touched, setTouched] = useState(false)
  const r = value.trim().length >= 3 ? checkPostcode(value) : null

  return (
    <div>
      <label htmlFor="pc" className={`text-sm font-semibold ${dark ? 'text-paper/80' : 'text-muted'}`}>
        Do you cover my area?
      </label>
      <div className="mt-1.5 flex gap-2">
        <input
          id="pc"
          value={value}
          onChange={(e) => { onChange(e.target.value); setTouched(true) }}
          placeholder="Postcode, e.g. LS6 2AB"
          autoComplete="postal-code"
          inputMode="text"
          maxLength={8}
          className="w-full rounded-lg border border-line bg-card px-4 py-3 text-lg font-semibold uppercase tracking-wide text-ink placeholder:normal-case placeholder:font-normal placeholder:tracking-normal placeholder:text-muted/70 focus:outline-none focus:border-ink"
        />
      </div>
      <p className={`mt-2 min-h-[1.5rem] text-[15px] font-semibold ${dark ? 'text-paper' : 'text-ink'}`} aria-live="polite">
        {r && r.ok && (
          <span className="anim-rise inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#3dc878]" aria-hidden="true" />
            Yes, we cover {r.district}, {r.eta}.
          </span>
        )}
        {r && !r.ok && (
          <span className="anim-rise">{r.district} is a bit far for us, but ring anyway and we will point you to someone good.</span>
        )}
        {!r && touched && value.trim().length >= 3 && <span className="opacity-70">Just the first part is fine, like LS6.</span>}
      </p>
    </div>
  )
}
