import type { PointerEvent as ReactPointerEvent } from 'react'

export function mouseMotion(event: ReactPointerEvent<HTMLElement>) {
  return event.pointerType === 'mouse' && window.matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover)').matches
}
