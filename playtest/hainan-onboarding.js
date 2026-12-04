const layout = {
  "arrow": [
    696,
    1876,
    180,
    189
  ],
  "kitchen": [
    870,
    2109,
    157,
    139
  ],
  "hammer": [
    49,
    396,
    233,
    291
  ],
  "task": [
    120,
    560,
    840,
    1330
  ],
  "close": [
    855,
    601,
    135,
    136
  ],
  "skip": [
    821,
    2135,
    213,
    106
  ],
  "continue": [
    343,
    2114,
    393,
    149
  ],
  "intro-portrait": [
    31,
    1328,
    280,
    368
  ],
  "intro-bubble": [
    337,
    1348,
    649,
    314
  ],
  "guide-01-portrait": [
    32,
    820,
    297,
    390
  ],
  "guide-01-bubble": [
    357,
    841,
    688,
    332
  ],
  "guide-02-portrait": [
    32,
    592,
    297,
    390
  ],
  "guide-02-bubble": [
    357,
    613,
    688,
    332
  ],
  "guide-03-portrait": [
    32,
    592,
    297,
    390
  ],
  "guide-03-bubble": [
    357,
    613,
    688,
    332
  ],
  "guide-04-portrait": [
    32,
    592,
    297,
    390
  ],
  "guide-04-bubble": [
    357,
    613,
    688,
    332
  ],
  "guide-05-portrait": [
    32,
    734,
    297,
    390
  ],
  "guide-05-bubble": [
    357,
    755,
    688,
    332
  ],
  "guide-06-portrait": [
    32,
    734,
    297,
    390
  ],
  "guide-06-bubble": [
    357,
    755,
    688,
    332
  ],
  "start": [
    252,
    1591,
    579,
    182
  ],
  "line-0-portrait": [
    737,
    -497,
    308,
    317
  ],
  "line-0-bubble": [
    95,
    -524,
    649,
    314
  ],
  "line-1-portrait": [
    31,
    -102,
    280,
    368
  ],
  "line-1-bubble": [
    337,
    -82,
    649,
    314
  ],
  "line-2-portrait": [
    31,
    349,
    280,
    368
  ],
  "line-2-bubble": [
    337,
    369,
    649,
    314
  ],
  "line-3-portrait": [
    737,
    821,
    308,
    317
  ],
  "line-3-bubble": [
    95,
    794,
    649,
    314
  ],
  "line-4-portrait": [
    31,
    1202,
    280,
    368
  ],
  "line-4-bubble": [
    337,
    1222,
    649,
    314
  ],
  "line-5-portrait": [
    737,
    1674,
    308,
    317
  ],
  "line-5-bubble": [
    95,
    1647,
    649,
    314
  ]
}

const art = new Map()
if (typeof Image === 'function') {
  for (const name of Object.keys(layout)) {
    const image = new Image()
    image.src = new URL(`./onboarding-art/${name}.webp`, import.meta.url).href
    art.set(name, image)
  }
}
if (typeof FontFace === 'function') {
  const font = new FontFace('975 Maru', `url(${new URL('./onboarding-art/975MaruSC-Medium.ttf', import.meta.url).href})`)
  font.load().then(face => document.fonts.add(face)).catch(console.error)
}

export const cleaningMs = 2000
export const storyLineCount = 6
const storyPitch = [0, 422, 873, 1318, 1726, 2171]

export function designBox(frame, x, y, w, h) {
  const scale = Math.min(frame.w / 1080, frame.h / 2340)
  return { x: (frame.w - 1080 * scale) / 2 + x * scale, y: (frame.h - 2340 * scale) / 2 + y * scale, w: w * scale, h: h * scale }
}

export function onboardingBox(frame, name) {
  return designBox(frame, ...layout[name])
}

export function paintOnboarding(ctx, frame, name, box = onboardingBox(frame, name)) {
  const image = art.get(name)
  if (image?.naturalWidth) ctx.drawImage(image, box.x, box.y, box.w, box.h)
}

