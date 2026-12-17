import { useEffect, useState } from 'react'
import { SITE } from './site'
import Diagnose from './components/Diagnose'
import Postcode from './components/Postcode'

// Is the office open right now, in Leeds time?
function useOpenNow() {
  const calc = () => {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/London', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false,
    }).formatToParts(new Date())
    const get = (t) => parts.find((p) => p.type === t)?.value
    const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
    const h = Number(get('hour')) + Number(get('minute')) / 60
    const { open, close, days } = SITE.hours
    return days.includes(day) && h >= open && h < close
  }
  const [open, setOpen] = useState(calc)
  useEffect(() => {
    const t = setInterval(() => setOpen(calc()), 60_000)
    return () => clearInterval(t)
  }, [])
  return open
}

const wa = (text) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`

function Stars({ n = 5, size = 16 }) {
  return (
    <span className="inline-flex gap-0.5 text-brass" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6L10 15l-5.4 3 1.2-6L1.3 7.8l6.1-.7z" />
        </svg>
      ))}
    </span>
  )
}

function Header({ open }) {
  return (
    <header className="fixed lg:sticky top-0 inset-x-0 z-30 bg-ink/90 backdrop-blur text-paper">
      <div className="mx-auto max-w-6xl px-4 md:px-6 h-16 flex items-center gap-4">
        <a href="#top" className="leading-none">
          <span className="van text-[22px] md:text-[26px] text-paper">HARTLEY</span>
          <span className="block text-[10.5px] font-semibold tracking-[0.12em] text-brass mt-0.5">PLUMBING &amp; HEATING · LEEDS</span>
        </a>
        <nav className="ml-auto hidden md:flex items-center gap-6 text-sm text-paper/80" aria-label="Main">
          <a href="#problem" className="hover:text-paper">What's wrong?</a>
          <a href="#services" className="hover:text-paper">Prices</a>
          <a href="#reviews" className="hover:text-paper">Reviews</a>
          <a href="#areas" className="hover:text-paper">Areas</a>
        </nav>
        <a
          href={SITE.phoneHref}
          className="ml-auto md:ml-0 inline-flex items-center gap-2 rounded-lg bg-brass px-3.5 py-2.5 text-ink font-bold text-sm md:text-base"
        >
          <span className={`h-2 w-2 rounded-full ${open ? 'bg-[#1f9d55] live-dot' : 'bg-alarm'}`} aria-hidden="true" />
          <span className="hidden sm:inline">{SITE.phone}</span>
          <span className="sm:hidden">Call</span>
        </a>
      </div>
    </header>
  )
}

const QUICK = [['heat', 'No heating'], ['leak', 'Leak'], ['code', 'Boiler code'], ['gas', 'Smell gas']]

function Hero({ open, onPick }) {
  return (
    <section id="top" className="relative bg-ink text-paper overflow-hidden">
      {/* Phone: the photo is the background. Desktop: it sits on the right. */}
      <img
        src={SITE.photos.hero}
        alt=""
        className="lg:hidden absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />
      <div className="lg:hidden absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/70 to-ink" aria-hidden="true" />
      <div className="stripe anim-stripe absolute left-0 right-0 bottom-0 h-3 md:h-4" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 md:px-6 pt-24 pb-12 lg:pt-14 lg:pb-20 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] items-center">
        <div>
          <p className="anim-rise inline-flex items-center gap-2 rounded-full bg-ink/60 backdrop-blur border border-paper/20 px-3 py-1.5 text-[13px] font-semibold">
            <span className={`h-2 w-2 rounded-full ${open ? 'bg-[#3dc878] live-dot' : 'bg-brass'}`} aria-hidden="true" />
            {open ? 'Open now · emergencies 24/7' : 'Emergency line open 24/7'}
          </p>
          <h1 className="anim-rise display mt-4 text-[40px] leading-[1.02] md:text-[60px]" style={{ animationDelay: '80ms' }}>
            Boiler down or something leaking? We pick up.
          </h1>
          <p className="anim-rise mt-4 max-w-[44ch] text-[17px] leading-relaxed text-paper/85" style={{ animationDelay: '160ms' }}>
            Gas Safe engineers across Leeds. Fixed price before we start.
          </p>

          <div className="anim-rise mt-7 flex flex-wrap gap-3" style={{ animationDelay: '240ms' }}>
            <a href={SITE.phoneHref} className="inline-flex items-center gap-2.5 rounded-xl bg-brass px-5 py-4 text-ink font-bold text-lg">
              <PhoneIcon /> Call now
            </a>
            <a href={wa('Hi Hartley, can you help with a job?')} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 rounded-xl bg-paper/10 border border-paper/25 backdrop-blur px-5 py-4 font-bold text-lg">
              <WaIcon /> Send a photo
            </a>
          </div>

          <div className="anim-rise mt-6 flex items-center gap-2 text-sm" style={{ animationDelay: '300ms' }}>
            <Stars size={15} /> <span className="font-bold">{SITE.rating}</span>
            <span className="text-paper/75">· {SITE.reviewCount} Google reviews</span>
          </div>

          <div className="anim-rise mt-8 max-w-lg" style={{ animationDelay: '360ms' }}>
            <p className="text-sm font-semibold text-paper/80">What's going on?</p>
            <div className="mt-2 grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
              {QUICK.map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => onPick(id)}
                  className={`rounded-full px-4 py-2.5 text-[15px] font-semibold border backdrop-blur transition-colors ${
                    id === 'gas' ? 'border-alarm/70 bg-alarm/20 hover:bg-alarm/40' : 'border-paper/30 bg-paper/10 hover:bg-paper/20'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="hidden lg:block anim-rise" style={{ animationDelay: '200ms' }}>
          <img src={SITE.photos.hero} alt="Hartley engineer fixing pipework in a bathroom" className="w-full aspect-[4/5] object-cover rounded-xl" loading="eager" />
        </div>
      </div>
    </section>
  )
}

function PhoneIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
    </svg>
  )
}

function WaIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3 .78.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.25-.12-1.46-.72-1.69-.8-.23-.08-.4-.12-.56.12-.17.25-.64.8-.79.97-.14.17-.29.19-.54.06a6.7 6.7 0 0 1-3.3-2.9c-.25-.43.25-.4.71-1.33.08-.16.04-.3-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.42h-.48a.92.92 0 0 0-.67.31 2.8 2.8 0 0 0-.87 2.08 4.9 4.9 0 0 0 1.02 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.69 2.23.75 3.03.63.49-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.23-.16-.48-.29z" />
    </svg>
  )
}

function Promises() {
  const items = [
    ['No call-out charge', 'anywhere in LS postcodes'],
    ['Fixed price first', 'agreed before we start'],
    ['12-month guarantee', 'on parts and labour'],
    ['Card or transfer', 'pay on the day'],
  ]
  return (
    <section aria-label="What you get" className="border-b border-line bg-card">
      <ul className="mx-auto max-w-6xl px-4 md:px-6 py-6 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-5" role="list">
        {items.map(([t, d]) => (
          <li key={t}>
            <p className="font-bold">{t}</p>
            <p className="text-sm text-muted">{d}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Problem({ postcode, pick, setPick }) {
  return (
    <section id="problem" className="scroll-mt-16 lg:scroll-mt-20 mx-auto max-w-6xl px-4 md:px-6 py-16 md:py-24">
      <div className="max-w-2xl">
        <h2 className="display text-[32px] md:text-[44px] leading-[1.05]">What's it doing?</h2>
        <p className="mt-3 text-muted text-[17px]">Pick the closest one. We will tell you what to try before anyone comes out, because sometimes it is a two-minute fix you can do yourself.</p>
      </div>
      <div className="mt-8">
        <Diagnose postcode={postcode} pick={pick} setPick={setPick} />
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-4 md:px-6 py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="display text-[32px] md:text-[44px] leading-[1.05] max-w-xl">Prices you can see before you ring</h2>
          <p className="text-paper/70 max-w-sm">Every job gets a fixed quote on the day. These are where most of them start.</p>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {SITE.services.map((s) => (
            <li key={s.name} className="group rounded-xl overflow-hidden bg-ink-2">
              <img src={SITE.photos[s.photo]} alt="" className="h-44 w-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" loading="lazy" />
              <div className="p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-bold text-lg">{s.name}</h3>
                  <span className="shrink-0 font-bold text-brass">{s.price}</span>
                </div>
                <p className="mt-2 text-sm text-paper/70 leading-relaxed">{s.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Steps() {
  return (
    <section className="mx-auto max-w-6xl px-4 md:px-6 py-16 md:py-24">
      <h2 className="display text-[32px] md:text-[44px] leading-[1.05]">How a job goes</h2>
      <ol className="mt-10 grid gap-8 md:grid-cols-4">
        {SITE.steps.map((s, i) => (
          <li key={s.t} className="border-t-4 border-ink pt-4">
            <span className="van text-brass-deep text-3xl">{i + 1}</span>
            <h3 className="mt-2 font-bold text-lg">{s.t}</h3>
            <p className="mt-1.5 text-muted leading-relaxed">{s.d}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Reviews() {
  return (
    <section id="reviews" className="bg-card border-y border-line">
      <div className="mx-auto max-w-6xl px-4 md:px-6 py-16 md:py-24">
        <div className="flex flex-wrap items-end gap-x-6 gap-y-2">
          <h2 className="display text-[32px] md:text-[44px] leading-[1.05]">What Leeds says</h2>
          <p className="flex items-center gap-2 pb-1.5 text-muted">
            <Stars /> <span className="font-bold text-ink">{SITE.rating}</span> from {SITE.reviewCount} Google reviews
          </p>
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-2" role="list">
          {SITE.reviews.map((r) => (
            <li key={r.name} className="rounded-xl border border-line p-6">
              <Stars size={14} />
              <p className="mt-3 leading-relaxed">{r.text}</p>
              <p className="mt-4 text-sm"><span className="font-bold">{r.name}</span> <span className="text-muted">· {r.area} · {r.when}</span></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Areas({ postcode, setPostcode }) {
  return (
    <section id="areas" className="mx-auto max-w-6xl px-4 md:px-6 py-16 md:py-24 grid gap-10 lg:grid-cols-2">
      <div>
        <h2 className="display text-[32px] md:text-[44px] leading-[1.05]">Where we work</h2>
        <p className="mt-3 text-muted text-[17px] max-w-[48ch]">All of Leeds, plus the edges of Bradford, Wakefield and Harrogate. If you are not sure, type your postcode.</p>
        <div className="mt-6 max-w-md">
          <Postcode value={postcode} onChange={setPostcode} />
        </div>
      </div>
      <ul className="flex flex-wrap content-start gap-2" role="list">
        {SITE.areas.map((a) => (
          <li key={a} className="rounded-full border border-line bg-card px-4 py-2 text-[15px] font-semibold">{a}</li>
        ))}
      </ul>
    </section>
  )
}

function Faq() {
  return (
    <section className="bg-card border-t border-line">
      <div className="mx-auto max-w-3xl px-4 md:px-6 py-16 md:py-24">
        <h2 className="display text-[32px] md:text-[44px] leading-[1.05]">Questions people ask</h2>
        <div className="mt-8 divide-y divide-line border-y border-line">
          {SITE.faq.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="cursor-pointer list-none flex justify-between gap-4 font-bold text-[17px]">
                {f.q}
                <span className="text-brass-deep transition-transform group-open:rotate-45 text-2xl leading-none" aria-hidden="true">+</span>
              </summary>
              <p className="mt-2 text-muted leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Final() {
  return (
    <section className="relative bg-ink text-paper overflow-hidden">
      <div className="stripe absolute left-0 right-0 top-0 h-3" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 md:px-6 py-16 md:py-24 text-center">
        <h2 className="display text-[34px] md:text-[52px] leading-[1.03]">Something leaking right now?</h2>
        <p className="mt-3 text-paper/75">Ring us. If it is after hours, the emergency line still gets a real person.</p>
        <a href={SITE.phoneHref} className="van mt-6 inline-block whitespace-nowrap text-brass text-[clamp(28px,8.6vw,72px)] hover:text-paper transition-colors">{SITE.phone}</a>
        <div className="mt-4">
          <a href={wa('Hi Hartley, can you help with a job?')} target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-4 decoration-brass">or send a photo on WhatsApp</a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-ink text-paper/60 text-sm border-t border-paper/10 pb-20 lg:pb-0">
      <div className="mx-auto max-w-6xl px-4 md:px-6 py-8 flex flex-wrap gap-x-8 gap-y-3 justify-between">
        <p>
          <span className="text-paper font-semibold">Hartley Plumbing &amp; Heating</span> · Leeds · Gas Safe reg. {SITE.gasSafe} · {SITE.email}
        </p>
        <p>Demo website by Julio Souza. Hartley is a fictional business, and its phone numbers are Ofcom drama numbers.</p>
      </div>
    </footer>
  )
}

// On phones: two small round buttons where the right thumb rests
function ThumbButtons() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 420)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <div className={`lg:hidden fixed right-4 bottom-5 z-40 flex flex-col gap-3 transition-all duration-300 ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
      <a href={wa('Hi Hartley, can you help with a job?')} target="_blank" rel="noreferrer" aria-label="WhatsApp Hartley" className="grid place-items-center h-14 w-14 rounded-full bg-[#1f9d55] text-white shadow-[0_8px_20px_-6px_rgb(0_0_0/0.5)]">
        <WaIcon size={26} />
      </a>
      <a href={SITE.phoneHref} aria-label={`Call ${SITE.phone}`} className="grid place-items-center h-14 w-14 rounded-full bg-brass text-ink shadow-[0_8px_20px_-6px_rgb(0_0_0/0.5)]">
        <PhoneIcon size={24} />
      </a>
    </div>
  )
}

export default function App() {
  const open = useOpenNow()
  const [postcode, setPostcode] = useState('')
  const [pick, setPick] = useState(null)
  // Hero shortcut: open the answer and take them to it
  const quickPick = (id) => {
    setPick(id)
    requestAnimationFrame(() => document.getElementById('problem')?.scrollIntoView({ behavior: 'smooth' }))
  }
  return (
    <>
      <Header open={open} />
      <main>
        <Hero open={open} onPick={quickPick} />
        <Promises />
        <Problem postcode={postcode.toUpperCase().trim()} pick={pick} setPick={setPick} />
        <Services />
        <Steps />
        <Reviews />
        <Areas postcode={postcode} setPostcode={setPostcode} />
        <Faq />
        <Final />
      </main>
      <Footer />
      <ThumbButtons />
    </>
  )
}
