import { useEffect, useRef, useState } from 'react'
import { Photo } from '../../lib/primitives'

type Village = Awaited<ReturnType<typeof import('./Village').createVillage>>

export function WorldScene() {
  const host = useRef<HTMLDivElement>(null)
  const village = useRef<Village | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    import('./Village').then(async ({ createVillage }) => {
      if (cancelled || !host.current) return
      const created = await createVillage(host.current)
      if (cancelled) return created.dispose()
      village.current = created
      setReady(true)
    }).catch(() => {}) // the still artwork stays on screen
    return () => { cancelled = true; village.current?.dispose(); village.current = null }
  }, [])

  return <div className="relative mx-auto aspect-square w-full max-w-[660px]">
    <div ref={host} tabIndex={0} role="img" aria-label="Village with a schoolhouse and banyan tree. Arrow keys turn it; space starts or stops the motion." className="size-full cursor-grab active:cursor-grabbing" onKeyDown={e => {
      if (!['ArrowLeft', 'ArrowRight', ' '].includes(e.key)) return
      e.preventDefault()
      if (e.key === ' ') village.current?.toggle()
      else village.current?.turn(e.key === 'ArrowLeft' ? -.15 : .15)
    }} />
    {!ready && <div className="pointer-events-none absolute inset-0"><Photo image="world" alt="Village courtyard" className="size-full object-contain!" eager /></div>}
  </div>
}
