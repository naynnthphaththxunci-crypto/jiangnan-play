const art = new Map()
export function loadLevelArt() {
  return ['badge', 'energy-chest', 'welcome', 'tray', 'count', 'arrow'].map(name => {
    const image = new Image()
    image.src = new URL(`./level-ui/${name}.webp`, import.meta.url).href
    art.set(name, image)
    return image
  })
}

export function drawLevelArt(ctx, name, box, stretch = false) {
  const image = art.get(name)
  if (!image?.naturalWidth) return false
  const scale = Math.min(box.w / image.naturalWidth, box.h / image.naturalHeight)
  const w = stretch ? box.w : image.naturalWidth * scale, h = stretch ? box.h : image.naturalHeight * scale
  ctx.drawImage(image, box.x + (box.w - w) / 2, box.y + (box.h - h) / 2, w, h)
  return true
}

const clamp = value => Math.max(0, Math.min(1, value))
const pop = progress => {
  const t = clamp(progress)
  return 1 + 2.65 * (t - 1) ** 3 + 1.65 * (t - 1) ** 2
}

const rewardDelay = 480
const rewardSpacing = 145
export const levelReadyMs = count => count ? rewardDelay + (count - 1) * rewardSpacing + 260 : 480
export const flightDuration = 440
export const flightSpacing = 140