export function shadeOnboarding(ctx, frame, opacity = .6) {
  ctx.fillStyle = `rgba(0,0,0,${opacity})`
  ctx.fillRect(0, 0, frame.w, frame.h)
}

function label(ctx, frame, value, x, y, size, color, outline, maxWidth = 600) {
  const box = designBox(frame, x, y, maxWidth, 0)
  ctx.font = `${size * box.w / maxWidth}px "975 Maru", sans-serif`
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'center'
  ctx.lineJoin = 'round'
  if (outline) {
    ctx.strokeStyle = outline
    ctx.lineWidth = size * box.w / maxWidth * .12
    ctx.strokeText(value, box.x, box.y, box.w)
  }
  ctx.fillStyle = color
  ctx.fillText(value, box.x, box.y, box.w)
}

function easeBetween(from, to, progress) {
  const t = Math.max(0, Math.min(1, progress))
  return from + (to - from) * (1 - Math.cos(Math.PI * t)) / 2
}

function popScale(elapsed, keys) {
  for (let i = 1; i < keys.length; i++) {
    const [end, to] = keys[i]
    if (elapsed <= end) {
      const [start, from] = keys[i - 1]
      return easeBetween(from, to, (elapsed - start) / (end - start))
    }
  }
  return 1
}

function around(ctx, x, y, scale, draw) {
  if (scale <= 0) return
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(scale, scale)
  ctx.translate(-x, -y)
  draw()
  ctx.restore()
}

const bubbleKeys = [[0, 0], [210, 1.08], [345, 1]]
const taskKeys = [[0, 0], [260, 1.2], [400, .8], [570, 1]]
export const hainanTaskEntryMs = taskKeys.at(-1)[0]

export function drawOnboardingDialogue(ctx, frame, name, elapsed, shiftedY) {
  const portrait = name + '-portrait'
  const bubble = name + '-bubble'
  const portraitLayout = layout[portrait]
  const bubbleLayout = layout[bubble]
  const shift = shiftedY == null ? 0 : shiftedY - Math.min(portraitLayout[1], bubbleLayout[1])
  const box = ([x, y, w, h]) => designBox(frame, x, y + shift, w, h)
  const face = box(portraitLayout)
  const panel = box(bubbleLayout)
  const facesLeft = face.x > panel.x
  around(ctx, face.x + face.w * (facesLeft ? .54 : .53), face.y + face.h,
    1 - (1 - Math.max(0, Math.min(1, elapsed / 220))) ** 3,
    () => paintOnboarding(ctx, frame, portrait, face))
  const facingEdge = facesLeft ? face.x + face.w * .08 : face.x + face.w * .96
  around(ctx, facingEdge, panel.y + panel.h * .59, popScale(elapsed - 165, bubbleKeys),
    () => paintOnboarding(ctx, frame, bubble, panel))
}

export function drawHainanTask(ctx, frame, title, fee, money, elapsed) {
  shadeOnboarding(ctx, frame, easeBetween(0, .6, elapsed / 230))
  const center = designBox(frame, 540, 1225, 0, 0)
  around(ctx, center.x, center.y, popScale(elapsed, taskKeys), () => {
    paintOnboarding(ctx, frame, 'task')
    paintOnboarding(ctx, frame, 'close')
    label(ctx, frame, '任务', 540, 640, 64, '#fff', '#377ab0')
    label(ctx, frame, title, 670, 914, 60, '#515473', null, 435)
    const button = onboardingBox(frame, 'start')
    const breath = Math.max(0, elapsed - hainanTaskEntryMs)
    const scale = 1 + .055 * (1 - Math.cos(breath / 1750 * 2 * Math.PI)) / 2
    around(ctx, button.x + button.w / 2, button.y + button.h / 2, scale, () => {
      paintOnboarding(ctx, frame, 'start', button)
      label(ctx, frame, '开始', 430, 1670, 76, '#fff', '#168755')
      const icon = designBox(frame, 527, 1631, 90, 80)
      if (money?.naturalWidth) ctx.drawImage(money, icon.x, icon.y, icon.w, icon.h)
      label(ctx, frame, fee, 682, 1670, 72, '#fff', '#168755')
    })
  })
}

