import { designBox, paintOnboarding } from './hainan-onboarding.js'

const assets = new Map()
if (typeof Image === 'function') {
  for (const name of ['mother-long', 'mother-short', 'child-long', 'child-medium', 'child-short',
    'title', 'unknown', 'cell', 'selected-cell', 'selected-frame', 'output', 'source', 'source-info',
    'rule', 'level-flourish', 'count', 'new', 'energy']) {
    const image = new Image()
    image.src = new URL(`./chain-panel-art/${name}.webp`, import.meta.url).href
    assets.set(name, image)
  }
}

export function chainPanelLayout(frame, mother, count, hasSource, hasOutput) {
  const style = mother ? (count <= 5 ? 'mother-short' : 'mother-long')
    : count <= 7 ? 'child-short' : count <= 11 ? 'child-medium' : 'child-long'
  const short = style.endsWith('short')
  const offset = short ? 199 : style === 'child-medium' ? 102 : 0
  const cardTop = short ? 600 : mother ? 400 : 401 + offset
  const cardHeight = short ? (mother && hasSource && hasOutput ? 1135 : 985) : mother ? 1539 : 1368
  const closeTop = 269 + offset
  const panelBottom = cardTop + cardHeight
  const pivotY = (closeTop + panelBottom) / 2
  const center = designBox(frame, 540, pivotY, 0, 0)
  const scale = Math.min(frame.w * .88 / 870, frame.h * .83 / (panelBottom - closeTop))
  const panelHeight = (panelBottom - closeTop) * scale
  const centerY = Math.max(panelHeight / 2, Math.min(frame.h - panelHeight / 2, center.y))
  const box = (x, y, w, h) => ({
    x: center.x + (x - 540) * scale, y: centerY + (y - pivotY) * scale,
    w: w * scale, h: h * scale,
  })
  const card = box(105, cardTop, 870, cardHeight)
  const rowEnd = 596 + offset + Math.floor((count - 1) / 4) * 189 + 149
  const section = rowEnd + 76
  const sourceY = short ? 1291 : section + 65
  return {
    style, box, card, title: box(182, 310 + offset, 716, 159), close: box(908, closeTop, 112, 113),
    levelY: 536 + offset, section, sourceY,
    source: hasSource ? box(441, sourceY, 198, 182) : null,
    sourceInfo: hasSource ? box(592, sourceY - 16, 67, 67) : null,
    cell: index => box([173, 362, 549, 737][index % 4], 596 + offset + Math.floor(index / 4) * 189, 169, 149),
  }
}

function paint(ctx, name, rect) {
  const asset = assets.get(name)
  if (asset?.naturalWidth) ctx.drawImage(asset, rect.x, rect.y, rect.w, rect.h)
}

function text(ctx, value, rect, size, color = '#6499da', stroke) {
  ctx.font = `${size}px "975 Maru", sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const x = rect.x + rect.w / 2
  const y = rect.y + rect.h / 2
  if (stroke) {
    ctx.lineWidth = Math.max(1, size * .11)
    ctx.lineJoin = 'round'
    ctx.strokeStyle = stroke
    ctx.strokeText(value, x, y, rect.w)
  }
  ctx.fillStyle = color
  ctx.fillText(value, x, y, rect.w)
}

function inset(rect, ratio) {
  return { x: rect.x + rect.w * ratio, y: rect.y + rect.h * ratio, w: rect.w * (1 - 2 * ratio), h: rect.h * (1 - 2 * ratio) }
}

function countBadge(ctx, rect, count) {
  if (!count) return
  paint(ctx, 'count', rect)
  text(ctx, String(count), { ...rect, h: rect.h * .78 }, rect.h * .46, '#fff', '#589224')
}

function sectionTitle(ctx, box, y, label, spread = 112) {
  paint(ctx, 'rule', box(540 - spread - 105, y - 3, 105, 6))
  paint(ctx, 'rule', box(540 + spread, y - 3, 105, 6))
  const labelBox = box(240, y - 28, 600, 56)
  text(ctx, label, labelBox, labelBox.h * .79)
}

export function drawChainPanel(ctx, frame, layout, view, drawPiece) {
  const { box, card, title, close, style, levelY, section, sourceY } = layout
  ctx.save()
  ctx.fillStyle = 'rgba(0,0,0,.6)'
  ctx.fillRect(0, 0, frame.w, frame.h)
  paint(ctx, style, card)
  paint(ctx, 'title', title)
  text(ctx, view.title, inset(title, .12), title.h * .36, '#fff', '#3373a6')
  paint(ctx, 'level-flourish', box(637, levelY - 19, 43, 38))
  ctx.save()
  const left = box(400, levelY - 19, 43, 38)
  ctx.translate(left.x * 2 + left.w, 0)
  ctx.scale(-1, 1)
  paint(ctx, 'level-flourish', left)
  ctx.restore()
  const level = box(445, levelY - 28, 190, 56)
  text(ctx, `等级${view.level}`, level, level.h * .82)

  view.cells.forEach((cell, index) => {
    const rect = layout.cell(index)
    paint(ctx, cell.current ? 'selected-cell' : cell.seen ? 'cell' : 'unknown', rect)
    if (cell.seen || cell.current) {
      const sprite = { ...rect, w: rect.w * .88 }
      drawPiece(cell.piece, inset(sprite, .12))
    }
    if (cell.current) {
      paint(ctx, 'selected-frame', { x: rect.x - rect.w * .059, y: rect.y - rect.h * .06, w: rect.w * 172 / 169, h: rect.h * 166 / 149 })
    }
    countBadge(ctx, { x: rect.x + rect.w * .69, y: rect.y - rect.h * .19, w: rect.w * .34, h: rect.h * .41 }, cell.count)
  })

  if (view.source && layout.source) {
    sectionTitle(ctx, box, sourceY - 65, '产自')
    paint(ctx, 'source', layout.source)
    drawPiece(view.source, inset(layout.source, .1))
    paint(ctx, 'source-info', layout.sourceInfo)
    const energy = box(593, sourceY + 120, 65, 79)
    if (view.sourceUsesEnergy) paint(ctx, 'energy', energy)
  }

  if (view.mother && (view.now.length || view.later.length)) {
    const outputY = layout.source ? sourceY + 238 : section
    const compact = !!layout.source
    const size = compact ? 100 : 167
    const drawOutputs = (items, y, extra) => {
      const gap = Math.min(size + 21, 730 / items.length)
      const width = Math.min(size, gap - 7)
      items.forEach(({piece,count,hidden}, i) => {
        const x = 540 + (i - (items.length - 1) / 2) * gap - width / 2
        const rect = box(x, y, width, width * .94)
        paint(ctx, hidden ? 'unknown' : 'output', rect)
        if (hidden) return
        drawPiece(piece, inset(rect, .13))
        countBadge(ctx, box(x + width * .72, y - 14, 47, 50), count)
        if (extra) paint(ctx, 'new', box(x + width * .72, y - 20, 54, 45))
      })
    }
    if (view.now.length) {
      sectionTitle(ctx, box, outputY, '可生成')
      drawOutputs(view.now, outputY + 52, false)
    }
    if (view.later.length) {
      const laterY = outputY + (view.now.length ? size + 75 : 0)
      sectionTitle(ctx, box, laterY, '升级后额外获得', 237)
      drawOutputs(view.later, laterY + 55, true)
    }
  }
  paintOnboarding(ctx, frame, 'close', close)
  ctx.restore()
}
