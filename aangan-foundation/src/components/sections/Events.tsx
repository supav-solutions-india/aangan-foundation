import { useState } from 'react'
import { eventList, programs } from '../../content'
import { GlidePills } from './GlidePills'
import { Icon } from '../../lib/icons'
import { Link, Photo } from '../../lib/primitives'
import { card, readLink, zoom } from '../../lib/theme'

export function Events() {
  const [filter, setFilter] = useState('All events')
  const filtered = filter === 'All events' ? eventList : eventList.filter(e => e.category === filter)
  const format = new Intl.DateTimeFormat('en-IN', { dateStyle: 'long' })
  return <><div className="mb-3"><GlidePills label="Filter events" options={['All events', ...new Set(eventList.map(e => e.category))]} value={filter} onChange={setFilter} /></div><p className="mb-6 text-sm text-muted" role="status">{filtered.length} sample {filtered.length === 1 ? 'event' : 'events'}</p>
    <div className="grid gap-5 md:grid-cols-3">{filtered.map(e => {
      const date = new Date()
      date.setDate(date.getDate() + e.days)
      return <article key={e.title} className={card}><div className="overflow-hidden"><Photo image={e.image} alt={programs.find(p => p.image === e.image)?.alt || e.title} className={`aspect-[1.85] w-full ${zoom}`} /></div><div className="flex flex-1 flex-col p-5"><p className="inline-flex items-center gap-2 text-sm font-bold text-forest"><Icon name="calendar" size={16} />{format.format(date)}</p><h2 className="mt-2 font-display text-2xl font-semibold">{e.title}</h2><p className="mt-2 text-sm font-bold text-muted">{e.place}</p><p className="mt-2 mb-3 text-sm leading-6 text-muted">{e.intro}</p><Link to={`volunteer?event=${encodeURIComponent(e.title)}`} className={`${readLink} mt-auto`}>Volunteer for this event <Icon name="arrow" size={17} /></Link></div></article>
    })}</div></>
}
