import { useEffect, useRef, type ReactNode } from 'react'
import { programs } from '../../content'
import { Icon } from '../../lib/icons'
import { mouseMotion } from '../../lib/motion'
import { Link, Photo } from '../../lib/primitives'
import { card, readLink, zoom } from '../../lib/theme'

function TiltCard({ children }: { children: ReactNode }) {
  const previous = useRef<{ x: number; y: number; time: number } | null>(null)
  const settle = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(settle.current), [])
  const reset = (element: HTMLElement) => {
    previous.current = null
    element.style.removeProperty('--tilt-x')
    element.style.removeProperty('--tilt-y')
  }
  return <article className={`${card} motion-safe:transform-[perspective(900px)_rotateX(var(--tilt-x,0deg))_rotateY(var(--tilt-y,0deg))]`} onPointerMove={event => {
    if (!mouseMotion(event)) return
    const { currentTarget, clientX: x, clientY: y, timeStamp: time } = event
    const last = previous.current
    previous.current = { x, y, time }
    if (!last) return
    const delta = Math.max(time - last.time, 12)
    const clamp = (n: number) => Math.max(-3, Math.min(3, n))
    currentTarget.style.setProperty('--tilt-x', `${clamp((last.y - y) / delta * 2)}deg`)
    currentTarget.style.setProperty('--tilt-y', `${clamp((x - last.x) / delta * 2)}deg`)
    window.clearTimeout(settle.current)
    settle.current = window.setTimeout(() => reset(currentTarget), 100)
  }} onPointerLeave={({ currentTarget }) => {
    window.clearTimeout(settle.current)
    reset(currentTarget)
  }}>{children}</article>
}

export function ProgramCards() {
  return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
    {programs.map((p, index) => <TiltCard key={p.id}>
      <Link to={p.id} className="relative block overflow-hidden focus-visible:-outline-offset-4"><Photo image={p.image} alt={p.alt} className={`aspect-[1.55] w-full ${zoom}`} /><span aria-hidden="true" className="absolute top-3 right-3 rounded-full border border-white/25 bg-night/90 px-2.5 py-1 font-mono text-sm font-semibold text-lime">0{index + 1}</span></Link>
      <div className="relative flex flex-1 flex-col px-5 pt-7 pb-3">
        <span className="absolute -top-5 grid size-10 place-items-center rounded-lg border-2 border-white text-forest" style={{ background: p.tint }}><Icon name={p.icon} size={20} /></span>
        <h3 className="font-display text-[22px] leading-tight font-semibold">{p.title}</h3>
        <p className="mt-2 mb-3 text-sm leading-6 text-muted">{p.intro}</p>
        <Link to={p.id} className={`${readLink} mt-auto`}>Explore program <span className="sr-only">: {p.title}</span><Icon name="arrow" size={17} /></Link>
      </div>
    </TiltCard>)}
  </div>
}