function scrollFor(count) {
  return Math.max(0, storyPitch[count - 1] + 370 + 328 - 1991)
}

export function drawHainanStory(ctx, frame, count, elapsed) {
  shadeOnboarding(ctx, frame)
  const visible = Math.min(count, storyLineCount)
  const progress = 1 - (1 - Math.max(0, Math.min(1, elapsed / 300))) ** 3
  const previous = scrollFor(Math.max(1, visible - 1))
  const offset = previous + (scrollFor(visible) - previous) * progress
  ctx.save()
  ctx.beginPath()
  ctx.rect(0, 0, frame.w, frame.h * 2010 / 2340)
  ctx.clip()
  for (let index = 0; index < visible; index++) {
    const name = `line-${index}`
    const newest = index === visible - 1 && count <= storyLineCount
    drawOnboardingDialogue(ctx, frame, name, newest ? elapsed : Infinity, 328 + storyPitch[index] - offset)
  }
  ctx.restore()
  paintOnboarding(ctx, frame, 'skip')
  if (count > storyLineCount) paintOnboarding(ctx, frame, 'continue')
  else label(ctx, frame, '点击任意位置继续', 540, 2190, 41, '#fff')
}

export function drawCleaning(ctx, frame, elapsed) {
  const progress = Math.min(1, elapsed / cleaningMs)
  shadeOnboarding(ctx, frame, .6 * Math.max(0, 1 - progress * 7))
  const path = designBox(frame, 565, 1190, 250, 0)
  const sweep = Math.min(1, progress / .8)
  const x = path.x + Math.sin(sweep * Math.PI * 4) * path.w * .32
  const y = path.y + sweep * path.w * .24
  const unit = path.w / 250
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(unit, unit)
  for (let index = 0; index < 9; index++) {
    const age = (sweep * 4 + index * .17) % 1
    ctx.globalAlpha = .33 * (1 - age) * Math.sin(sweep * Math.PI)
    ctx.fillStyle = '#fff4d8'
    ctx.beginPath()
    ctx.ellipse((index - 4) * 15 - age * 28, -age * 47, 11 + age * 12, 6 + age * 7, 0, 0, 2 * Math.PI)
    ctx.fill()
  }
  ctx.globalAlpha = Math.min(1, progress * 10, (1 - sweep) * 9)
  ctx.rotate(.3 * Math.cos(sweep * Math.PI * 4))
  ctx.lineCap = 'round'
  ctx.strokeStyle = '#955339'
  ctx.lineWidth = 10
  ctx.beginPath()
  ctx.moveTo(43, -109)
  ctx.lineTo(0, -12)
  ctx.stroke()
  ctx.fillStyle = '#dea04b'
  ctx.beginPath()
  ctx.moveTo(-11, -17)
  ctx.lineTo(12, -12)
  ctx.lineTo(27, 23)
  ctx.quadraticCurveTo(0, 34, -32, 18)
  ctx.closePath()
  ctx.fill()
  ctx.strokeStyle = '#f4cb7e'
  ctx.lineWidth = 3
  for (let index = -2; index <= 2; index++) {
    ctx.beginPath()
    ctx.moveTo(index * 4, -9)
    ctx.lineTo(index * 9, 19)
    ctx.stroke()
  }
  ctx.restore()
  if (progress < .72) return
  ctx.save()
  ctx.globalAlpha = Math.sin((progress - .72) / .28 * Math.PI)
  label(ctx, frame, '✦', 518, 1210, 49, '#fffef0', '#e3c890')
  label(ctx, frame, '✦', 642, 1260, 35, '#fffef0', '#e3c890')
  ctx.restore()
}
