import { useLayoutEffect, useRef, useState } from 'react'

export function GlidePills({ options, value, onChange, label, squash = true }: { options: string[]; value: string; onChange: (value: string) => void; label: string; squash?: boolean }) {
  const group = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState<{ x: number; y: number; width: number; height: number } | null>(null)
  const [pressed, setPressed] = useState(false)
  useLayoutEffect(() => {
    const root = group.current
    if (!root) return
    const read = () => {
      const selected = root.querySelector<HTMLButtonElement>('[aria-pressed="true"]')
      if (selected) {
        setPosition({ x: selected.offsetLeft, y: selected.offsetTop, width: selected.offsetWidth, height: selected.offsetHeight })
      } else setPosition(null)
    }
    read()
    const observer = new ResizeObserver(read)
    observer.observe(root)
    root.querySelectorAll('button').forEach(button => observer.observe(button))
    return () => observer.disconnect()
  }, [value])
  return <div ref={group} role="group" aria-label={label} className="relative isolate inline-flex max-w-full flex-wrap gap-1 rounded-3xl bg-[#e9efdc] p-1.5">
    {position && <span aria-hidden="true" className="pointer-events-none absolute top-0 left-0 -z-10 rounded-full bg-lime shadow-soft motion-safe:transition-[transform,width,height] motion-safe:duration-300 motion-safe:ease-out" style={{ width: position.width, height: position.height, transform: `translate(${position.x}px, ${position.y}px)` }} />}
    {options.map(option => <button type="button" key={option} aria-pressed={option === value} onClick={() => { if (value !== option) { setPressed(true); onChange(option) } }} className="min-h-11 rounded-full px-3.5 py-2 text-sm font-bold text-deep hover:bg-forest/10 sm:px-4">
      <span key={squash && pressed && value === option ? 'selected' : 'idle'} className={squash && pressed && value === option ? 'inline-block motion-safe:animate-squash' : 'inline-block'}>{option}</span>
    </button>)}
  </div>
}
