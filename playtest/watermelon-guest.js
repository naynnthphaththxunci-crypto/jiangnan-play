import { sequences } from './watermelon-art/frames.js'
import { drawSunlitSprite } from './merge-atmosphere.js'

const frameRate = 24
const sheets = {}
let loadPromise
let ready = false

export function loadWatermelonGuest() {
  loadPromise ??= Promise.all(Object.entries(sequences).map(async ([name, sequence]) => {
    const images = sequence.files.map(file => {
      const image = new Image()
      image.src = new URL(`./watermelon-art/${file}`, import.meta.url).href
      return image
    })
    await Promise.all(images.map(image => image.decode()))
    sheets[name] = images
  })).then(() => { ready = true }).catch(() => {})
  return loadPromise
}

export function drawWatermelonGuest(ctx, fx, order, slot, scale, exposure, now) {
  if (!ready) return false
  if (fx.watermelonGuest?.orderId !== order.id) {
    fx.watermelonGuest = { orderId: order.id, startedAt: now }
  }

  const elapsedFrames = Math.max(0, Math.floor((now - fx.watermelonGuest.startedAt) * frameRate / 1000))
  const entranceLength = sequences.entrance.frames.length
  const name = elapsedFrames < entranceLength ? 'entrance' : 'idle'
  const frames = sequences[name].frames
  const index = name === 'entrance' ? elapsedFrames : (elapsedFrames - entranceLength) % frames.length
  const frame = frames[index]
  // The first entrance frames are transparent while the guest is off-screen.
  if (!frame) return true

  const [sheet, sx, sy, sw, sh, x, y, w, h] = frame
  // The PSD places the first tray at (5, 555), so the guest follows order scrolling.
  const box = { x: slot.x + (x - 5) * scale, y: slot.y + (y - 555) * scale, w: w * scale, h: h * scale }
  drawSunlitSprite(ctx, box, exposure, now, layer => {
    layer.drawImage(sheets[name][sheet], sx, sy, sw, sh, box.x, box.y, box.w, box.h)
  })
  return true
}
