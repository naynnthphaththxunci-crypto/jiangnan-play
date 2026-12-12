const sceneWidth = 1080
const sceneHeight = 578
const source = { x: 984, y: 283 }
const fullTurn = 2 * Math.PI

// Give each mote its own lifetime and phase so the scene never restarts in sync.
let seed = 0x483a51
function sample() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
  return seed / 4294967296
}

const dust = Array.from({ length: 81 }, (_, index) => {
  const nearLamp = index < 21
  return {
    x: nearLamp ? 74 + sample() * 234 : 375 + sample() * 681,
    y: nearLamp ? 78 + sample() * 320 : 142 + sample() * 418,
    radius: 2.1 + sample() ** 1.45 * 4.8,
    phase: sample(),
    lifetime: 7 + sample() * 12,
    travel: 23 + sample() * 117,
    lift: 13 + sample() * 46,
    sway: 5 + sample() * 13,
    opacity: 0.47 + sample() * 0.49,
    nearLamp,
  }
})

function glow(ctx, x, y, width, height, angle, strength, color) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(angle)
  ctx.scale(width, height)
  const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 1)
  gradient.addColorStop(0, color)
  gradient.addColorStop(1, 'transparent')
  ctx.globalAlpha = strength
  ctx.fillStyle = gradient
  ctx.fillRect(-1, -1, 2, 2)
  ctx.restore()
}

// Keep the displacement below the horizon and above the foreground railing.
const waterOutline = [
  [514, 371], [711, 371], [776, 376], [884, 376], [934, 367],
  [1000, 367], [1004, 397], [1080, 397], [1080, 426], [1045, 429],
  [1030, 449], [978, 449], [955, 442], [918, 452], [877, 442],
  [813, 437], [762, 429], [720, 431], [647, 435], [595, 420], [514, 419],
]
const wavelets = Array.from({ length: 40 }, () => ({
  x: 513 + sample() * 567,
  y: 372 + sample() * 83,
  length: 9 + sample() * 43,
  phase: sample() * fullTurn,
  speed: 0.65 + sample() * 0.76,
}))

function drawWater(ctx, image, seconds) {
  if (!image?.naturalWidth) return
  ctx.save()
  ctx.beginPath()
  ctx.moveTo(...waterOutline[0])
  for (const point of waterOutline.slice(1)) ctx.lineTo(...point)
  ctx.closePath()
  ctx.clip()

  ctx.globalAlpha = 0.66
  for (let y = 366; y < 455; y += 3) {
    const depth = (y - 366) / 89
    const shift = Math.sin(seconds * 1.7 + y * 0.28) * (1 + depth * 2.5)
    ctx.drawImage(image, 507 + shift, y, 573 - shift, 3, 507, y, 573, 3)
  }

  ctx.lineCap = 'round'
  for (const wave of wavelets) {
    const phase = seconds * wave.speed + wave.phase
    const x = wave.x + Math.sin(phase) * 15
    const y = wave.y + Math.cos(phase) * 2
    const warm = Math.max(0, 1 - Math.abs(x - source.x) / 132)
    ctx.globalAlpha = (0.035 + warm * 0.17) * (0.5 + 0.5 * Math.sin(phase))
    ctx.strokeStyle = warm > 0.3 ? '#ffdb92' : '#bddbe6'
    ctx.lineWidth = 1.2 + warm * 1.1
    ctx.beginPath()
    ctx.moveTo(x - wave.length / 2, y)
    ctx.lineTo(x + wave.length / 2, y)
    ctx.stroke()
  }
  ctx.restore()
}

function sunlightAt(now) {
  const seconds = now / 1000
  return 0.76 + 0.19 * Math.sin(seconds * 0.9) + 0.05 * Math.sin(seconds * 1.31)
}

export function drawSunlitTable(ctx, box, now) {
  ctx.save()
  ctx.translate(box.x, box.y)
  ctx.scale(box.w / sceneWidth, box.h / 108)
  ctx.beginPath()
  ctx.rect(0, 0, sceneWidth, 108)
  ctx.clip()
  ctx.globalCompositeOperation = 'screen'
  const sunlight = sunlightAt(now)
  glow(ctx, 930, 41, 500, 86, 0.035, 0.5 * sunlight, '#ffbd65')
  glow(ctx, 876, 38, 305, 23, -0.055, 0.30 * sunlight, '#ffe1a3')
  ctx.restore()
}

let spriteLayer

