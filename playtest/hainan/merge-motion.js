export const mergeStorageKey = 'jiangnan.mergeMotion.v1'

export const mergeControls = [
  { key: 'shrinkTime', label: '旧棋子缩小到消失', initial: 130, min: 0, max: 1500, unit: 'ms' },
  { key: 'growTime', label: '新棋子放大到峰值', initial: 180, min: 0, max: 1500, unit: 'ms' },
  { key: 'peakScale', label: '新棋子峰值大小', initial: 120, min: 100, max: 200, unit: '%' },
  { key: 'settleTime', label: '新棋子回到原尺寸', initial: 120, min: 0, max: 1500, unit: 'ms' },
]

export const defaultMergeMotion = Object.fromEntries(mergeControls.map(({ key, initial }) => [key, initial]))

export function loadMergeMotion() {
  try {
    const settings = JSON.parse(localStorage.getItem(mergeStorageKey))
    if (settings && mergeControls.every(({ key, min, max }) =>
      Number.isFinite(settings[key]) && settings[key] >= min && settings[key] <= max)) return settings
  } catch {}
  return { ...defaultMergeMotion }
}

export let activeMergeMotion = loadMergeMotion()
if (typeof window !== 'undefined') {
  window.addEventListener('storage', event => {
    if (event.key === mergeStorageKey || event.key === null) activeMergeMotion = loadMergeMotion()
  })
}

const progress = (age, duration) => Math.max(0, Math.min(1, duration > 0 ? age / duration : 1))
const smooth = t => t * t * (3 - 2 * t)

export function mergePose(age, { shrinkTime, growTime, peakScale, settleTime }) {
  const shrink = smooth(progress(age, shrinkTime))
  const elapsed = age - shrinkTime
  const peak = peakScale / 100
  const result = elapsed < 0 ? 0 : elapsed < growTime
    ? peak * smooth(progress(elapsed, growTime))
    : peak + (1 - peak) * smooth(progress(elapsed - growTime, settleTime))
  return { converge: shrink, oldScale: 1 - shrink, resultScale: result }
}