function text(ctx, label, x, y, size, outline = '#136493', width = 10000) {
  ctx.save()
  ctx.font = `800 ${size}px system-ui,sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.lineJoin = 'round'
  ctx.lineWidth = Math.max(2, size * .15)
  ctx.strokeStyle = outline
  ctx.fillStyle = '#fff8eb'
  ctx.strokeText(label, x, y, width)
  ctx.fillText(label, x, y, width)
  ctx.restore()
}

function centered(ctx, box, scale, angle, paint) {
  const x = box.x + box.w / 2, y = box.y + box.h / 2
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(angle)
  ctx.scale(scale, scale)
  ctx.translate(-x, -y)
  paint()
  ctx.restore()
}

export function levelRewardBox(frame, index, count) {
  const columns = Math.min(4, count)
  const size = Math.min(76, frame.w * .68 / Math.max(3, columns) * .82)
  const row = Math.floor(index / columns)
  const rowCount = Math.min(columns, count - row * columns)
  const pitch = size * 1.32
  return { x: frame.w / 2 + (index % columns - (rowCount - 1) / 2) * pitch - size / 2,
    y: frame.h * .51 + row * size * 1.35, w: size, h: size }
}

function rays(ctx, box, time) {
  const radius = box.w * .75
  ctx.save()
  ctx.translate(box.x + box.w / 2, box.y + box.h / 2)
  ctx.rotate(time / 1500)
  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, radius)
  glow.addColorStop(0, '#ffe78d9c')
  glow.addColorStop(1, '#ffd36900')
  ctx.fillStyle = glow
  for (let index = 0; index < 8; index++) {
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.arc(0, 0, radius, 0, .31)
    ctx.fill()
    ctx.rotate(Math.PI / 4)
  }
  ctx.restore()
}

export function drawLevelUp(ctx, frame, modal, age, drawReward) {
  ctx.fillStyle = 'rgba(12,10,8,.64)'
  ctx.fillRect(0, 0, frame.w, frame.h)
  const width = Math.min(220, frame.w * .41)
  const badge = { x: (frame.w - width) / 2, y: frame.h * .20, w: width, h: width * .81 }
  const t = clamp(age / 390)
  const burst = (age - 105) / 510
  if (burst >= 0 && burst < 1) {
    ctx.save()
    ctx.globalAlpha = (1 - burst) ** 1.4
    for (let i = 0; i < 24; i++) {
      const angle = i * 2.39996
      const r = width * (.17 + burst * (.41 + i % 5 * .055))
      ctx.fillStyle = ['#fff1a4', '#ffb85f', '#ff9fb0', '#92e5ff'][i % 4]
      ctx.beginPath()
      ctx.arc(frame.w / 2 + Math.cos(angle) * r, badge.y + width * .34 + Math.sin(angle) * r + 22 * burst ** 2, 1.5 + (i % 3) * .65, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.restore()
  }
  centered(ctx, badge, Math.max(.04, pop(t)), -.62 * (1 - t) ** 2, () => {
    drawLevelArt(ctx, 'badge', badge)
    text(ctx, String(modal.level), frame.w / 2, badge.y + badge.h * .405, width * .29)
  })
  const rewards = modal.rewards.filter(reward => reward.id !== 'gift')
  rewards.forEach((reward, index) => {
    const elapsed = age - rewardDelay - index * rewardSpacing
    if (elapsed < 0) return
    const box = levelRewardBox(frame, index, rewards.length)
    centered(ctx, box, Math.max(.04, pop(elapsed / 240)), 0, () => {
      rays(ctx, box, elapsed)
      drawReward(reward, box)
      text(ctx, `×${reward.energy ?? reward.gems ?? reward.amount ?? reward.count ?? 1}`, box.x + box.w / 2, box.y + box.h * 1.14, box.w * .33)
    })
  })
  if (age >= levelReadyMs(rewards.length)) text(ctx, '点击任意处继续', frame.w / 2, frame.h * .73, 17, '#292031')
}

export function drawRewardEntry(ctx, box, count, now, drawItem) {
  drawLevelArt(ctx, 'tray', box)
  const content = { x: box.x + box.w * .16, y: box.y + box.h * .15, w: box.w * .68, h: box.h * .69 }
  const breath = 1 + .055 * Math.sin(now / 260)
  centered(ctx, content, breath, 0, () => drawItem(content))
  const badge = { x: box.x + box.w * .70, y: box.y - box.h * .07, w: box.w * .36, h: box.h * .32 }
  drawLevelArt(ctx, 'count', badge)
  text(ctx, String(count), badge.x + badge.w / 2, badge.y + badge.h / 2, badge.h * .64, '#a32628')
  const t = (now % 1120) / 1120
  const down = t < .37 ? Math.sin(t / .37 * Math.PI / 2) : t < .68 ? Math.cos((t - .37) / .31 * Math.PI / 2) : 0
  const squash = Math.max(0, 1 - Math.abs(t - .37) / .115)
  const w = box.w * .40, h = box.h * .47
  drawLevelArt(ctx, 'arrow', { x: box.x + box.w * .67 - w * .08 * squash,
    y: box.y + box.h * .65 + down * box.h * .17 + h * .16 * squash,
    w: w * (1 + .16 * squash), h: h * (1 - .24 * squash) }, true)
}

export const diamondClaimMs = 540
export function diamondClaimButton(frame) {
  return { x: frame.w / 2 - 70, y: frame.h * .64, w: 140, h: 45 }
}

export function drawDiamondGift(ctx, frame, amount, age, image) {
  ctx.fillStyle = 'rgba(12,10,8,.68)'
  ctx.fillRect(0, 0, frame.w, frame.h)
  const w = Math.min(200, frame.w * .49)
  const box = { x: (frame.w - w) / 2, y: frame.h * .34, w, h: w * .91 }
  centered(ctx, box, Math.max(.04, pop(age / 365)), 0, () => {
    rays(ctx, box, age)
    if (image?.naturalWidth) ctx.drawImage(image, box.x, box.y, box.w, box.h)
    const flash = (age - 160) / 330
    if (flash > 0 && flash < 1) {
      ctx.save()
      ctx.globalAlpha = Math.sin(flash * Math.PI)
      text(ctx, '✦', box.x + box.w * (.25 + flash * .62), box.y + box.h * .31, w * .19, '#b877e6')
      ctx.restore()
    }
    text(ctx, `×${amount}`, frame.w / 2, box.y + box.h + 20, 27, '#774092')
  })
  if (age < 400) return
  const button = diamondClaimButton(frame)
  centered(ctx, button, Math.max(.04, pop((age - 400) / 160)), 0, () => {
    ctx.beginPath()
    ctx.roundRect(button.x, button.y, button.w, button.h, 15)
    ctx.fillStyle = '#7a3d91'
    ctx.fill()
    text(ctx, '领取', frame.w / 2, button.y + button.h / 2, 18, '#4a255c')
  })
}

const diamondCount = 9
const diamondDelay = 38
const diamondTravel = 430
export const diamondFlightMs = diamondTravel + (diamondCount - 1) * diamondDelay
export function drawDiamondFlight(ctx, frame, age, image) {
  if (!image?.naturalWidth) return
  const slot = frame.gemSlot
  const toX = slot.x + slot.w * 25.5 / 185
  const toY = slot.y + slot.w * 28.5 / 185
  const fromX = frame.w / 2
  const fromY = frame.h * .34 + Math.min(200, frame.w * .49) * .455
  for (let index = 0; index < diamondCount; index++) {
    const progress = (age - index * diamondDelay) / diamondTravel
    if (progress < 0 || progress >= 1) continue
    const travel = progress * progress * (3 - 2 * progress)
    const spread = Math.sin(Math.PI * travel) * (index - (diamondCount - 1) / 2) * 15
    const x = fromX + (toX - fromX) * travel + spread
    const y = fromY + (toY - fromY) * travel - Math.sin(Math.PI * travel) * (20 + index % 3 * 9)
    const w = Math.min(42, frame.w * .11) * (progress < .23 ? .63 + 2.2 * progress : 1.136 - .9 * (progress - .23))
    const h = w * image.naturalHeight / image.naturalWidth
    ctx.drawImage(image, x - w / 2, y - h / 2, w, h)
  }
}
