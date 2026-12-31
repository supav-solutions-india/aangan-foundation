import { useEffect, useRef, useState } from 'react'
import { programs } from '../../content'
import { razorpayTestPaymentLink } from '../../lib/config'
import { GlidePills } from '../sections/GlidePills'
import { Icon, paths } from '../../lib/icons'
import { Eyebrow } from '../../lib/primitives'
import { dark, field, panel } from '../../lib/theme'

const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
const amounts = [500, 1000, 2500, 5000]

function LiquidHeart() {
  return <svg aria-hidden="true" width="34" height="34" viewBox="0 0 24 24" className="shrink-0">
    <clipPath id="heart-clip"><path d={paths.heart} /></clipPath>
    <g clipPath="url(#heart-clip)"><path className="liquid" fill="currentColor" d="M-24 4q6-3 12 0t12 0t12 0t12 0t12 0V30H-24Z" /></g>
    <path d={paths.heart} fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>
}

const chip = 'rounded-full border px-3 py-1.5 text-xs font-bold'

export function Donation() {
  const [frequency, setFrequency] = useState('One-time')
  const [amount, setAmount] = useState('1000')
  const [program, setProgram] = useState('Where it’s needed most')
  const [complete, setComplete] = useState(false)
  const result = useRef<HTMLDivElement>(null)
  const currentAmount = Number(amount)
  const [holding, setHolding] = useState(false)
  const timer = useRef(0)
  const form = useRef<HTMLFormElement>(null)
  const valid = Number.isInteger(currentAmount) && currentAmount >= 100 && currentAmount <= 1000000
  const live = razorpayTestPaymentLink.length > 0
  useEffect(() => { if (complete) result.current?.focus() }, [complete])
  const release = () => { clearTimeout(timer.current); setHolding(false) }
  const confirm = () => {
    release()
    if (!valid || !form.current?.reportValidity()) return
    if (live) window.open(razorpayTestPaymentLink, '_blank', 'noopener,noreferrer')
    setComplete(true)
  }
  const hold = () => { release(); setHolding(true); timer.current = window.setTimeout(confirm, 1200) }
  useEffect(() => () => clearTimeout(timer.current), [])
  return <div className="grid items-start gap-6 lg:grid-cols-[1.35fr_1fr]">
    <form ref={form} onSubmit={event => event.preventDefault()} className={`${panel} relative grid gap-7 overflow-hidden`}>
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-[linear-gradient(90deg,#daf777,#143e2e_55%,#4d7c0f)]" />
      <div className="flex items-start gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#e9efdc] text-forest"><Icon name="heart" size={24} /></span>
        <div>
          <h2 className="font-display text-3xl font-semibold">{live ? 'Continue to Razorpay test checkout' : 'Choose a sample gift'}</h2>
          <p className="mt-1.5 text-sm leading-6 text-muted">{live ? 'Opens Razorpay’s test-mode payment page in a new tab. Test payments only — no real money moves.' : 'No money is collected and no payment details are required.'}</p>
        </div>
      </div>
      <fieldset><legend className="mb-2.5 flex items-center gap-2 text-sm font-bold"><Icon name="calendar" size={16} /> Giving frequency</legend><GlidePills label="Choose giving frequency" options={['One-time', 'Monthly']} value={frequency} onChange={value => { setFrequency(value); setComplete(false) }} squash /></fieldset>
      <fieldset><legend className="mb-2.5 flex items-center gap-2 text-sm font-bold"><Icon name="leaf" size={16} /> Suggested amount</legend>
        <div className="flex flex-wrap gap-2.5">{amounts.map(value => {
          const selected = String(value) === amount
          return <button type="button" key={value} aria-pressed={selected} onClick={() => { setAmount(String(value)); setComplete(false) }} className={`min-h-12 rounded-2xl border-2 px-5 font-display text-lg font-bold transition-[background-color,border-color,color,transform] duration-200 motion-safe:hover:-translate-y-0.5 ${selected ? 'border-forest bg-forest text-white shadow-soft' : 'border-line bg-white text-forest hover:border-forest/50'}`}>{money.format(value)}</button>
        })}</div>
      </fieldset>
      <label className="text-sm font-bold">Custom amount (INR)<input className={field} type="number" min={100} max={1000000} step={1} required value={amount} onChange={e => { setAmount(e.target.value); setComplete(false) }} /></label>
      <label className="text-sm font-bold">Direct your support<select className={field} value={program} onChange={e => { setProgram(e.target.value); setComplete(false) }}><option>Where it’s needed most</option>{programs.map(p => <option key={p.id}>{p.title}</option>)}</select></label>
      <div className="grid gap-4">
        <button type="button" className={`${dark} relative touch-none justify-self-start overflow-hidden select-none`} onPointerDown={e => { if (e.button === 0) hold() }} onPointerUp={release} onPointerLeave={release} onPointerCancel={release} onBlur={release} onContextMenu={e => e.preventDefault()}
          onKeyDown={e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) hold() } }} onKeyUp={release} onClick={e => { if (e.detail === 0) confirm() }}>
          <span aria-hidden="true" className={`hold-fill ${holding ? 'is-holding' : ''}`} /><span className="relative inline-flex items-center gap-2"><Icon name="heart" size={18} /> {live ? 'Hold to continue to Razorpay (test)' : 'Hold to confirm sample gift'}</span>
        </button>
        <div className="flex flex-wrap gap-2" aria-label="Accepted test payment methods">
          <span className={`${chip} border-lime bg-lime/60 text-deep`}>UPI · QR</span>
          <span className={`${chip} border-lime bg-lime/60 text-deep`}>NetBanking</span>
          {live && <span className={`${chip} border-[#e5b567] bg-[#fdf3dd] text-[#7a5b12]`}>Test mode</span>}
        </div>
      </div>
      {complete && <div ref={result} tabIndex={-1} role="status" className="flex items-start gap-2 rounded-xl bg-[#e9efdc] p-4 text-sm leading-6 text-forest motion-safe:animate-menu-in"><LiquidHeart /><p>{live
        ? <>Test checkout opened in a new tab — if it didn’t, <a className="font-bold underline underline-offset-4" href={razorpayTestPaymentLink} target="_blank" rel="noopener noreferrer">open Razorpay test payment</a>. Use Razorpay’s test credentials to complete it; no real money moves.</>
        : <><strong>Sample gift confirmed.</strong> No payment was processed and no recurring gift was created.</>}</p></div>}
    </form>
    <aside className="relative isolate overflow-hidden rounded-[1.6rem] bg-[linear-gradient(150deg,#1c2c20,#0e3024_60%,#0b1711)] p-6 text-cream shadow-lift sm:p-8">
      <div aria-hidden="true" className="pointer-events-none absolute -top-16 -right-16 -z-10 size-56 rounded-full bg-lime/15 blur-2xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-10 -z-10 size-64 rounded-full bg-forest/60 blur-2xl" />
      <div className="relative flex items-center justify-between gap-3">
        <Eyebrow light>Giving summary</Eyebrow>
        {live && <span className="inline-flex items-center gap-1.5 rounded-full border border-lime/40 bg-lime/10 px-3 py-1 text-xs font-bold tracking-wide text-lime uppercase"><span className="size-1.5 rounded-full bg-lime" /> Razorpay test</span>}
      </div>
      <p className="relative mt-4 font-display text-5xl font-extrabold tracking-tight text-lime">{valid ? money.format(currentAmount) : '—'}{valid && frequency === 'Monthly' ? <span className="ml-2 font-sans text-base font-semibold text-white">/ month</span> : null}</p>
      <p className="relative mt-2 text-sm text-[#d7e2d2]">{frequency} · {program}</p>
      {valid && <p className="relative mt-4 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm leading-6 text-[#e0e9d8]"><Icon name="leaf" size={16} /> <span className="align-middle">Illustrative impact: about <strong className="text-lime">{Math.max(1, Math.round(currentAmount / 50))} children’s</strong> worth of learning support.</span></p>}
      <dl className="relative mt-5 space-y-2.5 border-t border-white/20 pt-5 text-sm">
        <div className="flex items-center justify-between gap-3"><dt className="flex items-center gap-2 text-[#d7e2d2]"><Icon name="calendar" size={15} /> Frequency</dt><dd className="font-bold">{frequency}</dd></div>
        <div className="flex items-center justify-between gap-3"><dt className="flex items-center gap-2 text-[#d7e2d2]"><Icon name="people" size={15} /> Allocation</dt><dd className="font-bold">{program}</dd></div>
        <div className="flex items-center justify-between gap-3"><dt className="flex items-center gap-2 text-[#d7e2d2]"><Icon name="check" size={15} /> Methods</dt><dd className="font-bold">UPI · NetBanking</dd></div>
      </dl>
      <p className="relative mt-5 border-t border-white/20 pt-4 text-xs leading-6 text-[#b9c9b6]">{live ? 'Checkout is handled by Razorpay in test mode on their page — card details are never entered on this site, and no recurring gift is created.' : 'This is an illustrative giving flow. It does not charge you, collect financial information, or issue a tax receipt.'}</p>
    </aside>
  </div>
}
