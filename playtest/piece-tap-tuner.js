import { defaultTapFrames, isTapCurve, loadTapCurve, pieceTapScale, tapControlPoints, tapStorageKey } from './piece-tap-curve.js'

const graph = document.querySelector('#graph')
const table = document.querySelector('#frames')
const status = document.querySelector('#status')
const range = document.querySelector('#range')
const preview = document.querySelector('#preview img')
const speed = document.querySelector('#speed')
const plot = { x: 54, y: 18, w: 585, h: 252 }
const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
let frames = loadTapCurve()
let drag = null
let animation = 0
const x = time => plot.x + time / Number(range.value) * plot.w
const y = scale => plot.y + (1.6 - scale) / 1.2 * plot.h
const xy = point => `${x(point.time)} ${y(point.scale)}`

function renderGraph() {
  const grid = [0.4, .6, .8, 1, 1.2, 1.4, 1.6].map(scale =>
    `<path class="${scale === 1 ? 'baseline' : 'grid'}" d="M ${plot.x} ${y(scale)} h ${plot.w}"/><text x="7" y="${y(scale) + 4}">${Math.round(scale * 100)}%</text>`)
  for (let step = 0; step <= 4; step++) {
    const time = Number(range.value) * step / 4
    grid.push(`<path class="grid" d="M ${x(time)} ${plot.y} v ${plot.h}"/><text text-anchor="middle" x="${x(time)}" y="295">${time}</text>`)
  }
  let path = `M ${xy(frames[0])}`
  const handles = []
  for (let index = 1; index < frames.length; index++) {
    const from = frames[index - 1]
    const to = frames[index]
    const [a, b] = tapControlPoints(from, to)
    path += ` C ${xy(a)} ${xy(b)} ${xy(to)}`
    for (const [point, anchor, key, frameIndex] of [[a, from, 'outgoing', index - 1], [b, to, 'incoming', index]]) {
      const handleY = clamp(y(point.scale), plot.y, plot.y + plot.h)
      handles.push(`<path class="handle-line" d="M ${xy(anchor)} L ${x(point.time)} ${handleY}"/><circle data-kind="handle" data-index="${frameIndex}" data-key="${key}" cx="${x(point.time)}" cy="${handleY}" r="6"/>`)
    }
  }
  const nodes = frames.map((frame, index) =>
    `<circle data-kind="frame" data-index="${index}" cx="${x(frame.time)}" cy="${y(frame.scale)}" r="8"><title>第 ${index + 1} 点 · ${frame.time} ms · ${Math.round(frame.scale * 100)}%</title></circle>`)
  graph.innerHTML = `${grid.join('')}<path class="curve" d="${path}"/>${handles.join('')}${nodes.join('')}`
}

function renderTable() {
  table.innerHTML = frames.map((frame, index) => `<tr><th scope="row">${index + 1}</th>
    <td><input aria-label="第 ${index + 1} 点时间" type="number" data-index="${index}" data-key="time" value="${frame.time}" ${index === 0 ? 'disabled' : ''}></td>
    <td><input aria-label="第 ${index + 1} 点大小" type="number" data-index="${index}" data-key="scale" value="${Math.round(frame.scale * 100)}" ${index === 0 || index === frames.length - 1 ? 'disabled' : ''}></td></tr>`).join('')
}

function ensureRange() {
  if (frames.at(-1).time > Number(range.value)) {
    range.value = Array.from(range.options).find(option => Number(option.value) >= frames.at(-1).time).value
  }
}

function editFrame(index, time, scale, maxTime = 1500) {
  if (index > 0) frames[index].time = clamp(Math.round(time), frames[index - 1].time + 8, (frames[index + 1]?.time ?? maxTime + 8) - 8)
  if (index > 0 && index < frames.length - 1) frames[index].scale = clamp(Math.round(scale * 100) / 100, .4, 1.6)
  status.value = '有未保存的调整'
}

function play() {
  cancelAnimationFrame(animation)
  const start = performance.now()
  const rate = Number(speed.value)
  const curve = structuredClone(frames)
  function tick(now) {
    const elapsed = (now - start) * rate
    preview.style.transform = `scale(${pieceTapScale(elapsed, 1, curve)})`
    if (elapsed < curve.at(-1).time) animation = requestAnimationFrame(tick)
  }
  animation = requestAnimationFrame(tick)
}

graph.addEventListener('pointerdown', event => {
  const target = event.target.closest('[data-kind]')
  if (!target) return
  drag = { ...target.dataset, index: Number(target.dataset.index), id: event.pointerId }
  graph.setPointerCapture(event.pointerId)
})
graph.addEventListener('pointermove', event => {
  if (!drag || drag.id !== event.pointerId) return
  const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(graph.getScreenCTM().inverse())
  const { kind, index, key } = drag
  const scale = 1.6 - clamp((point.y - plot.y) / plot.h, 0, 1) * 1.2
  if (kind === 'frame') {
    editFrame(index, clamp((point.x - plot.x) / plot.w, 0, 1) * Number(range.value), scale, Number(range.value))
  } else {
    const direction = key === 'outgoing' ? 1 : -1
    const frame = frames[index]
    const third = Math.abs(frames[index + direction].time - frame.time) / 3
    frame[key] = clamp((scale - frame.scale) / (third * direction), -.04, .04)
    status.value = '有未保存的调整'
  }
  renderGraph()
  renderTable()
})
graph.addEventListener('lostpointercapture', () => { drag = null })
range.addEventListener('change', () => { ensureRange(); renderGraph() })
table.addEventListener('change', event => {
  const { index, key } = event.target.dataset
  const frame = frames[index]
  const value = event.target.valueAsNumber
  if (frame && Number.isFinite(value)) editFrame(Number(index), key === 'time' ? value : frame.time, key === 'scale' ? value / 100 : frame.scale)
  ensureRange()
  renderGraph()
  renderTable()
})
document.querySelector('#preview').addEventListener('click', play)
document.querySelector('#play').addEventListener('click', play)
document.querySelector('#save').addEventListener('click', () => {
  try {
    if (!isTapCurve(frames)) throw new Error()
    localStorage.setItem(tapStorageKey, JSON.stringify(frames))
    status.value = '已保存。同一浏览器的本地棋盘会使用这条曲线。'
  } catch {
    status.value = '保存失败。你可以先导出参数。'
  }
})
document.querySelector('#reset').addEventListener('click', () => {
  frames = structuredClone(defaultTapFrames)
  status.value = '已恢复默认，点击保存后应用到棋盘。'
  renderGraph()
  renderTable()
})
document.querySelector('#export').addEventListener('click', () => {
  const link = document.createElement('a')
  const url = URL.createObjectURL(new Blob([JSON.stringify(frames, null, 2)], { type: 'application/json' }))
  link.href = url
  link.download = '棋子回弹.json'
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
})
ensureRange()
renderGraph()
renderTable()
