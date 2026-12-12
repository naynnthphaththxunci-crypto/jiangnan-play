import { renamedDialogue } from './merge-redesign/labels.js';
import { skinText } from './merge-redesign.js';
const layout = {
  // Bounds of the three visible layers in 0-参考.psd (1080 × 2340).
  'watermelon-guide-hammer': [25, 358, 176, 221],
  'watermelon-guide-portrait': [223, 279, 245, 300],
  'watermelon-guide-bubble': [499, 279, 494, 238],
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
  ],
  "chapter2-0-bubble": [
    337,
    -1848,
    649,
    314
  ],
  "chapter2-0-portrait": [
    47,
    -1882,
    264,
    382
  ],
  "chapter2-1-bubble": [
    95,
    -1439,
    649,
    314
  ],
  "chapter2-1-portrait": [
    765,
    -1453,
    292,
    373
  ],
  "chapter2-2-bubble": [
    337,
    -968,
    649,
    314
  ],
  "chapter2-2-portrait": [
    47,
    -1002,
    264,
    382
  ],
  "chapter2-4-bubble": [
    95,
    206,
    649,
    314
  ],
  "chapter2-4-portrait": [
    765,
    192,
    292,
    373
  ],
  "chapter2-5-bubble": [
    339,
    609,
    649,
    314
  ],
  "chapter2-5-portrait": [
    46,
    625,
    264,
    328
  ],
  "chapter2-6-bubble": [
    337,
    1044,
    649,
    314
  ],
  "chapter2-6-portrait": [
    47,
    1010,
    264,
    382
  ],
  "chapter2-3": [
    0,
    -572,
    1080,
    748
  ],
  "chapter2-7": [
    0,
    1387,
    1080,
    748
  ],
  "task-02": [
    120,
    560,
    840,
    1330
  ],
  "chapter2-hammer": [
    25,
    465,
    176,
    221
  ],
  "chapter2-invite": [
    216,
    319,
    826,
    370
  ],
  "chapter2-board": [
    0,
    0,
    1080,
    2340
  ],
  "coconut-badge": [
    39,
    384,
    1024,
    453
  ],
  "starter-chest": [
    147,
    628,
    779,
    761
  ],
  "reward-guide-bubble": [
    337,
    -1848,
    649,
    314
  ],
  "starter-diamond": [
    0,
    0,
    70,
    63
  ],
  "task-03": [
    120,
    560,
    840,
    1330
  ],
  "welcome-0-bubble": [
    357,
    1313,
    688,
    332
  ],
  "welcome-0-portrait": [
    49,
    1294,
    280,
    388
  ],
  "welcome-1-bubble": [
    357,
    1598,
    688,
    332
  ],
  "welcome-1-portrait": [
    49,
    1579,
    280,
    388
  ],
  "welcome-2-bubble": [
    357,
    1598,
    688,
    332
  ],
  "welcome-2-portrait": [
    49,
    1579,
    280,
    388
  ],
  "welcome-dock": [
    201,
    2087,
    688,
    188
  ],
  "welcome-alert": [
    836,
    2069,
    69,
    71
  ],
  "welcome-hourglass": [
    744,
    2122,
    92,
    118
  ],
  "chapter3-0-bubble": [
    95,
    -247,
    649,
    314
  ],
  "chapter3-0-portrait": [
    765,
    -225,
    280,
    322
  ],
  "chapter3-1-bubble": [
    337,
    224,
    649,
    314
  ],
  "chapter3-1-portrait": [
    47,
    190,
    264,
    382
  ],
  "chapter3-2-bubble": [
    95,
    645,
    649,
    314
  ],
  "chapter3-2-portrait": [
    765,
    667,
    280,
    322
  ],
  "chapter3-3-bubble": [
    337,
    1063,
    649,
    314
  ],
  "chapter3-3-portrait": [
    47,
    1029,
    264,
    382
  ],
  "chapter3-4": [
    0,
    1401,
    1080,
    720
  ],
  "chapter3-skip": [
    821,
    2135,
    213,
    106
  ],
  "chapter3-continue": [
    343,
    2114,
    393,
    149
  ],
  "task-04": [
    73,
    560,
    887,
    1330
  ],
  "chapter4-0-bubble": [
    95,
    -4333,
    649,
    314
  ],
  "chapter4-0-portrait": [
    760,
    -4309,
    320,
    321
  ],
  "chapter4-1-bubble": [
    337,
    -3862,
    649,
    314
  ],
  "chapter4-1-portrait": [
    47,
    -3896,
    264,
    382
  ],
  "chapter4-2-bubble": [
    95,
    -3438,
    649,
    314
  ],
  "chapter4-2-portrait": [
    760,
    -3414,
    320,
    321
  ],
  "chapter4-3-bubble": [
    311,
    -3124,
    622,
    389
  ],
  "chapter4-3-portrait": [
    47,
    -2959,
    264,
    382
  ],
  "chapter4-4": [
    0,
    -2557,
    1080,
    750
  ],
  "chapter4-5-bubble": [
    337,
    -1749,
    649,
    314
  ],
  "chapter4-5-portrait": [
    47,
    -1783,
    264,
    382
  ],
  "chapter4-6-bubble": [
    95,
    -1328,
    649,
    314
  ],
  "chapter4-6-portrait": [
    760,
    -1304,
    320,
    321
  ],
  "chapter4-7-bubble": [
    95,
    -899,
    649,
    314
  ],
  "chapter4-7-portrait": [
    760,
    -875,
    320,
    321
  ],
  "chapter4-8": [
    0,
    -516,
    1080,
    744
  ],
  "chapter4-9-bubble": [
    95,
    262,
    649,
    314
  ],
  "chapter4-9-portrait": [
    760,
    286,
    320,
    321
  ],
  "chapter4-10-bubble": [
    337,
    651,
    649,
    314
  ],
  "chapter4-10-portrait": [
    47,
    617,
    264,
    382
  ],
  "chapter4-11-bubble": [
    337,
    1079,
    649,
    314
  ],
  "chapter4-11-portrait": [
    47,
    1045,
    264,
    382
  ],
  "task-05": [
    73,
    560,
    887,
    1330
  ],
  "chapter5-0-bubble": [
    337,
    266,
    649,
    314
  ],
  "chapter5-0-portrait": [
    47,
    232,
    264,
    382
  ],
  "chapter5-1-bubble": [
    95,
    688,
    649,
    314
  ],
  "chapter5-1-portrait": [
    760,
    712,
    320,
    321
  ],
  "chapter5-2-bubble": [
    337,
    1106,
    649,
    314
  ],
  "chapter5-2-portrait": [
    47,
    1072,
    264,
    382
  ],
  "chapter5-3-bubble": [
    95,
    1532,
    649,
    314
  ],
  "chapter5-3-portrait": [
    760,
    1556,
    320,
    321
  ],
  "shop-panel": [
    34,
    593,
    1046,
    1097
  ],
  "shop-refresh": [
    113,
    1162,
    872,
    80
  ],
  "shop-cash": [
    84,
    857,
    286,
    269
  ],
  "shop-energy": [
    399,
    857,
    287,
    269
  ],
  "shop-free": [
    709,
    857,
    286,
    269
  ],
  "shop-intro-bubble": [
    337,
    542,
    649,
    314
  ],
  "shop-intro-portrait": [
    47,
    508,
    264,
    382
  ],
  "shop-tutorial-bubble": [
    337,
    1386,
    649,
    314
  ],
  "shop-tutorial-portrait": [
    47,
    1352,
    264,
    382
  ],
  "shop-success": [
    137,
    595,
    798,
    208
  ],
  "shop-success-item": [
    393,
    1027,
    286,
    269
  ],
  "shop-trigger": [
    931,
    163,
    134,
    124
  ],
  "task-06": [
    120,
    560,
    840,
    1330
  ],
  "chapter6-0-bubble": [
    95,
    -2201,
    649,
    314
  ],
  "chapter6-0-portrait": [
    755,
    -2194,
    325,
    339
  ],
  "chapter6-1-bubble": [
    337,
    -1778,
    649,
    314
  ],
  "chapter6-1-portrait": [
    47,
    -1812,
    264,
    382
  ],
  "chapter6-2-bubble": [
    95,
    -1334,
    649,
    314
  ],
  "chapter6-2-portrait": [
    755,
    -1327,
    325,
    339
  ],
  "chapter6-3": [
    0,
    -987,
    1080,
    750
  ],
  "chapter6-4-bubble": [
    337,
    -144,
    649,
    314
  ],
  "chapter6-4-portrait": [
    47,
    -178,
    264,
    382
  ],
  "chapter6-5-bubble": [
    337,
    357,
    649,
    314
  ],
  "chapter6-5-portrait": [
    47,
    323,
    264,
    382
  ],
  "chapter6-6": [
    0,
    708,
    1080,
    750
  ],
  "chapter6-7-bubble": [
    95,
    1497,
    649,
    314
  ],
  "chapter6-7-portrait": [
    755,
    1504,
    325,
    339
  ]
}

