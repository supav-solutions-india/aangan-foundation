import { useEffect, useRef, useState } from 'react'
import { programs } from '../../content'
import { Icon } from '../../lib/icons'
import { Photo } from '../../lib/primitives'
import { card, zoom } from '../../lib/theme'

export function Gallery() {
  const [selected, setSelected] = useState<(typeof programs)[number] | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)
  useEffect(() => { if (selected && !dialog.current?.open) dialog.current?.showModal() }, [selected])
  return <>
    <div className="grid gap-5 sm:grid-cols-2">{programs.map((p) => <button key={p.id} type="button" className={`${card} w-full text-left`} onClick={(e) => { trigger.current = e.currentTarget; const r = e.currentTarget.getBoundingClientRect(); dialog.current!.style.transformOrigin = `${r.left + r.width / 2 < innerWidth / 2 ? 'left' : 'right'} ${r.top + r.height / 2 < innerHeight / 2 ? 'top' : 'bottom'}`; setSelected(p) }}>
      <span className="block w-full overflow-hidden"><Photo image={p.image} alt={p.alt} className={`aspect-video w-full ${zoom}`} /></span><span className="flex min-h-11 w-full items-center justify-between gap-3 p-4 font-bold text-forest">{p.title} <Icon name="diagonal" size={17} /></span>
    </button>)}</div>
    <dialog ref={dialog} aria-labelledby="gallery-title" className="fixed inset-0 m-auto w-[min(92vw,780px)] max-h-[90vh] overflow-auto rounded-2xl border border-line bg-white p-4 text-ink motion-safe:open:animate-menu-in sm:p-6" onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close() }} onClose={() => { setSelected(null); trigger.current?.focus() }}>
      {selected && <><div className="mb-3 flex items-center justify-between gap-3"><h2 id="gallery-title" className="font-display text-2xl font-semibold">{selected.title}</h2><button type="button" autoFocus className="grid size-11 place-items-center rounded-lg border border-line" aria-label="Close photo" onClick={() => dialog.current?.close()}><Icon name="close" /></button></div><Photo image={selected.image} alt={selected.alt} className="max-h-[65vh] w-full rounded-lg object-contain" /><p className="mt-3 text-sm text-muted">{selected.alt}</p></>}
    </dialog>
  </>
}
