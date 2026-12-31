import { useState, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react'
import { Icon } from './icons'

export const brand = 'Aangan Foundation'

export function Link({ to, children, className = '', ...props }: { to: string; children: ReactNode; className?: string; 'aria-current'?: 'page'; onClick?: () => void; onPointerMove?: (event: ReactPointerEvent<HTMLAnchorElement>) => void; onPointerLeave?: (event: ReactPointerEvent<HTMLAnchorElement>) => void }) {
  return <a href={`#/${to === 'home' ? '' : to}`} className={className} {...props}>{children}</a>
}

export function Logo({ footer = false }: { footer?: boolean }) {
  return <Link to="home" className="inline-flex min-h-12 shrink-0 items-center gap-1.5 sm:gap-2.5">
    <span className={`grid size-8 place-items-center rounded-full sm:size-10 ${footer ? 'bg-lime text-deep' : 'bg-forest text-lime'}`}>
      <svg aria-hidden="true" width="25" height="25" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 26V13m0 6C9 19 6 15 6 10c6 0 10 4 10 9Zm0-2c0-5 4-9 10-9 0 5-4 9-10 9Zm0-4C12 10 13 6 16 3c3 3 4 7 0 10ZM9 26h14" />
      </svg>
    </span>
    <span><span className="block font-display text-[19px] leading-[1.04] font-extrabold tracking-tight sm:text-[24px]">Aangan</span><span className="mt-1 block text-xs leading-none font-bold tracking-[.06em] uppercase sm:tracking-[.15em]">Foundation</span></span>
  </Link>
}

export function Photo({ image, alt, className = '', eager = false }: { image: string; alt: string; className?: string; eager?: boolean }) {
  const [failure, setFailure] = useState<string | null>(null)
  const [loaded, setLoaded] = useState<string | null>(null)
  return failure === image ? <div role="img" aria-label={`${alt} (image unavailable)`} className={`grid place-items-center bg-[#dbe6ce] p-4 text-center text-forest ${className}`}><span className="grid justify-items-center gap-2 text-sm"><Icon name="leaf" size={28} /> Image unavailable</span></div>
    : <img ref={node => { if (node?.complete && node.naturalWidth) setLoaded(image) }} onLoad={() => setLoaded(image)} className={`object-cover ${loaded === image ? 'handoff' : 'skeleton'} ${className}`} src={`${import.meta.env.BASE_URL}images/${image}.webp`} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} onError={() => setFailure(image)} />
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <div className={`inline-flex items-center gap-2 text-sm font-bold tracking-[.16em] uppercase ${light ? 'text-lime' : 'text-forest'}`}><Icon name="leaf" size={17} /> {children}</div>
}
