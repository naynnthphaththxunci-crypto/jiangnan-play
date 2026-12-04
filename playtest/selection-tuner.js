import art from './ui-media-5.js'
import { defaultSelectionMotion, drawSelectionFrame, loadSelectionMotion, selectionControls, selectionPose, selectionStorageKey } from './selection-motion.js'

const form = document.querySelector('#motion')
const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
const speed = document.querySelector('#speed')
const status = document.querySelector('#status')
const frame = new Image()
const piece = new Image()
frame.src = art[67]
piece.src = './paper-crate/5.webp'

let settings = loadSelectionMotion()
let start = performance.now()
const cell = { x: 62, y: 42, w: 116, h: 116 }

for (const { key, label, min, max, unit } of selectionControls) {
  const fieldset = document.querySelector(key.startsWith('breath') ? '#breath' : '#enter')
  fieldset.insertAdjacentHTML('beforeend', `<label>${label}<input type="number" name="${key}" min="${min}" max="${max}" required value="${settings[key]}"><span>${unit}</span></label>`)
}

function replay() {
  start = performance.now()
}

function paint(now) {
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.fillStyle = '#f5d9bb'
  ctx.fillRect(cell.x, cell.y, cell.w, cell.h)
  if (piece.naturalWidth) {
    const ratio = 92 / Math.max(piece.naturalWidth, piece.naturalHeight)
    const w = piece.naturalWidth * ratio
    const h = piece.naturalHeight * ratio
    ctx.drawImage(piece, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h)
  }
  drawSelectionFrame(ctx, frame, cell, selectionPose((now - start) * Number(speed.value), settings))
  requestAnimationFrame(paint)
}

form.addEventListener('submit', event => event.preventDefault())
form.addEventListener('input', event => {
  if (!event.target.validity.valid) return
  settings[event.target.name] = event.target.valueAsNumber
  status.value = '有未保存的调整'
  replay()
})
speed.addEventListener('change', replay)
document.querySelector('#preview').addEventListener('click', replay)
document.querySelector('#play').addEventListener('click', replay)
document.querySelector('#save').addEventListener('click', () => {
  if (!form.reportValidity()) return
  try {
    localStorage.setItem(selectionStorageKey, JSON.stringify(settings))
    status.value = '已保存。同一浏览器的本地棋盘已应用。'
  } catch {
    status.value = '保存失败，可以先导出参数。'
  }
})
document.querySelector('#reset').addEventListener('click', () => {
  settings = { ...defaultSelectionMotion }
  for (const [key, value] of Object.entries(settings)) form.elements.namedItem(key).value = value
  status.value = '已恢复默认，点击保存后应用。'
  replay()
})
document.querySelector('#export').addEventListener('click', () => {
  if (!form.reportValidity()) return
  const url = URL.createObjectURL(new Blob([JSON.stringify(settings, null, 2)], { type: 'application/json' }))
  const link = document.createElement('a')
  link.href = url
  link.download = '选中框动画.json'
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
})
requestAnimationFrame(paint)
