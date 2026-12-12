const unit = value => Math.min(1, Math.max(0, value))
const ease = value => value * value * (3 - 2 * value)
const mix = (from, to, progress) => from + (to - from) * progress

export { pieceTapDuration, pieceTapScale } from './piece-tap-curve.js'

export const spawnLandingPoint = 0.68

export function spawnDuration(configuredDuration) {
  return Math.max(480, Math.min(660, configuredDuration * 1.5))
}

export function spawnPose(from, to, cellWidth, elapsed, duration) {
  const t = unit(elapsed / duration)
  if (t < spawnLandingPoint) {
    const flight = t / spawnLandingPoint
    const travel = ease(flight)
    const lift = Math.sin(Math.PI * flight) * cellWidth * 0.57
    return {
      x: mix(from.x, to.x, travel),
      y: mix(from.y, to.y, travel) - lift,
      scale: mix(0.20, 1, 1 - (1 - flight) ** 2),
    }
  }

  const settle = (t - spawnLandingPoint) / (1 - spawnLandingPoint)
  let scale
  if (settle < 0.32) scale = mix(1, 1.20, ease(settle / 0.32))
  else if (settle < 0.70) scale = mix(1.20, 0.94, ease((settle - 0.32) / 0.38))
  else scale = mix(0.94, 1, ease((settle - 0.70) / 0.30))
  return { ...to, scale }
}

export function drawAtScale(ctx, box, scale, paint) {
  if (scale === 1) return paint()
  const x = box.x + box.w / 2
  const y = box.y + box.h * 0.58
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(scale, scale)
  ctx.translate(-x, -y)
  try {
    return paint()
  } finally {
    ctx.restore()
  }
}

function paintStar(ctx, x, y, radius, opacity, outline = true) {
  ctx.globalAlpha = opacity
  ctx.lineWidth = Math.max(0.8, radius * 0.22)
  ctx.lineJoin = 'round'
  ctx.strokeStyle = '#da8b25'
  ctx.fillStyle = outline ? '#fff8de' : '#fff'
  ctx.beginPath()
  ctx.moveTo(x, y - radius)
  ctx.quadraticCurveTo(x + radius * 0.18, y - radius * 0.18, x + radius * 0.85, y)
  ctx.quadraticCurveTo(x + radius * 0.18, y + radius * 0.18, x, y + radius)
  ctx.quadraticCurveTo(x - radius * 0.18, y + radius * 0.18, x - radius * 0.85, y)
  ctx.quadraticCurveTo(x - radius * 0.18, y - radius * 0.18, x, y - radius)
  ctx.closePath()
  if (outline) ctx.stroke()
  ctx.fill()
}

const producerStars = [
  [0.22, 0.35, 0, 0.17],
  [0.68, 0.28, 560, 0.15],
  [0.56, 0.77, 1120, 0.16],
]

