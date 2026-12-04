import { defaultMergeMotion, loadMergeMotion, mergeControls, mergePose, mergeStorageKey } from './merge-motion.js'

const form = document.querySelector('#motion')
const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
const speed = document.querySelector('#speed')
const status = document.querySelector('#status')
const oldPiece = new Image()
const newPiece = new Image()
oldPiece.src = './paper-crate/1.webp'
newPiece.src = './paper-crate/2.webp'

let settings = loadMergeMotion()
let start = performance.now()


for (const { key, label, min, max, unit } of mergeControls) {
  const fieldset = form.querySelector('fieldset')
  fieldset.insertAdjacentHTML('beforeend', `<label>${label}<input type="number" name="${key}" min="${min}" max="${max}" required value="${settings[key]}"><span>${unit}</span></label>`)
}

function replay() {
  start = performance.now()
}

function drawPiece(image, x, scale) {
  if (!image.naturalWidth || scale <= 0) return
  const ratio = 88 * scale / Math.max(image.naturalWidth, image.naturalHeight)
  const w = image.naturalWidth * ratio
  const h = image.naturalHeight * ratio
  ctx.drawImage(image, x - w / 2, 100 - h / 2, w, h)
}

function paint(now) {
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.fillStyle = '#f5d9bb'
  ctx.fillRect(25, 42, 115, 116)
  ctx.fillStyle = '#e9c3a3'
  ctx.fillRect(140, 42, 115, 116)
  const pose = mergePose((now - start) * Number(speed.value), settings)
  drawPiece(oldPiece, 82.5 + 115 * pose.converge, pose.oldScale)
  drawPiece(oldPiece, 197.5, pose.oldScale)
  drawPiece(newPiece, 197.5, pose.resultScale)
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
    localStorage.setItem(mergeStorageKey, JSON.stringify(settings))
    status.value = '已保存。同一浏览器的本地棋盘已应用。'
  } catch {
    status.value = '保存失败，可以先导出参数。'
  }
})
document.querySelector('#reset').addEventListener('click', () => {
  settings = { ...defaultMergeMotion }
  for (const [key, value] of Object.entries(settings)) form.elements.namedItem(key).value = value
  status.value = '已恢复默认，点击保存后应用。'
  replay()
})
document.querySelector('#export').addEventListener('click', () => {
  if (!form.reportValidity()) return
  const url = URL.createObjectURL(new Blob([JSON.stringify(settings, null, 2)], { type: 'application/json' }))
  const link = document.createElement('a')
  link.href = url
  link.download = '棋子合成动画.json'
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
})
requestAnimationFrame(paint)
