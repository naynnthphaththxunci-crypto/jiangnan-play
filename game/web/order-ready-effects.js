const fullTurn = 2 * Math.PI

export function syncReadyOrders(active, orders, isReady, now) {
  const ready = new Set()
  for (const order of orders) {
    if (!isReady(order)) continue
    ready.add(order.id)
    if (!active.has(order.id)) active.set(order.id, now)
  }
  for (const id of active.keys()) {
    if (!ready.has(id)) active.delete(id)
  }
}

export function readyButtonScale(age) {
  const t = Math.max(0, age)
  return 1 + 0.095 * (1 - Math.cos(t / 1120 * fullTurn)) / 2
}

export function paintReadyOrderGlow(ctx, guest, age) {
  if (age == null || guest.w <= 0 || guest.h <= 0) return
  const show = Math.min(1, Math.max(0, age) / 230)
  const opacity = show * show * (3 - 2 * show)
  if (!opacity) return
  const radius = Math.min(guest.w, guest.h) * 0.82
  ctx.save()
  ctx.translate(guest.x + guest.w * 0.5, guest.y + guest.h * 0.53)
  ctx.globalAlpha *= opacity
  const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, radius)
  halo.addColorStop(0, 'rgba(255,248,217,0.66)')
  halo.addColorStop(0.48, 'rgba(255,216,127,0.32)')
  halo.addColorStop(1, 'rgba(255,188,100,0)')
  ctx.fillStyle = halo
  ctx.fillRect(-radius, -radius, radius * 2, radius * 2)

  ctx.rotate(age / 9300 * fullTurn)
  const rays = ctx.createRadialGradient(0, 0, radius * 0.16, 0, 0, radius)
  rays.addColorStop(0, 'rgba(255,252,233,0.69)')
  rays.addColorStop(0.52, 'rgba(255,224,157,0.47)')
  rays.addColorStop(1, 'rgba(255,221,144,0)')
  ctx.fillStyle = rays
  ctx.beginPath()
  for (let i = 0; i < 12; i++) {
    const angle = i * fullTurn / 12
    const tip = radius * (i % 3 === 0 ? 1 : 0.86)
    const spread = i % 2 === 0 ? 0.13 : 0.072
    ctx.moveTo(0, 0)
    ctx.lineTo(Math.cos(angle - spread) * tip, Math.sin(angle - spread) * tip)
    ctx.lineTo(Math.cos(angle + spread) * tip, Math.sin(angle + spread) * tip)
    ctx.closePath()
  }
  ctx.fill()
  ctx.restore()
}
