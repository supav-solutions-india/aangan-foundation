import { articles, programs } from '../../content'
import { Icon } from '../../lib/icons'
import { Link, Photo } from '../../lib/primitives'
import { card, dark, readLink, wrap, zoom } from '../../lib/theme'

export function StoryCards() {
  return <div className="grid gap-5 md:grid-cols-3">{articles.map((article) => <article key={article.id} className={card}>
    <Link to={`news/${article.id}`} className="relative block overflow-hidden focus-visible:-outline-offset-4"><Photo image={article.image} alt={programs.find(p => p.image === article.image)?.alt || 'A community program'} className={`aspect-[1.85] w-full ${zoom}`} /><span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-sm font-bold text-forest">{article.category}</span></Link>
    <div className="flex flex-1 flex-col p-5"><h3 className="font-display text-2xl font-semibold">{article.title}</h3><p className="mt-2 mb-3 text-sm leading-6 text-muted">{article.intro}</p><Link to={`news/${article.id}`} className={`${readLink} mt-auto`}>Read story <span className="sr-only">: {article.title}</span><Icon name="arrow" size={17} /></Link></div>
  </article>)}</div>
}

export function GetInvolvedBanner() {
  return <section className={`${wrap} pb-12 sm:pb-16`}><div className="reveal-in-view relative isolate flex flex-wrap items-center justify-between gap-6 overflow-hidden rounded-3xl bg-lime px-6 py-10 text-deep sm:px-10 sm:py-12"><div aria-hidden="true" className="pointer-events-none absolute -right-12 -bottom-45 -z-10 hidden size-96 rounded-full border-[36px] border-forest/10 sm:block" /><div><h2 className="font-display text-3xl font-semibold sm:text-4xl">Be part of the change.</h2><p className="mt-2 leading-7">Give your time, support a program, or help spread the word.</p></div><Link to="get-involved" className={dark}>Get involved <Icon name="arrow" size={17} /></Link></div></section>
}