export function drawProducerSparkles(ctx, box, now, phaseOffset) {
  const time = now * 1.2 + phaseOffset
  ctx.save()
  ctx.shadowColor = 'rgba(246, 255, 255, 0.8)'
  ctx.shadowBlur = box.w * 0.085
  for (const [x, y, delay, size] of producerStars) {
    const t = (((time - delay) % 1680 + 1680) % 1680) / 1030
    if (t <= 0 || t >= 1) continue
    const glow = Math.sin(Math.PI * t)
    const cx = box.x + box.w * (x + t * 0.09)
    const cy = box.y + box.h * (y - t * 0.11)
    paintStar(ctx, cx, cy, box.w * size * (0.68 + glow * 0.32), glow, false)
    ctx.globalAlpha = glow * 0.64
    ctx.beginPath()
    ctx.arc(cx + box.w * 0.14, cy - box.h * 0.09, box.w * 0.025, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()
}

export function producerEnergyBadgeRect(cell, aspectRatio) {
  const w = cell.w * 0.27
  const h = w / aspectRatio
  return { x: cell.x + cell.w * 0.79, y: cell.y + cell.h * 1.08 - h, w, h }
}

const landingSparks = [
  [-0.84, -0.34], [-0.48, -0.78], [0.22, -0.87],
  [0.79, -0.41], [0.85, 0.37], [-0.77, 0.43],
]

export function drawSpawnLanding(ctx, box, age, duration) {
  const t = age / duration
  if (t < 0 || t >= 1) return
  const x = box.x + box.w / 2
  const y = box.y + box.h * 0.55
  const spread = box.w * (0.31 + 0.27 * (1 - (1 - t) ** 2))
  const opacity = (1 - t) ** 2
  ctx.save()
  ctx.globalAlpha = opacity * 0.76
  const glow = ctx.createRadialGradient(x, y, 0, x, y, spread)
  glow.addColorStop(0, '#fffef3')
  glow.addColorStop(0.55, '#fff5ccab')
  glow.addColorStop(1, '#fff5cc00')
  ctx.fillStyle = glow
  ctx.fillRect(x - spread, y - spread, spread * 2, spread * 2)
  for (const [dx, dy] of landingSparks) {
    paintStar(ctx, x + dx * spread, y + dy * spread, box.w * (0.07 - 0.04 * t), opacity, false)
  }
  ctx.restore()
}

const mergeStars = [
  [-0.77, -0.40, 0.18], [-0.41, -0.79, 0.14], [0.33, -0.72, 0.18],
  [0.78, -0.30, 0.15], [0.65, 0.39, 0.17], [-0.62, 0.41, 0.13],
]

export function drawMergeSparkles(ctx, box, age, duration) {
  const t = unit(age / duration)
  if (t === 0 || t === 1) return
  const spread = 0.28 + 0.72 * (1 - (1 - t) ** 2)
  const opacity = Math.min(1, t * 10) * (1 - t ** 2)
  const x = box.x + box.w / 2
  const y = box.y + box.h * 0.45
  ctx.save()
  for (const [dx, dy, size] of mergeStars) {
    paintStar(ctx, x + dx * box.w * spread, y + dy * box.h * spread,
      box.w * size * (0.75 + 0.25 * Math.sin(Math.PI * t)), opacity)
  }
  ctx.restore()
}

export const vortexCloseMs = 230

export function vortexOpenness(vortex, now) {
  const target = vortex.closing ? 0 : 1
  const duration = vortex.closing ? vortexCloseMs : 320
  return mix(vortex.from, target, ease(unit((now - vortex.changed) / duration)))
}

export function drawMergeVortex(ctx, cell, age, openness) {
  if (openness <= 0) return
  const strength = Math.sqrt(openness)
  const radius = cell.w * (.77 + .035 * Math.sin(age / 210))
  const turn = age / 620
  ctx.save()
  ctx.translate(cell.x + cell.w / 2, cell.y + cell.h * .51)
  const size = mix(.38, 1, openness)
  ctx.scale(size, size * .86)
  ctx.globalAlpha *= strength

  // Let the light establish the portal before the dark center becomes visible.
  ctx.save()
  ctx.globalAlpha *= ease(unit((openness - .46) / .54))

  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 1.45)
  glow.addColorStop(0, '#120b20')
  glow.addColorStop(.33, '#211035')
  glow.addColorStop(.52, '#55288edb')
  glow.addColorStop(.77, '#9c63e67a')
  glow.addColorStop(1, '#b489ff00')
  ctx.fillStyle = glow
  ctx.fillRect(-radius * 1.45, -radius * 1.45, radius * 2.9, radius * 2.9)
  ctx.restore()

  const wind = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 1.55)
  wind.addColorStop(0, '#b779ff00')
  wind.addColorStop(.26, '#9b57ff15')
  wind.addColorStop(.36, '#d3a3ffdc')
  wind.addColorStop(.50, '#eddaffee')
  wind.addColorStop(.72, '#bb8cfbd1')
  wind.addColorStop(1, '#b58cff00')
  ctx.fillStyle = wind

  // Each tapered gust curls inward as it travels, with staggered lifetimes.
  for (let index = 0; index < 9; index++) {
    const phase = (age / (920 + index * 31) + index * .173) % 1
    const angle = index * 2.4 + turn + phase * 2.15
    const head = 1.45 - 1.09 * phase
    const length = .38 + (index % 3) * .11
    ctx.beginPath()
    for (const edge of [1, -1]) {
      for (let point = 0; point <= 16; point++) {
        const t = (edge === 1 ? point : 16 - point) / 16
        const distance = radius * (head + length * t + edge * .095 * Math.sin(t * Math.PI))
        const direction = angle - 1.25 * t
        const x = Math.cos(direction) * distance
        const y = Math.sin(direction) * distance
        if (edge === 1 && point === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
    }
    ctx.closePath()
    ctx.save()
    ctx.globalAlpha *= Math.sin(phase * Math.PI) * (index % 3 === 0 ? .95 : .63)
    ctx.fill()
    ctx.restore()
  }

  const starAlpha = ctx.globalAlpha
  ctx.shadowColor = '#ba87ff'
  ctx.shadowBlur = cell.w * .075
  for (let index = 0; index < 11; index++) {
    const t = (age / (1020 + index * 35) + index * .137) % 1
    const angle = index * 2.4 + turn + t * 1.9
    const distance = radius * (1.48 - 1.1 * t)
    const twinkle = Math.sin(t * Math.PI) * (.45 + .55 * Math.sin(t * Math.PI * 4) ** 2)
    paintStar(ctx, Math.cos(angle) * distance, Math.sin(angle) * distance,
      radius * (.045 + .044 * twinkle) * (index % 3 === 0 ? 1.28 : .77), starAlpha * twinkle, false)
  }
  ctx.restore()
}
