/** Velocity tilt for `.tilt` cards and magnetic pull for `.magnetic` buttons (mouse only). */
export function enableTilt() {
  const allowed = window.matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover)')
  let card: HTMLElement | null = null
  let button: HTMLElement | null = null
  let lastX = 0, lastY = 0, settle = 0
  const clamp = (value: number) => Math.max(-9, Math.min(9, value))
  const reset = () => {
    if (card) card.style.transform = ''
    if (button) button.style.translate = ''
  }
  document.addEventListener('pointermove', event => {
    const target = allowed.matches && event.pointerType === 'mouse' ? event.target as Element : null
    const nextCard = target?.closest<HTMLElement>('.tilt') ?? null
    const nextButton = target?.closest<HTMLElement>('.magnetic') ?? null
    if (nextCard !== card || nextButton !== button) reset()
    card = nextCard
    button = nextButton
    if (card) {
      card.style.transform = `perspective(900px) rotateX(${clamp((event.clientY - lastY) * .5)}deg) rotateY(${clamp((lastX - event.clientX) * -.5)}deg)`
      clearTimeout(settle)
      settle = window.setTimeout(() => { if (card) card.style.transform = '' }, 120)
    }
    if (button) {
      const r = button.getBoundingClientRect()
      button.style.translate = `${(event.clientX - r.left - r.width / 2) * .14}px ${(event.clientY - r.top - r.height / 2) * .22}px`
    }
    lastX = event.clientX
    lastY = event.clientY
  }, { passive: true })
}
