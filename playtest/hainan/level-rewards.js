import { designBox, paintOnboarding } from './hainan-onboarding.js'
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
  ctx.font = `800 ${size}px "975 Maru", sans-serif`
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

export function drawLevelUp(ctx, frame, modal, age, drawReward, clip) {
  ctx.fillStyle = 'rgba(12,10,8,.64)'
  ctx.fillRect(0, 0, frame.w, frame.h)
  const width = Math.min(frame.w, frame.h * 1080 / 2340)
  const badge = designBox(frame, 39, 384, 1024, 453)
  if (clip?.playing) {
    const videoBox = designBox(frame, -67, -516, 1229, 2185)
    ctx.drawImage(clip.video, videoBox.x, videoBox.y, videoBox.w, videoBox.h)
    return
  }
  paintOnboarding(ctx, frame, 'coconut-badge', badge)
  const numeral = designBox(frame, 540, 577, 0, 0)
  text(ctx, String(modal.level), numeral.x, numeral.y, width * .114, '#805329')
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

export function drawRewardEntry(ctx, box, count, now, drawItem, showArrow = true) {
  drawLevelArt(ctx, 'tray', box)
  const content = { x: box.x + box.w * .16, y: box.y + box.h * .15, w: box.w * .68, h: box.h * .69 }
  const breath = 1 + .055 * Math.sin(now / 260)
  centered(ctx, content, breath, 0, () => drawItem(content))
  const badge = { x: box.x + box.w * .70, y: box.y - box.h * .07, w: box.w * .36, h: box.h * .32 }
  drawLevelArt(ctx, 'count', badge)
  text(ctx, String(count), badge.x + badge.w / 2, badge.y + badge.h / 2, badge.h * .64, '#a32628')
  if (!showArrow) return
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
  return { x: frame.w / 2 - 70, y: frame.h * .34 + Math.min(200, frame.w * .49) * .91 + 43, w: 140, h: 45 }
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
    const x = fromX + (toX - fromX) * travel
    const y = fromY + (toY - fromY) * travel
    const w = Math.min(42, frame.w * .11) * (progress < .23 ? .63 + 2.2 * progress : 1.136 - .9 * (progress - .23))
    const h = w * image.naturalHeight / image.naturalWidth
    ctx.drawImage(image, x - w / 2, y - h / 2, w, h)
  }
}


export function startLevelClip() {
  const video = document.createElement('video')
  video.muted = true
  video.playsInline = true
  video.src = new URL('./onboarding-art/coconut-levelup-ui.webm', import.meta.url).href
  const clip = { video, readyAt: null, failed: false }
  video.addEventListener('loadeddata', () => {
    const probe = document.createElement('canvas')
    probe.width = probe.height = 1
    const ctx = probe.getContext('2d')
    ctx.drawImage(video, 0, video.videoHeight - 1, 1, 1, 0, 0, 1, 1)
    if (ctx.getImageData(0, 0, 1, 1).data[3] > 240) {
      clip.failed = true
      video.pause()
    }
  }, {once:true})
  video.play().catch(() => { clip.failed = true })
  return clip
}

export function levelClipTiming(clip, age) {
  if (!clip || clip.failed) return { age, playing:false }
  if (clip.video.ended) {
    clip.readyAt ??= age
    return {age:age-clip.readyAt,playing:false}
  }
  if (age > 8500) {
    clip.video.pause()
    clip.readyAt ??= 8500
    return {age:age-clip.readyAt,playing:false}
  }
  if (clip.video.readyState < 2) return {age:0,playing:false}
  return {age:0,playing:true,video:clip.video}
}

export function starterChestBox(frame) {
  return designBox(frame,147,628,779,761)
}

export function drawStarterChest(ctx, frame, elapsed) {
  ctx.fillStyle = 'rgba(12,10,8,.68)'
  ctx.fillRect(0,0,frame.w,frame.h)
  const box = starterChestBox(frame)
  const t = clamp(elapsed/310)
  centered(ctx,box,1+.13*Math.sin(t*3*Math.PI)*(1-t),.045*Math.sin(t*3*Math.PI)*(1-t),()=>{
    paintOnboarding(ctx,frame,'starter-chest',box)
  })
  text(ctx,'连续点击宝箱领取奖励',frame.w/2,frame.h*.73,Math.min(24,frame.w*.053),'#292031')
}
