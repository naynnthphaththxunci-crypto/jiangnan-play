export const selectionStorageKey = 'jiangnan.selectionMotion.v1'

export const selectionControls = [
  { key: 'startOpacity', label: '入场起始透明度', initial: 0, min: 0, max: 100, unit: '%' },
  { key: 'startScale', label: '入场起始大小', initial: 50, min: 20, max: 200, unit: '%' },
  { key: 'peakOpacity', label: '入场结束透明度', initial: 100, min: 0, max: 100, unit: '%' },
  { key: 'peakScale', label: '入场结束大小', initial: 120, min: 20, max: 200, unit: '%' },
  { key: 'enterTime', label: '入场时长', initial: 200, min: 0, max: 1500, unit: 'ms' },
  { key: 'breathOpacity', label: '呼吸谷底透明度', initial: 100, min: 0, max: 100, unit: '%' },
  { key: 'breathScale', label: '呼吸谷底大小', initial: 116, min: 20, max: 200, unit: '%' },
  { key: 'breathTime', label: '呼吸一轮时长', initial: 2300, min: 0, max: 5000, unit: 'ms' },
]

export const defaultSelectionMotion = Object.fromEntries(selectionControls.map(({ key, initial }) => [key, initial]))

export function loadSelectionMotion() {
  try {
    const settings = JSON.parse(localStorage.getItem(selectionStorageKey))
    if (settings && selectionControls.every(({ key, min, max }) =>
      Number.isFinite(settings[key]) && settings[key] >= min && settings[key] <= max)) return settings
  } catch {}
  return { ...defaultSelectionMotion }
}

let activeMotion = loadSelectionMotion()
if (typeof window !== 'undefined') {
  window.addEventListener('storage', event => {
    if (event.key === selectionStorageKey || event.key === null) activeMotion = loadSelectionMotion()
  })
}

export function selectionPose(age, motion = activeMotion) {
  const { startOpacity, startScale, peakOpacity, peakScale, enterTime, breathOpacity, breathScale, breathTime } = motion
  const lerpPercent = (from, to, t) => (from + (to - from) * t) / 100
  if (age < enterTime && enterTime > 0) {
    const t = Math.max(0, age / enterTime)
    const ease = t * t * (3 - 2 * t)
    return { opacity: lerpPercent(startOpacity, peakOpacity, ease), scale: lerpPercent(startScale, peakScale, ease) }
  }
  const t = breathTime > 0 ? (1 - Math.cos(2 * Math.PI * (age - enterTime) / breathTime)) / 2 : 0
  return { opacity: lerpPercent(peakOpacity, breathOpacity, t), scale: lerpPercent(peakScale, breathScale, t) }
}

export function drawSelectionFrame(ctx, image, cell, { opacity, scale }) {
  if (!image?.naturalWidth) return
  const ratio = cell.w * scale / 1188
  ctx.save()
  ctx.globalAlpha *= opacity
  ctx.drawImage(image,
    cell.x + (cell.w - 1188 * ratio) / 2 - 171 * ratio,
    cell.y + (cell.h - 1156 * ratio) / 2 - 182 * ratio,
    1536 * ratio, 1536 * ratio)
  ctx.restore()
}
