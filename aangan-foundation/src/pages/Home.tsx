import { voices } from '../content'
import { WorldScene } from '../components/three/WorldScene'
import { Events } from '../components/sections/Events'
import { MetricBand } from '../components/sections/MetricBand'
import { ProgramCards } from '../components/sections/ProgramCards'
import { StoryCards, GetInvolvedBanner } from '../components/sections/StoryCards'
import { Eyebrow, Link, Photo } from '../lib/primitives'
import { Icon } from '../lib/icons'
import { action, card, dark, heading, outline, solid, wrap, zoom } from '../lib/theme'

export function Home() {
  return <>
    <section className="relative isolate overflow-hidden bg-night text-cream">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_42%,#1c3022,transparent_60%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 left-[8%] -z-10 size-72 rounded-full bg-lime/10 blur-3xl" />
      <div className={`${wrap} grid items-center gap-5 pt-12 pb-7 md:grid-cols-[.9fr_1.1fr] md:gap-4 md:pt-12 md:pb-8 xl:gap-9`}>
        <div className="relative z-10 max-w-xl">
          <h1 className="font-display text-[clamp(2.65rem,6.05vw,5.45rem)] leading-[.98] font-extrabold tracking-[-.078em] motion-safe:animate-rise [animation-delay:75ms]">Small actions.<br /><span className="text-lime">Lasting change.</span></h1>
          <p className="mt-6 max-w-[430px] text-base leading-7 text-mist motion-safe:animate-rise [animation-delay:145ms] lg:text-lg">We work alongside communities across India to advance education, healthcare, women’s livelihoods, and a greener future.</p>
          <div className="mt-7 flex flex-wrap gap-2.5 motion-safe:animate-rise [animation-delay:220ms] sm:gap-3">
            <Link to="programs" className={solid}>Explore our work <Icon name="diagonal" size={18} /></Link>
            <Link to="donate" className={`${action} border border-white/35 text-cream hover:bg-white hover:text-night`}><Icon name="heart" size={18} /> Donate now</Link>
          </div>
          <div className="mt-6 flex flex-wrap gap-2 motion-safe:animate-rise [animation-delay:290ms]">
            {[['volunteer', 'Volunteer'], ['events', 'Events'], ['contact', 'Contact us']].map(([to, label]) => <Link key={to} to={to} className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/20 px-4 text-sm font-semibold text-[#d7e2d2] transition-colors hover:border-lime/60 hover:text-lime">{label}<Icon name="diagonal" size={14} /></Link>)}
          </div>
        </div>
        <WorldScene />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute bottom-3 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-[11px] font-bold tracking-[.2em] text-white/40 uppercase md:flex"><span>Scroll</span><Icon name="down" size={15} /></div>
    </section>
    <MetricBand floating />
    <section className={`${wrap} py-14 sm:py-[72px]`}>
      <div className="reveal-in-view mb-8 flex flex-wrap items-end justify-between gap-4">
        <div><Eyebrow>What we do</Eyebrow><h2 className={`${heading} mt-2`}>Four ways change grows.</h2><p className="mt-3 max-w-xl text-base leading-7 text-muted">From the classroom to the canopy, our programs are shaped by the people who lead them.</p></div>
        <Link to="programs" className={outline}>View All Programs <Icon name="diagonal" size={17} /></Link>
      </div>
      <div className="reveal-in-view"><ProgramCards /></div>
    </section>
    <section className="border-y border-line bg-[linear-gradient(115deg,#e9eddd,#f5f3e8)]">
      <div className={`${wrap} reveal-in-view grid items-center gap-8 py-14 lg:grid-cols-2 lg:gap-14`}>
        <div className="group relative overflow-hidden rounded-[1.6rem] shadow-lift"><Photo image="hero" alt="Three schoolgirls laughing together with notebooks" className={`aspect-[1.6] w-full object-[65%_center] ${zoom}`} /><div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(transparent,#0b1711cc)] p-5 pt-16"><p className="font-display text-lg font-semibold text-white">“Aangan means courtyard — a place to gather, share, and grow.”</p></div></div>
        <div><Eyebrow>Who we are</Eyebrow><h2 className={`${heading} mt-2`}>Change starts close to home.</h2><p className="mt-4 max-w-xl leading-7 text-muted">Our work begins by listening to the people who know their communities best. Local educators, health workers, and women-led groups shape every program we run.</p><Link to="mission" className={`${dark} mt-6`}>Read our story <Icon name="arrow" size={17} /></Link></div>
      </div>
    </section>
    <section className={`${wrap} py-14 sm:py-16`}>
      <div className="reveal-in-view mb-8"><Eyebrow>Voices from the field</Eyebrow><h2 className={`${heading} mt-2`}>People shaping their own change.</h2></div>
      <div className="grid gap-5 md:grid-cols-3">{voices.map(v => <figure key={v.name} className={`${card} p-6`}>
        <span aria-hidden="true" className="font-display text-5xl leading-none text-lime">“</span>
        <blockquote className="mt-1 text-[15px] leading-7 text-ink">{v.quote}</blockquote>
        <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4"><span className="grid size-10 place-items-center rounded-full bg-forest font-display text-sm font-bold text-lime">{v.name.split(' ').map(n => n[0]).join('')}</span><span><span className="block text-sm font-bold text-forest">{v.name}</span><span className="block text-xs text-muted">{v.role}</span></span></figcaption>
      </figure>)}</div>
    </section>
    <section className="border-y border-line bg-[linear-gradient(245deg,#f5f3e8,#e9eddd)]">
      <div className={`${wrap} py-14 sm:py-16`}>
        <div className="reveal-in-view mb-8 flex flex-wrap items-end justify-between gap-4">
          <div><Eyebrow>Upcoming</Eyebrow><h2 className={`${heading} mt-2`}>Community events</h2><p className="mt-3 max-w-xl text-base leading-7 text-muted">Sample events you could join or support — filter by cause and volunteer for one.</p></div>
          <Link to="events" className={outline}>All events <Icon name="diagonal" size={17} /></Link>
        </div>
        <div className="reveal-in-view"><Events /></div>
      </div>
    </section>
    <section className={`${wrap} py-14`}><div className="reveal-in-view"><Eyebrow>From the field</Eyebrow><h2 className={`${heading} mt-2 mb-7`}>Stories of change</h2></div><StoryCards /></section>
    <GetInvolvedBanner />
  </>
}
