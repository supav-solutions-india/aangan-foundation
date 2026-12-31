import { useEffect, useRef, useState, type FormEvent } from 'react'
import { eventList, programs } from '../../content'
import { Icon } from '../../lib/icons'
import { Link } from '../../lib/primitives'
import { dark, field, panel } from '../../lib/theme'

export function DemoForm({ volunteer = false }: { volunteer?: boolean }) {
  const params = new URLSearchParams(window.location.hash.split('?')[1] || '')
  const eventName = eventList.find(e => e.title === params.get('event'))?.title
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  const result = useRef<HTMLDivElement>(null)
  useEffect(() => { if (submitted) result.current?.focus() }, [submitted])
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const blank = [...event.currentTarget.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea')].find(el => !el.value.trim())
    if (blank) {
      blank.setCustomValidity('Please enter some text.')
      blank.reportValidity()
      return
    }
    if (sending) return
    const form = event.currentTarget
    setSending(true)
    timer.current = window.setTimeout(() => {
      form.reset()
      setSending(false)
      setSubmitted(true)
    }, 1400)
  }
  return <div className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]">
    <form onSubmit={submit} onInput={event => { (event.target as HTMLInputElement).setCustomValidity?.(''); setSubmitted(false) }} className={`${panel} grid gap-5`}>
      <div><h2 className="font-display text-3xl font-semibold">{volunteer ? 'Tell us about yourself' : 'Send a sample message'}</h2><p className="mt-2 text-sm leading-6 text-muted">Use sample information only. All fields are required; nothing is sent or saved.</p></div>
      <div className="grid gap-5 sm:grid-cols-2"><label className="text-sm font-bold">Full name<input className={field} name="name" autoComplete="name" placeholder="Sample Name" required maxLength={100} /></label><label className="text-sm font-bold">Email address<input className={field} name="email" type="email" autoComplete="email" placeholder="name@example.com" required maxLength={120} /></label></div>
      {volunteer ? <div className="grid gap-5 sm:grid-cols-2">
        <label className="min-w-0 text-sm font-bold">Area of interest<select name="interest" className={field} required defaultValue={eventName || ''}><option value="" disabled>Choose an area</option>{eventName && <option>{eventName}</option>}{programs.map(p => <option key={p.id}>{p.title}</option>)}<option>Wherever help is needed</option></select></label>
        <label className="text-sm font-bold">Availability<select name="availability" className={field} required defaultValue=""><option value="" disabled>Select availability</option><option>Weekdays</option><option>Weekends</option><option>Flexible</option></select></label>
      </div> : <label className="text-sm font-bold">What can we help with?<select name="topic" className={field} required defaultValue=""><option value="" disabled>Choose a topic</option><option>Programs</option><option>Volunteering</option><option>Partnerships</option><option>General enquiry</option></select></label>}
      <label className="text-sm font-bold">{volunteer ? 'What would you like to contribute?' : 'Your message'}<textarea className={field} name="message" rows={4} required maxLength={1500} /></label>
      <button type="submit" disabled={sending} className={`${dark} relative justify-self-start overflow-hidden`}>{sending && <span aria-hidden="true" className="progress-fill" />}<span className="relative">{sending ? 'Working…' : volunteer ? 'Preview registration' : 'Submit sample message'}</span> <Icon name="arrow" size={17} /></button>
      {submitted && <div ref={result} tabIndex={-1} role="status" className="rounded-xl bg-[#e9efdc] p-4 text-sm leading-6 text-forest motion-safe:animate-menu-in"><strong>{volunteer ? 'Sample registration complete.' : 'Sample message submitted.'}</strong> Nothing was sent or stored.</div>}
    </form>
    <aside className="relative isolate overflow-hidden rounded-[1.6rem] bg-[linear-gradient(150deg,#1c2c20,#0e3024_60%,#0b1711)] p-6 text-cream shadow-lift sm:p-8">
      <div aria-hidden="true" className="pointer-events-none absolute -top-14 -right-14 -z-10 size-48 rounded-full bg-lime/15 blur-2xl" />
      <span className="relative grid size-11 place-items-center rounded-xl bg-lime/15 text-lime"><Icon name={volunteer ? 'people' : 'mail'} size={22} /></span>
      <h2 className="relative mt-4 font-display text-2xl font-semibold">{volunteer ? 'Find a way to help' : 'Demo contact details'}</h2>
      <p className="relative mt-3 leading-7 text-[#d7e2d2]">{volunteer ? 'Volunteers can help facilitate learning circles, welcome families at health camps, or support community planting days.' : 'Aangan Foundation · Pune, Maharashtra, India. For illustration only: hello@aangan.example.'}</p>
      <Link to={volunteer ? 'events' : 'faq'} className="relative mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-lime hover:underline">{volunteer ? 'Browse events' : 'See common questions'} <Icon name="arrow" size={17} /></Link>
    </aside>
  </div>
}