// Reuse the white-shirt portrait exported from the chapter 3 PSD in early dialogue.
const jieNiPortrait = 'chapter3-1-portrait'
const earlierJieNiPortraits = new Set([
  'intro-portrait',
  ...Array.from({length: 6}, (_, index) => `guide-0${index + 1}-portrait`),
  'line-1-portrait', 'line-2-portrait', 'line-4-portrait',
])
const art = new Map()
export function onboardingAsset(name) {
  const key = earlierJieNiPortraits.has(name) ? jieNiPortrait : name
  if (!layout[key] || typeof Image !== 'function') return null
  if (!art.has(key)) {
    const image = new Image()
    const extension = key.startsWith('watermelon-guide-') ? 'png' : 'webp'
    image.src = renamedDialogue[key]
      ? new URL(`./merge-redesign/${key}.png`, import.meta.url).href
      : new URL(`./onboarding-art/${key}.${extension}`, import.meta.url).href
    art.set(key, image)
  }
  return art.get(key)
}
export const storyFontReady = typeof FontFace === 'function'
  ? new FontFace('975 Maru', `url(${new URL('./onboarding-art/975MaruSC-Medium.ttf', import.meta.url).href})`)
    .load().then(face => document.fonts.add(face)).catch(console.error)
  : Promise.resolve();

