import * as T from 'three'

const limit = .48 // radians: far enough to read as 3D without stretching the artwork
const image = (name: string) => new T.TextureLoader().loadAsync(`${import.meta.env.BASE_URL}images/${name}.webp`)

/** Turns the village artwork into a relief mesh, using a depth map for its shape. */
export async function createVillage(host: HTMLElement) {
  const [art, depth] = await Promise.all([image('world'), image('world-depth')])
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  art.colorSpace = T.SRGBColorSpace
  art.anisotropy = renderer.capabilities.getMaxAnisotropy()

  const size = 256
  const pixels = document.createElement('canvas').getContext('2d')!
  pixels.canvas.width = pixels.canvas.height = size
  pixels.drawImage(depth.image as HTMLImageElement, 0, 0, size, size)
  const data = pixels.getImageData(0, 0, size, size).data
  const geometry = new T.PlaneGeometry(10, 10, size - 1, size - 1)
  const points = geometry.attributes.position
  for (let i = 0; i < points.count; i++) points.setZ(i, (data[i * 4] / 255 - .5) * 3.2)

  const material = new T.MeshBasicMaterial({ map: art, alphaTest: .5, side: T.DoubleSide })
  const village = new T.Mesh(geometry, material)
  const scene = new T.Scene().add(village)
  const camera = new T.PerspectiveCamera(30, 1, .1, 100)
  camera.position.z = 19

  const canvas = renderer.domElement
  canvas.style.touchAction = 'pan-y'
  host.appendChild(canvas)

  let playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let target = 0, tilt = 0, time = 0, last = performance.now(), frame = 0, visible = true
  let drag: { x: number; y: number; moved: boolean } | null = null
  const clamp = T.MathUtils.clamp
  canvas.onpointerdown = e => { drag = { x: e.clientX, y: e.clientY, moved: false }; canvas.setPointerCapture(e.pointerId) }
  canvas.onpointermove = e => {
    if (!drag) return
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y
    if (Math.abs(dx) + Math.abs(dy) > 2) { drag.moved = true; playing = false }
    target = clamp(target + dx * .005, -limit, limit)
    tilt = clamp(tilt + dy * .003, -.16, .2)
    drag.x = e.clientX
    drag.y = e.clientY
  }
  canvas.onpointerup = () => { if (drag && !drag.moved) playing = !playing; drag = null }
  canvas.onpointercancel = () => { drag = null }

  const draw = (now: number) => {
    const delta = Math.min((now - last) / 1000, .05)
    last = now
    if (playing) { time += delta; target = Math.sin(time * .55) * limit * .85 }
    const ease = 1 - Math.exp(-delta * 5)
    village.rotation.y += (target - village.rotation.y) * ease
    village.rotation.x += (tilt - village.rotation.x) * ease
    village.position.y = Math.sin(time * .8) * .12
    renderer.render(scene, camera)
    frame = visible ? requestAnimationFrame(draw) : 0
  }
  const resize = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = host
    if (!w || !h) return
    renderer.setSize(w, h)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  })
  resize.observe(host)
  const watch = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible && !frame) { last = performance.now(); frame = requestAnimationFrame(draw) }
  })
  watch.observe(host)
  frame = requestAnimationFrame(draw)

  return {
    turn(angle: number) { playing = false; target = clamp(target + angle, -limit, limit) },
    toggle() { playing = !playing },
    dispose() {
      cancelAnimationFrame(frame)
      resize.disconnect()
      watch.disconnect()
      for (const item of [geometry, material, art, depth, renderer]) item.dispose()
      canvas.remove()
    },
  }
}
