export const tapStorageKey = 'jiangnan.pieceTapCurve.v1'

export const defaultTapFrames = [
  { time: 0, scale: 1, incoming: 0, outgoing: 0.0001758205192766038 },
  { time: 98, scale: 0.85, incoming: -0.002053563893610798, outgoing: 0.003112072862638112 },
  { time: 251, scale: 1.23, incoming: 0, outgoing: 0.0000387576783452033 },
  { time: 527, scale: 0.93, incoming: 0.00011943519583106944, outgoing: -0.0000390820857523516 },
  { time: 717, scale: 1.12, incoming: 0.0001297113252322754, outgoing: -0.00005084909208681018 },
  { time: 921, scale: 1, incoming: -0.0012050572520535144, outgoing: 0 },
]

export function isTapCurve(frames) {
  return Array.isArray(frames) && frames.length === defaultTapFrames.length &&
    frames.every((frame, index) => frame &&
      Number.isInteger(frame.time) && frame.time <= 1500 &&
      (index ? frame.time - frames[index - 1].time >= 8 : frame.time === 0) &&
      Number.isFinite(frame.scale) && frame.scale >= .4 && frame.scale <= 1.6 &&
      (index > 0 && index < frames.length - 1 || frame.scale === 1) &&
      [frame.incoming, frame.outgoing].every(slope => Number.isFinite(slope) && Math.abs(slope) <= .04))
}

export function loadTapCurve() {
  try {
    const frames = JSON.parse(localStorage.getItem(tapStorageKey))
    if (isTapCurve(frames)) return frames
  } catch {}
  return structuredClone(defaultTapFrames)
}

const activeFrames = loadTapCurve()
export let pieceTapDuration = activeFrames.at(-1).time

if (typeof window !== 'undefined') {
  window.addEventListener('storage', event => {
    if (event.key !== tapStorageKey && event.key !== null) return
    activeFrames.splice(0, activeFrames.length, ...loadTapCurve())
    pieceTapDuration = activeFrames.at(-1).time
  })
}

export function tapControlPoints(from, to) {
  const third = (to.time - from.time) / 3
  return [
    { time: from.time + third, scale: from.scale + from.outgoing * third },
    { time: to.time - third, scale: to.scale - to.incoming * third },
  ]
}

export function pieceTapScale(age, initialScale = 1, frames = activeFrames) {
  if (age <= 0) return initialScale
  for (let index = 1; index < frames.length; index++) {
    const to = frames[index]
    if (age > to.time) continue
    const previous = frames[index - 1]
    const from = index === 1 ? { ...previous, scale: initialScale } : previous
    const [a, b] = tapControlPoints(from, to)
    const t = (age - from.time) / (to.time - from.time)
    const u = 1 - t
    return u ** 3 * from.scale + 3 * u ** 2 * t * a.scale +
      3 * u * t ** 2 * b.scale + t ** 3 * to.scale
  }
  return 1
}
