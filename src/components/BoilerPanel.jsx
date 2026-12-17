// A little boiler front panel: pressure gauge, display and flame light.
// It reacts to whatever problem the visitor picked in "What's it doing?".

const STATES = {
  idle: { bar: 1.5, lcd: '60°', flame: true, note: 'All normal: the needle sits between 1 and 1.5 bar' },
  heat: { bar: 0.4, lcd: '--', flame: false, note: 'Under 1 bar the boiler stops firing' },
  leak: { bar: 0.5, lcd: '60°', flame: true, note: 'A leak drains the system, so the pressure keeps dropping', slow: true },
  code: { bar: 1.3, lcd: 'F28', flame: false, blink: true, note: 'Locked out. Note the code before you press anything' },
  rads: { bar: 1.5, lcd: '45°', flame: true, note: 'Pressure is fine, so the problem is in the radiators' },
  drip: { bar: 1.5, lcd: '60°', flame: true, note: 'Boiler is happy. This one is just a washer or a valve' },
  gas: { bar: 1.5, lcd: 'OFF', flame: false, danger: true, note: 'Leave the boiler alone and get outside' },
}

const MAX = 4
const angle = (bar) => -135 + (bar / MAX) * 270

// Point on the dial for a given pressure, r from the centre
function pt(bar, r) {
  const a = ((angle(bar) - 90) * Math.PI) / 180
  return [60 + r * Math.cos(a), 60 + r * Math.sin(a)]
}
function arc(from, to, r) {
  const [x1, y1] = pt(from, r)
  const [x2, y2] = pt(to, r)
  const large = angle(to) - angle(from) > 180 ? 1 : 0
  return `M${x1} ${y1} A${r} ${r} 0 ${large} 1 ${x2} ${y2}`
}

function Gauge({ bar, slow, danger }) {
  return (
    <svg viewBox="0 0 120 120" className="w-[112px] h-[112px] shrink-0" aria-hidden="true">
      <circle cx="60" cy="60" r="56" fill="#e9eeec" />
      <circle cx="60" cy="60" r="50" fill="#fff" stroke="#c9d2cf" strokeWidth="1.5" />
      {/* zones: too low, normal, too high */}
      <path d={arc(0, 0.75, 42)} stroke="var(--color-alarm)" strokeWidth="6" fill="none" />
      <path d={arc(1, 2, 42)} stroke="#2fa866" strokeWidth="6" fill="none" />
      <path d={arc(3, 4, 42)} stroke="var(--color-alarm)" strokeWidth="6" fill="none" />
      {[0, 1, 2, 3, 4].map((b) => {
        const [x1, y1] = pt(b, 36)
        const [x2, y2] = pt(b, 31)
        const [tx, ty] = pt(b, 23)
        return (
          <g key={b}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0e2430" strokeWidth="1.6" />
            <text x={tx} y={ty + 3} textAnchor="middle" fontSize="9" fontWeight="700" fill="#0e2430">{b}</text>
          </g>
        )
      })}
      <text x="60" y="88" textAnchor="middle" fontSize="8" fontWeight="600" fill="#5b6d73">bar</text>
      <g
        className="needle"
        style={{
          transform: `rotate(${angle(bar)}deg)`,
          transition: `transform ${slow ? '4.5s cubic-bezier(.3,.1,.3,1)' : '0.9s cubic-bezier(.3,1.6,.5,1)'}`,
        }}
      >
        <g className="needle-idle">
          <path d="M58.6 60 L60 18 L61.4 60 Z" fill={danger ? 'var(--color-alarm)' : '#0e2430'} />
        </g>
      </g>
      <circle cx="60" cy="60" r="5" fill="var(--color-brass)" stroke="#0e2430" strokeWidth="1.5" />
    </svg>
  )
}

function Flame({ on }) {
  return (
    <svg viewBox="0 0 24 30" className={`h-6 w-5 ${on ? 'flame-on' : ''}`} aria-hidden="true">
      <path
        d="M12 1c1 5 7 8 7 16a7 7 0 0 1-14 0c0-4 2-6 3-8 0 3 1 4 2 4 0-5 1-9 2-12Z"
        fill={on ? 'var(--color-brass)' : '#c9d2cf'}
      />
      {on && <path d="M12 16c.6 2.5 3 3.5 3 6.5a3 3 0 0 1-6 0c0-2 1.5-3.5 3-6.5Z" fill="#fff3c9" />}
    </svg>
  )
}

export default function BoilerPanel({ pick }) {
  const s = STATES[pick] || STATES.idle
  return (
    <figure
      className={`rounded-xl border bg-card p-3.5 pr-4 flex items-center gap-4 transition-colors ${
        s.danger ? 'border-alarm' : 'border-line'
      }`}
    >
      <Gauge bar={s.bar} slow={s.slow} danger={s.danger} />
      <div className="min-w-0">
        <div className="flex items-center gap-2.5">
          <div
            className={`lcd rounded-md px-3 py-1.5 font-mono text-2xl font-bold tracking-wider ${
              s.danger ? 'bg-alarm text-white' : 'bg-[#cfe7e3] text-ink'
            } ${s.blink ? 'lcd-blink' : ''}`}
          >
            {s.lcd}
          </div>
          <Flame on={s.flame} />
        </div>
        <figcaption key={pick || 'idle'} className="anim-rise mt-2 text-sm leading-snug text-muted">
          {s.note}
        </figcaption>
      </div>
    </figure>
  )
}
