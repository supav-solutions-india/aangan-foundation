import { useEffect, useRef, useState } from 'react'
import { articles, pageMeta, programs } from '../../content'
import { Icon } from '../../lib/icons'
import { mouseMotion } from '../../lib/motion'
import { Link, Logo } from '../../lib/primitives'
import { solid, wrap } from '../../lib/theme'

const navGroups = [
  { label: 'Home', to: 'home', items: [] },
  { label: 'About', to: 'about', items: [['about', 'About Aangan'], ['mission', 'Our Story & Mission'], ['team', 'Our Team'], ['transparency', 'Transparency & Reports']] },
  { label: 'Programs', to: 'programs', items: [['programs', 'All Programs'], ...programs.map((p) => [p.id, p.title])] },
  { label: 'Impact', to: 'impact', items: [] },
  { label: 'Get Involved', to: 'get-involved', items: [['get-involved', 'Ways to Get Involved'], ['volunteer', 'Volunteer Registration'], ['events', 'Events & Campaigns']] },
  { label: 'Resources', to: 'news', items: [['news', 'News & Blog'], ['gallery', 'Photo Gallery'], ['transparency', 'Annual Reports'], ['faq', 'FAQs']] },
  { label: 'Contact', to: 'contact', items: [] },
]

const searchEntries = [
  { to: 'home', title: 'Home', description: 'Aangan Foundation overview' },
  ...Object.entries(pageMeta).map(([to, [label, title, description]]) => ({ to, title, description, keywords: `${to.replaceAll('-', ' ')} ${label}` })),
  ...programs.map(p => ({ to: p.id, title: p.title, description: p.intro })),
  ...articles.map(a => ({ to: `news/${a.id}`, title: a.title, description: a.intro, keywords: a.category })),
]

