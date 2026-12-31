import { articles, pageMeta, programs } from '../content'
import { InfoGrid, PageHero, PageSection } from '../components/layout/PageChrome'
import { MetricBand } from '../components/sections/MetricBand'
import { Icon } from '../lib/icons'
import { Link, Photo } from '../lib/primitives'
import { dark, heading, outline } from '../lib/theme'
import { Home } from './Home'
import { contentPages } from './contentPages'

const heroImages: Record<string, string> = {
  about: 'hero', mission: 'world', team: 'empowerment', programs: 'education', impact: 'healthcare',
  'get-involved': 'environment', volunteer: 'world', donate: 'hero', events: 'environment',
  news: 'education', gallery: 'world', transparency: 'world', faq: 'healthcare', contact: 'hero',
  privacy: 'world', terms: 'world',
}

export function RoutedPage({ route }: { route: string }) {
  const program = programs.find(p => p.id === route)
  const story = articles.find(a => `news/${a.id}` === route)
  if (route === 'home') return <Home />
  if (program) return <><PageHero meta={['Our programs', program.title, program.intro]} parent={['programs', 'Our Programs']} image={program.image} /><PageSection><div className="grid items-start gap-8 lg:grid-cols-2"><Photo image={program.image} alt={program.alt} className="aspect-video w-full rounded-2xl" /><div><h2 className="font-display text-3xl font-semibold">How it works</h2><p className="mt-3 leading-7 text-muted">{program.detail}</p><ul className="mt-4 grid gap-2">{program.actions.map(action => <li key={action} className="flex items-center gap-2 text-sm font-bold text-forest"><Icon name="check" size={17} />{action}</li>)}</ul><div className="mt-6 rounded-2xl bg-[linear-gradient(135deg,#e9efdc,#f5f3e8)] p-5"><strong className="font-display text-3xl text-forest">{program.metric}</strong><p className="mt-1 text-sm text-muted">{program.unit} · Sample result</p></div><Link to="get-involved" className={`${dark} mt-5`}>Support this work <Icon name="arrow" size={17} /></Link></div></div></PageSection></>
  if (story) return <><PageHero meta={[story.category, story.title, story.intro]} parent={['news', 'News & Blog']} image={story.image} /><PageSection><article className="max-w-3xl"><Photo image={story.image} alt={programs.find(p => p.image === story.image)?.alt || story.title} className="aspect-video w-full rounded-2xl" /><p className="mt-6 leading-8 text-muted">{story.body}</p><p className="mt-4 text-sm font-bold text-muted">Illustrative story created for this NGO demo.</p><Link to="news" className={`${outline} mt-6`}>Back to stories</Link></article></PageSection></>
  if (route === 'impact') return <><PageHero meta={pageMeta.impact} image="healthcare" /><MetricBand /><PageSection><h2 className={`${heading} mb-6`}>Program outcomes</h2><InfoGrid items={programs.map(p => ({ title: p.title, description: `${p.metric} ${p.unit}. Illustrative program result.`, to: p.id, cta: 'See the program', icon: p.icon }))} /><Link to="transparency" className={`${dark} mt-6`}>See sample reports <Icon name="arrow" size={17} /></Link></PageSection></>
  if (Object.hasOwn(pageMeta, route)) return <><PageHero meta={pageMeta[route]} image={heroImages[route]} /><PageSection>{contentPages[route]}</PageSection></>
  return <><PageHero meta={['Not found', 'This page has moved', 'Use the navigation or return to the homepage to continue exploring.']} /><PageSection><Link to="home" className={dark}>Back to Home <Icon name="arrow" size={17} /></Link></PageSection></>
}