export const cleaningMs = 2000
export const storyLineCount = 6

export function designBox(frame, x, y, w, h) {
  const scale = Math.min(frame.w / 1080, frame.h / 2340)
  return { x: (frame.w - 1080 * scale) / 2 + x * scale, y: (frame.h - 2340 * scale) / 2 + y * scale, w: w * scale, h: h * scale }
}

export function watermelonHammerLayout() {
  const [x, y, w, h] = layout['watermelon-guide-hammer']
  return { x, y, w, h }
}

export function onboardingBox(frame, name) {
  return designBox(frame, ...layout[name])
}

export function onboardingImage(name) {
  const image = onboardingAsset(name)
  return image?.naturalWidth ? image : null
}

let warmDadBubble

function dadBubbleWithCreamBackground(image) {
  if (warmDadBubble) return warmDadBubble;
  const canvas = document.createElement('canvas');
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(image, 0, 0);
  const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = pixels.data;
  for (let i = 0; i < data.length; i += 4) {
    const [red, green, blue] = [data[i], data[i + 1], data[i + 2]];
    if (red < 225 || blue <= green || red + 3 < blue || !data[i + 3]) continue;
    // Match the cream fill of the other Dad dialogue artwork, preserving the edge highlights.
    const weight = Math.min(1, (blue - green) / 10, (red - 225) / 20);
    data[i + 1] += 10 * weight;
    data[i + 2] -= 13 * weight;
  }
  ctx.putImageData(pixels, 0, 0);
  warmDadBubble = canvas;
  return canvas;
}

