const placements = {
  'coin-1': [0.0805, 0.2349, 0.7987, 0.5638],
  'coin-2': [0.094, 0.2148, 0.7852, 0.6107],
  'coin-3': [0.0805, 0.1477, 0.8456, 0.745],
  'coin-4': [0.0604, 0.1208, 0.8792, 0.7987],
  'coin-5': [0.047, 0.0805, 0.906, 0.8792],
  'energy-1': [0.2148, 0.2483, 0.5302, 0.604],
  'energy-2': [0.2617, 0.2081, 0.5436, 0.6846],
  'energy-3': [0.2148, 0.1678, 0.6242, 0.7651],
  'energy-4': [0.2148, 0.1275, 0.6309, 0.8054],
  'energy-5': [0.094, 0.0403, 0.8188, 0.9664],
  'gem-1': [0.2416, 0.349, 0.4765, 0.4362],
  'gem-2': [0.1611, 0.2819, 0.6779, 0.5101],
  'gem-3': [0.1477, 0.2483, 0.7584, 0.5772],
  'gem-4': [0.0336, 0.1141, 0.9329, 0.7852],
  'energy-chest': [0.0537, 0.094, 0.906, 0.8054],
  'gem-chest': [0.0268, 0.0537, 0.9463, 0.8859],
  'piggy': [0.0268, 0.1141, 0.9195, 0.8054],
  'welcome': [0.0336, 0.094, 0.9329, 0.8389],
  'selection': [-0.0671, -0.0604, 1.1208, 1.1141],
  'crown': [-0.0336, 0.7248, 0.3154, 0.2752],
}

const images = new Map()
if (typeof Image === 'function') {
  for (const key of Object.keys(placements)) {
    const image = new Image()
    image.src = new URL(`./resource-art/${key}.webp`, import.meta.url).href
    images.set(key, image)
  }
}

export function resourceImage(key) {
  const image = images.get(key)
  return image?.naturalWidth ? image : null
}

export function paintResource(ctx, key, cell) {
  const image = resourceImage(key)
  if (!image) return false
  const [x, y, w, h] = placements[key]
  ctx.drawImage(image, cell.x + cell.w * x, cell.y + cell.h * y, cell.w * w, cell.h * h)
  return true
}

export function resourceKey(piece) {
  if (piece.kind === 'potion') return `energy-${piece.tier}`
  if (piece.kind === 'gem') return `gem-${piece.tier}`
  if (piece.kind === 'producer' && piece.producerId === 'piggy') return 'piggy'
  if (piece.kind === 'chest') {
    if (piece.box === 'energy') return 'energy-chest'
    if (piece.box === 'welcome') return 'welcome'
    if (piece.box === 'gem') return 'gem-chest'
  }
  if (piece.kind === 'product') {
    if (piece.line === 'coin') return `coin-${piece.level}`
    if (piece.line === 'gemline') return `gem-${piece.level}`
  }
  return null
}