export function drawSunlitSprite(ctx, box, exposure, now, draw) {
  const scale = Math.max(1, Math.abs(ctx.getTransform().a))
  const width = Math.ceil(box.w * scale)
  const height = Math.ceil(box.h * scale)
  if (width <= 0 || height <= 0) return

  spriteLayer ??= new OffscreenCanvas(width, height)
  if (spriteLayer.width < width) spriteLayer.width = width
  if (spriteLayer.height < height) spriteLayer.height = height

  const layer = spriteLayer.getContext('2d')
  layer.resetTransform()
  // Filtering a cropped sprite can sample beyond its last pixel into the reused buffer.
  layer.clearRect(0, 0, spriteLayer.width, spriteLayer.height)
  layer.save()
  layer.scale(width / box.w, height / box.h)
  layer.translate(-box.x, -box.y)
  draw(layer)
  layer.restore()

  const light = Math.min(1, Math.max(0.35, exposure)) * sunlightAt(now)
  const tint = layer.createLinearGradient(width, height * 0.12, width * 0.05, height * 0.78)
  tint.addColorStop(0, `rgba(255,222,156,${0.45 * light})`)
  tint.addColorStop(0.45, `rgba(255,188,105,${0.17 * light})`)
  tint.addColorStop(0.77, 'rgba(255,190,114,0)')
  tint.addColorStop(1, `rgba(58,43,48,${0.12 * light})`)
  layer.globalCompositeOperation = 'source-atop'
  layer.fillStyle = tint
  layer.fillRect(0, 0, width, height)
  layer.globalCompositeOperation = 'source-over'
  ctx.drawImage(spriteLayer, 0, 0, width, height, box.x, box.y, box.w, box.h)
}

export function drawTableItemShadow(ctx, box, now) {
  const { x, y, w, h } = box
  const sunlight = sunlightAt(now)
  glow(ctx, x + w * 0.34, y + h * 0.87, w * 0.43, h * 0.13, -0.13,
    0.23 + 0.25 * sunlight, '#301d18')
  glow(ctx, x + w * 0.49, y + h * 0.81, w * 0.28, h * 0.075, 0,
    0.43, '#231613')
}

export function drawMergeAtmosphere(ctx, backdrop, backgroundImage, now) {
  const seconds = now / 1000
  const sunlight = sunlightAt(now)
  const rayTilt = -0.37 + 0.072 * Math.sin(seconds * 0.53)
  const raySlope = Math.tan(rayTilt)

  ctx.save()
  ctx.translate(backdrop.x, backdrop.y)
  ctx.scale(backdrop.w / sceneWidth, backdrop.h / 2340)
  ctx.beginPath()
  ctx.rect(0, 0, sceneWidth, sceneHeight)
  ctx.clip()

  drawWater(ctx, backgroundImage, seconds)

  ctx.globalCompositeOperation = 'screen'
  glow(ctx, source.x, source.y, 213, 158, 0, 0.78 * sunlight, '#ffc875')
  glow(ctx, source.x, source.y, 65, 48, 0, 0.9 * sunlight, '#fff2b4')
  glow(ctx, source.x - 251, source.y + 251 * -raySlope, 367, 42, rayTilt, 0.63 * sunlight, '#ffcf82')
  glow(ctx, source.x - 162, source.y + 105, 240, 25, rayTilt - 0.22, 0.50 * sunlight, '#ffe6aa')
  glow(ctx, source.x - 147, source.y - 31, 230, 22, rayTilt + 0.58, 0.39 * sunlight, '#ffe3a0')
  // The edge of the setting sun also catches the left arch and the vines.
  const leftLightY = 397 + 12 * Math.sin(seconds * 0.53)
  glow(ctx, 571, leftLightY - 21, 478, 65, -0.20, 0.39 * sunlight, '#ffc778')
  glow(ctx, 336, leftLightY, 196, 166, -0.22, 0.57 * sunlight, '#ffd59a')
  glow(ctx, 370, leftLightY + 12, 70, 132, -0.23, 0.29 * sunlight, '#ffe3ad')
  ctx.globalCompositeOperation = 'source-over'

  ctx.fillStyle = '#fffaf2'
  for (const mote of dust) {
    const age = (seconds / mote.lifetime + mote.phase) % 1
    const drift = age * fullTurn + mote.phase * fullTurn
    const x = mote.x + (0.5 - age) * mote.travel + Math.sin(drift) * mote.sway
    const y = mote.y + (0.5 - age) * mote.lift + Math.cos(drift) * mote.sway * 0.6
    const edge = Math.max(0, Math.min(1, x / 36, (sceneWidth - x) / 36, y / 36, (sceneHeight - y) / 36))
    const rayY = source.y + (x - source.x) * raySlope
    const illumination = mote.nearLamp
      ? 0.55 + 0.4 * Math.max(0, 1 - Math.hypot(x - 112, y - 120) / 220)
      : 0.43 + 0.57 * sunlight * Math.max(0, 1 - Math.abs(y - rayY) / 130)

    ctx.globalAlpha = Math.sin(Math.PI * age) ** 2 * edge * illumination * mote.opacity
    ctx.beginPath()
    ctx.arc(x, y, mote.radius, 0, fullTurn)
    ctx.fill()
  }
  ctx.restore()
}