export function paintOnboarding(ctx, frame, name, box = onboardingBox(frame, name)) {
  const image = onboardingImage(name)
  if (!image) return
  if (earlierJieNiPortraits.has(name)) {
    const scale = Math.min(box.w / image.naturalWidth, box.h / image.naturalHeight)
    const w = image.naturalWidth * scale
    const h = image.naturalHeight * scale
    ctx.drawImage(image, box.x + (box.w - w) / 2, box.y + box.h - h, w, h)
  } else {
    const art = name === 'line-5-bubble' ? dadBubbleWithCreamBackground(image) : image;
    ctx.drawImage(art, box.x, box.y, box.w, box.h);
  }
  const label = renamedDialogue[name];
  if (!label) return;
  if (label.lines) {
    label.lines.forEach((line, index) => {
      skinText(ctx, line, box.x + label.x * box.w, box.y + label.y * box.h + index * box.w * .098,
        label.size * box.w, '#39669b');
    });
  } else {
    skinText(ctx, '姐妮', box.x + label.x * box.w, box.y + label.y * box.h, label.size * box.w, '#fff');
  }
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
  const box = ([x, y, w, h]) => {
    if (name !== 'watermelon-guide') return designBox(frame, x, y + shift, w, h)
    const hammer = watermelonHammerLayout()
    const scale = frame.hammer.w / hammer.w
    return {
      x: frame.hammer.x + (x - hammer.x) * scale,
      y: frame.hammer.y + (y - hammer.y) * scale,
      w: w * scale,
      h: h * scale,
    }
  }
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

export function drawHainanTask(ctx, frame, title, fee, money, elapsed, taskId) {
  shadeOnboarding(ctx, frame, easeBetween(0, .6, elapsed / 230))
  const center = designBox(frame, 540, 1225, 0, 0)
  around(ctx, center.x, center.y, popScale(elapsed, taskKeys), () => {
    paintOnboarding(ctx, frame, taskId === 's6' ? 'task-06' : taskId === 's5' ? 'task-05' : taskId === 's4' ? 'task-04' : taskId === 's3' ? 'task-03' : taskId === 's2' ? 'task-02' : 'task')
    if(taskId!=='s1'&&taskId!=='s2')paintOnboarding(ctx, frame, 'close')
    label(ctx, frame, '任务', 540, 640, 64, '#fff', '#377ab0')
    label(ctx, frame, title, 670, 914, 60, '#515473', null, 435)
    if(taskId==='s2'){
      label(ctx, frame, '想要更多顾客？', 540, 1070, 41, '#515473');
      label(ctx, frame, '快来收拾一下餐厅吧！', 540, 1120, 41, '#515473');
    }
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

const storyRowGap = 60

function storyRows(prefix, count, startY, illustrationScale = 1) {
  let y = startY
  return Array.from({ length: count }, (_, index) => {
    const key = `${prefix}-${index}`
    const illustration = layout[key]
    let height = illustration ? illustration[3] * illustrationScale : 0
    if (!illustration) {
      const [, portraitY, , portraitHeight] = layout[key + '-portrait']
      const [, bubbleY, , bubbleHeight] = layout[key + '-bubble']
      height = Math.max(portraitY + portraitHeight, bubbleY + bubbleHeight) - Math.min(portraitY, bubbleY)
    }
    const row = { key, y, height, illustration }
    y += height + storyRowGap
    return row
  })
}

function storyScroll(rows, count, bottom) {
  const row = rows[count - 1]
  return row ? Math.max(0, row.y + row.height - bottom) : 0
}

const openingStoryRows = storyRows('line', storyLineCount, 328)

export function drawHainanStory(ctx, frame, count, elapsed) {
  shadeOnboarding(ctx, frame)
  const visible = Math.min(count, storyLineCount)
  const progress = 1 - (1 - Math.max(0, Math.min(1, elapsed / 300))) ** 3
  const previous = storyScroll(openingStoryRows, visible - 1, 1991)
  const offset = previous + (storyScroll(openingStoryRows, visible, 1991) - previous) * progress
  ctx.save()
  ctx.beginPath()
  ctx.rect(0, 0, frame.w, frame.h * 2010 / 2340)
  ctx.clip()
  for (let index = 0; index < visible; index++) {
    const { key, y } = openingStoryRows[index]
    const newest = index === visible - 1 && count <= storyLineCount
    drawOnboardingDialogue(ctx, frame, key, newest ? elapsed : Infinity, y - offset)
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

export const chapterTwoSteps = 8

export const chapterThreeSteps = 5
const chapterTwoRows = storyRows('chapter2', chapterTwoSteps, 310)
const chapterThreeRows = storyRows('chapter3', chapterThreeSteps, 310)

export const chapterFourSteps = 12
const chapterFourRows = storyRows('chapter4', chapterFourSteps, 310)

export const chapterFiveSteps = 4
const chapterFiveRows = storyRows('chapter5', chapterFiveSteps, 310)

export const chapterSixSteps = 8
const chapterSixRows = storyRows('chapter6', chapterSixSteps, 310)

export function drawChapterStory(ctx, frame, count, elapsed, taskId) {
  const designWidth = designBox(frame, 0, 0, 1080, 0).w
  const illustrationScale = frame.w / designWidth
  const baseRows = {s2:chapterTwoRows,s3:chapterThreeRows,s4:chapterFourRows,s5:chapterFiveRows,s6:chapterSixRows}[taskId]
  const rows = illustrationScale > 1.001 && baseRows.some(row => row.illustration)
    ? storyRows(`chapter${taskId.slice(1)}`, baseRows.length, 310, illustrationScale)
    : baseRows
  const steps = rows.length
  const useNewButtons = taskId !== 's2'
  shadeOnboarding(ctx, frame)
  const shown = Math.min(count, steps)
  const progress = easeBetween(0, 1, elapsed / 380)
  const previous = storyScroll(rows, shown - 1, 2100)
  const current = storyScroll(rows, shown, 2100)
  const offset = count > steps ? current : previous + (current - previous) * progress
  ctx.save()
  const clip = designBox(frame, 0, 0, 1080, 2120)
  ctx.beginPath()
  ctx.rect(0, 0, frame.w, clip.y + clip.h)
  ctx.clip()
  for (let index = 0; index < shown; index++) {
    const row = rows[index]
    const { key, height, illustration } = row
    const newest = index === shown - 1 && count <= steps
    const y = row.y - offset
    if (illustration) {
      ctx.save()
      ctx.globalAlpha = newest ? progress : 1
      const box = designBox(frame, 0, y + (newest ? 380 * (1 - progress) : 0), 1080, height)
      paintOnboarding(ctx, frame, key, { ...box, x: 0, w: frame.w })
      ctx.restore()
    } else drawOnboardingDialogue(ctx, frame, key, newest ? elapsed : Infinity, y)
  }
  ctx.restore()
  paintOnboarding(ctx, frame, useNewButtons ? 'chapter3-skip' : 'skip')
  if (count > steps) paintOnboarding(ctx, frame, useNewButtons ? 'chapter3-continue' : 'continue')
  else label(ctx, frame, '点击任意位置继续', 540, 2190, 41, '#fff')
}

export function drawRewardDialogue(ctx, frame, stage, targetCell) {
  const shift = targetCell ? (targetCell.y > frame.h * .54 ? 640 : 1590) : 740
  const face = onboardingBox(frame, 'guide-05-portrait')
  const target = designBox(frame, 32, shift, 1013, 390)
  paintOnboarding(ctx, frame, 'guide-05-portrait', {...face, y:target.y})
  paintOnboarding(ctx, frame, 'reward-guide-bubble', designBox(frame,357,shift+21,688,332))
  const lines = {
    welcome: ['让我们看看里面有什么！'],
    teaProduce: ['有了新的母棋！点击看看','它能产出什么！'],
    teaDetails: ['点击详情，了解下！'],
    claim: ['耶！我们得到了新的','母棋！放到棋盘中吧！'],
    merge: ['我们合成看看有什么变','化！'],
    produce: ['母棋升级啦！让我们看看','有什么变化！'],
  }[stage]
  lines.forEach((line,index)=>label(ctx,frame,line,716,shift+172+63*index,53,'#3768a4',null,610))
}