function SiteSearch({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const results = words.length
    ? searchEntries.filter(entry => words.every(word => `${entry.title} ${entry.description} ${'keywords' in entry ? entry.keywords : ''}`.toLowerCase().includes(word)))
    : ['programs', 'volunteer', 'events', 'donate'].flatMap(to => searchEntries.filter(entry => entry.to === to))

  useEffect(() => { input.current?.focus({ preventScroll: true }) }, [])

  return <section id="site-search" role="search" aria-label="Site search" className="absolute top-full right-2 left-2 z-40 mt-2 max-w-[460px] origin-top-right rounded-2xl border border-line bg-white p-4 text-ink shadow-lift motion-safe:animate-search-expand sm:right-9 sm:left-auto sm:w-full lg:right-14">
    <label htmlFor="site-search-input" className="mb-2 block text-sm font-bold">Search Aangan</label>
    <div className="flex items-center gap-2">
      <input ref={input} id="site-search-input" type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Try ‘education’ or ‘volunteer’" className="min-h-11 min-w-0 flex-1 rounded-xl border border-[#859587] px-3 text-base" />
      <button type="button" aria-label="Close search" onClick={onClose} className="grid size-11 shrink-0 place-items-center rounded-full text-forest hover:bg-cream"><Icon name="close" /></button>
    </div>
    <p role="status" className="mt-4 mb-1 text-sm font-bold text-muted">{words.length ? (results.length ? `${results.length} ${results.length === 1 ? 'result' : 'results'}` : 'No matches. Try a different keyword.') : 'Popular pages'}</p>
    <ul className="max-h-[min(48vh,320px)] overflow-y-auto p-1">{results.map(entry => <li key={entry.to}><Link to={entry.to} onClick={onClose} className="flex min-h-11 items-center justify-between gap-2 rounded-lg px-2 py-2 text-sm font-semibold text-forest hover:bg-cream focus-visible:bg-cream">
      {entry.title}<Icon name="arrow" size={16} />
    </Link></li>)}</ul>
  </section>
}

function MagneticDonate() {
  return <Link to="donate" className={`${solid} px-3 sm:px-4`} onPointerMove={event => {
    if (!mouseMotion(event)) return
    const { currentTarget, clientX, clientY } = event
    const bounds = currentTarget.getBoundingClientRect()
    currentTarget.style.setProperty('--mag-x', `${(clientX - bounds.left - bounds.width / 2) * .16}px`)
    currentTarget.style.setProperty('--mag-y', `${(clientY - bounds.top - bounds.height / 2) * .2}px`)
  }} onPointerLeave={({ currentTarget }) => {
    currentTarget.style.removeProperty('--mag-x')
    currentTarget.style.removeProperty('--mag-y')
  }}><span className="pointer-events-none inline-flex items-center gap-2 motion-safe:translate-x-[var(--mag-x,0px)] motion-safe:translate-y-[var(--mag-y,0px)] motion-safe:transition-transform motion-safe:duration-200"><Icon name="heart" size={18} /><span className="sr-only min-[400px]:not-sr-only">Donate<span className="hidden sm:inline"> Now</span></span></span></Link>
}

export function Header({ route }: { route: string }) {
  const [mobile, setMobile] = useState(false)
  const [menu, setMenu] = useState('')
  const [search, setSearch] = useState(false)
  const searchTrigger = useRef<HTMLButtonElement>(null)
  const headerRef = useRef<HTMLElement>(null)
  const close = () => { setMobile(false); setMenu(''); setSearch(false) }
  const closeSearch = () => { setSearch(false); searchTrigger.current?.focus() }
  useEffect(() => {
    const outside = (event: PointerEvent) => { if (!headerRef.current?.contains(event.target as Node)) close() }
    document.addEventListener('pointerdown', outside)
    window.addEventListener('hashchange', close)
    return () => { document.removeEventListener('pointerdown', outside); window.removeEventListener('hashchange', close) }
  }, [])
  return <header ref={headerRef} className="relative z-30 border-b border-white/15 bg-night/95 text-cream backdrop-blur-xl md:sticky md:top-0" onKeyDown={(e) => {
    if (e.key === 'Escape' && search) { closeSearch(); return }
    if (e.key === 'Escape' && (menu || mobile)) {
      document.getElementById(menu ? `menu-${menu}` : 'mobile-toggle')?.focus()
      if (menu) setMenu(''); else setMobile(false)
    }
  }}>
    <a className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-lime focus:p-3 focus:text-night" href="#main" onClick={(event) => { event.preventDefault(); document.getElementById('main')?.focus() }}>Skip to content</a>
    <div className={`${wrap} flex min-h-[74px] items-center justify-between gap-x-1 px-3 md:flex-wrap md:pt-2 lg:px-9 min-[1100px]:flex-nowrap min-[1100px]:pt-0 xl:px-14`}>
      <Logo footer />
      <nav id="main-navigation" aria-label="Main navigation" className={`${mobile ? 'flex' : 'hidden'} absolute top-full right-0 left-0 max-h-[70vh] origin-top-right flex-col overflow-y-auto border-b border-white/15 bg-night px-5 py-3 shadow-lg motion-safe:animate-menu-in md:static md:order-3 md:flex md:max-h-none md:w-full md:flex-row md:items-center md:justify-center md:gap-2 md:overflow-visible md:border-0 md:bg-transparent md:p-0 md:shadow-none md:motion-safe:animate-none min-[1100px]:order-0 min-[1100px]:w-auto xl:gap-4`}>
        {navGroups.map(({ label, to, items }) => {
          const active = route === to || items.some(([id]) => id === route)
          const menuClass = `relative flex min-h-11 items-center gap-1 whitespace-nowrap rounded-full px-2.5 text-sm font-semibold transition-colors ${active ? 'bg-lime/10 text-lime' : 'text-cream'} hover:bg-white/10 hover:text-lime`
          return <div key={label} className="relative">
            {items.length ? <>
              <button type="button" id={`menu-${to}`} className={`${menuClass} w-full justify-between transition-colors motion-safe:[&>svg]:transition-transform aria-expanded:[&>svg]:rotate-180`} aria-expanded={menu === to} aria-controls={`submenu-${to}`} onClick={() => setMenu(menu === to ? '' : to)}>{label}<Icon name="down" size={14} /></button>
              <ul hidden={menu !== to} id={`submenu-${to}`} className={`ml-3 origin-top-left space-y-0.5 border-l border-white/15 pl-3 motion-safe:animate-menu-in md:absolute md:top-full md:ml-0 md:min-w-[220px] md:rounded-2xl md:border md:bg-night md:p-2 md:shadow-lift ${to === 'news' ? 'md:right-0 md:origin-top-right' : 'md:left-0'}`}>
                {items.map(([id, title]) => <li key={id}><Link to={id} onClick={close} aria-current={id === route ? 'page' : undefined} className="flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-semibold transition-colors hover:bg-white/10 aria-[current=page]:text-lime">{title}</Link></li>)}
              </ul>
            </> : <Link to={to} onClick={close} aria-current={active ? 'page' : undefined} className={menuClass}>{label}</Link>}
          </div>
        })}
      </nav>
      <div className="flex shrink-0 items-center gap-1 sm:gap-2">
        <button ref={searchTrigger} type="button" aria-label="Search site" aria-expanded={search} aria-controls={search ? 'site-search' : undefined} className="grid size-11 place-items-center rounded-full text-cream transition-colors hover:bg-white/10 aria-expanded:bg-white/15" onClick={() => { setSearch(!search); setMobile(false); setMenu('') }}><Icon name="search" /></button>
        <MagneticDonate />
        <button id="mobile-toggle" type="button" aria-label={mobile ? 'Close navigation' : 'Open navigation'} aria-expanded={mobile} aria-controls="main-navigation" className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/30 bg-white/5 px-2 text-sm font-semibold hover:bg-white/10 md:hidden" onClick={() => { setMobile(!mobile); setMenu(''); setSearch(false) }}><Icon name={mobile ? 'close' : 'menu'} size={16} /> Menu</button>
      </div>
      {search && <SiteSearch onClose={closeSearch} />}
    </div>
  </header>
}
