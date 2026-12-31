import { Link, Logo } from '../../lib/primitives'
import { wrap } from '../../lib/theme'

export function Footer() {
  const columns = [
    ['Explore', [['about', 'About Us'], ['programs', 'Our Programs'], ['impact', 'Our Impact'], ['team', 'Our Team']]],
    ['Take action', [['volunteer', 'Volunteer'], ['donate', 'Donate'], ['events', 'Events & Campaigns'], ['contact', 'Contact Us']]],
    ['Resources', [['news', 'News & Blog'], ['gallery', 'Photo Gallery'], ['transparency', 'Annual Reports'], ['faq', 'FAQs']]],
  ] as const
  return <footer className="border-t border-white/15 bg-night text-cream"><div className={wrap}>
    <div className="grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
      <div><Logo footer /><p className="mt-4 max-w-xs text-sm leading-6 text-[#e0e9d8]">A fictional community-led NGO website demo by SuPav Solutions. All programs, statistics, and stories are illustrative.</p></div>
      {columns.map(([title, links]) => <div key={title}><h2 className="mb-2 text-base font-bold text-lime">{title}</h2><ul>{links.map(([id, name]) => <li key={id}><Link to={id} className="inline-flex min-h-11 items-center text-sm underline-offset-4 hover:underline">{name}</Link></li>)}</ul></div>)}
    </div>
    <div className="flex flex-wrap items-center justify-between gap-x-5 border-t border-white/25 py-3 text-sm text-[#e0e9d8]"><p>© {new Date().getFullYear()} Aangan Foundation · Demo by SuPav Solutions</p><div className="flex flex-wrap gap-x-5"><Link to="privacy" className="inline-flex min-h-11 items-center hover:underline">Privacy Policy</Link><Link to="terms" className="inline-flex min-h-11 items-center hover:underline">Terms & Conditions</Link></div></div>
  </div></footer>
}
