import type { ReactNode } from 'react'
import { Eyebrow, Link } from '../../lib/primitives'
import { panel, readLink, wrap } from '../../lib/theme'
import { Icon } from '../../lib/icons'

export function PageHero({ meta, parent, image }: { meta: [string, string, string]; parent?: [string, string]; image?: string }) {
  return <section className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_90%_40%,#253c22,#0b1711_65%)] text-cream"><div aria-hidden="true" className="pointer-events-none absolute -right-16 -bottom-52 -z-10 hidden size-[460px] rounded-full border border-lime/30 before:absolute before:inset-8 before:rounded-full before:border before:border-dashed before:border-lime/30 after:absolute after:inset-16 after:rounded-full after:border after:border-lime/25 sm:block" />
    {image && <img src={`${import.meta.env.BASE_URL}images/${image}.webp`} alt="" aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 w-[42%] object-cover opacity-[.16] [mask-image:linear-gradient(to_left,black_35%,transparent)]" />}
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(100deg,#0b1711_30%,transparent_75%)]" />
    <div className={`${wrap} py-12 sm:py-16`}>
      <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-sm text-[#e0e9d8]"><Link to="home" className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-4 hover:border-lime/60 hover:text-lime">Home</Link>{parent && <><span aria-hidden="true" className="text-white/40">/</span><Link to={parent[0]} className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-4 hover:border-lime/60 hover:text-lime">{parent[1]}</Link></>}<span aria-hidden="true" className="text-white/40">/</span><span aria-current="page" className="rounded-full bg-white/10 px-4 py-2.5 font-semibold text-lime">{meta[0]}</span></nav>
      <div className="motion-safe:animate-rise"><Eyebrow light>{meta[0]}</Eyebrow><h1 className="mt-3 max-w-4xl font-display text-4xl leading-[1.05] font-semibold tracking-tight sm:text-6xl">{meta[1]}</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-[#edf4e7]">{meta[2]}</p></div>
    </div></section>
}

export function PageSection({ children }: { children: ReactNode }) {
  return <div className={`${wrap} py-10 sm:py-14`}>{children}</div>
}

export function InfoGrid({ items }: { items: { title: string; description: string; to?: string; cta?: string; icon?: string }[] }) {
  return <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{items.map(({ title, description, to, cta, icon }) => <article key={title} className={`${panel} group relative flex flex-col overflow-hidden transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:border-forest/40 hover:shadow-lift`}>
    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[linear-gradient(90deg,#daf777,#4d7c0f)] transition-transform duration-300 group-hover:scale-x-100" />
    {icon && <span className="mb-4 grid size-11 place-items-center rounded-xl bg-[#e9efdc] text-forest transition-colors duration-300 group-hover:bg-forest group-hover:text-lime"><Icon name={icon} /></span>}
    <h2 className="font-display text-2xl font-semibold">{title}</h2><p className="mt-3 mb-2 leading-7 text-muted">{description}</p>
    {to && <Link to={to} className={`${readLink} mt-auto`}>{cta || title} <Icon name="arrow" size={17} /></Link>}
  </article>)}</div>
}
