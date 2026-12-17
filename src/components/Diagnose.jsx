import { useEffect, useRef } from 'react'
import { SITE } from '../site'
import BoilerPanel from './BoilerPanel'

// "What's it doing?" — the homeowner taps the symptom, gets a first thing to try,
// how urgent it is, and a WhatsApp message already written for them.
export const PROBLEMS = [
  {
    id: 'heat',
    label: 'No heating or hot water',
    urgency: 'today',
    tryFirst: 'Look at the pressure gauge on the boiler. Under 1 bar? It needs topping up. Freezing outside? The plastic pipe out the back (the condensate) may be frozen: pour warm, not boiling, water over it.',
    fix: 'Boiler repair from £95',
  },
  {
    id: 'leak',
    label: 'Water leaking',
    urgency: 'now',
    tryFirst: 'Turn off the stop tap, usually under the kitchen sink, clockwise until it stops. If water is near lights or sockets, switch off the electrics at the fuse box.',
    fix: 'Emergency leaks from £85',
  },
  {
    id: 'code',
    label: 'Boiler showing a code',
    urgency: 'today',
    tryFirst: 'Write the code down (things like F28, E119 or L2) and send us a photo of the display. Do not keep pressing reset, most boilers lock out after a few tries.',
    fix: 'Boiler repair from £95',
  },
  {
    id: 'rads',
    label: 'Radiators not warming',
    urgency: 'this week',
    tryFirst: 'Cold at the top? Bleed them with a radiator key until water comes out. Cold at the bottom, or the whole house slow to warm? That is usually sludge, and a power flush sorts it.',
    fix: 'Power flush from £350',
  },
  {
    id: 'drip',
    label: 'Dripping tap or running loo',
    urgency: 'when it suits',
    tryFirst: 'Nothing urgent. Pop a towel down and turn the little isolation valve under the tap or behind the toilet a quarter turn to stop it running.',
    fix: 'Small jobs from £65',
  },
  {
    id: 'gas',
    label: 'I can smell gas',
    urgency: 'gas',
    tryFirst: 'Do not use switches or flames. Open doors and windows, turn off the gas at the meter if you can, get everyone out and ring the National Gas Emergency line on 0800 111 999 first. Call us once they have made it safe.',
    fix: null,
  },
]

const URGENCY = {
  now: { text: 'Urgent: we come out now, 24/7', cls: 'bg-alarm text-white' },
  today: { text: 'We aim to be there today', cls: 'bg-brass text-ink' },
  'this week': { text: 'Book in this week', cls: 'bg-water text-white' },
  'when it suits': { text: 'Book whenever suits you', cls: 'bg-line text-ink' },
  gas: { text: 'Call 0800 111 999 first', cls: 'bg-alarm text-white' },
}

export default function Diagnose({ postcode, pick, setPick }) {
  const p = PROBLEMS.find((x) => x.id === pick)
  const out = useRef(null)
  // On phones the answer sits under the buttons, so bring it into view
  useEffect(() => {
    if (pick && window.innerWidth < 1024) out.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [pick])
  const msg = p
    ? `Hi Hartley, ${p.label.toLowerCase()}.${postcode ? ` I'm in ${postcode}.` : ''} Can you help?`
    : ''

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:gap-10">
      <div>
        <ul className="grid grid-cols-2 gap-2.5" role="list">
          {PROBLEMS.map((x) => {
            const on = x.id === pick
            return (
              <li key={x.id}>
                <button
                  type="button"
                  onClick={() => setPick(x.id)}
                  aria-pressed={on}
                  className={`w-full min-h-[64px] text-left rounded-lg border px-3.5 py-3 text-[15px] font-semibold leading-snug transition-colors ${
                    on
                      ? 'border-ink bg-ink text-paper'
                      : x.id === 'gas'
                        ? 'border-alarm/40 bg-card text-alarm hover:border-alarm'
                        : 'border-line bg-card hover:border-ink/50'
                  }`}
                >
                  {x.label}
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <div ref={out} aria-live="polite" className="min-h-[260px] scroll-mb-24 grid content-start gap-3">
        <BoilerPanel pick={pick} />
        {!p && (
          <div className="rounded-xl border-2 border-dashed border-line p-6 text-center text-muted">
            <p className="mx-auto max-w-[30ch]">Tap what your boiler or pipes are doing and we will tell you what to try first.</p>
          </div>
        )}
        {p && (
          <div key={p.id} className="anim-rise rounded-xl bg-card border border-line overflow-hidden">
            <div className={`px-5 py-2.5 text-sm font-bold ${URGENCY[p.urgency].cls}`}>{URGENCY[p.urgency].text}</div>
            <div className="p-5 md:p-6">
              <h3 className="display text-2xl">{p.label}</h3>
              <p className="mt-1 text-xs font-semibold text-muted">Try this first</p>
              <p className="mt-1.5 leading-relaxed">{p.tryFirst}</p>
              {p.fix && <p className="mt-4 font-semibold text-water">{p.fix}, fixed price before we start</p>}
              <div className="mt-5 flex flex-wrap gap-2.5">
                {p.id === 'gas' ? (
                  <a href="tel:0800111999" className="rounded-lg bg-alarm px-4 py-3 font-bold text-white">Call 0800 111 999</a>
                ) : (
                  <>
                    <a
                      href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg bg-[#1f9d55] px-4 py-3 font-bold text-white"
                    >
                      WhatsApp us a photo
                    </a>
                    <a href={SITE.phoneHref} className="rounded-lg bg-ink px-4 py-3 font-bold text-paper">
                      Call {SITE.phone}
                    </a>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
