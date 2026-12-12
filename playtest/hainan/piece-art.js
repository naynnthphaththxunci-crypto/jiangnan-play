import { items as suppliedItems, producers as suppliedProducers } from './hainan-art/placements.js'

function assetUrls(chains, directory) {
  return Object.fromEntries(Object.entries(chains).flatMap(([id, levels]) =>
    Object.entries(levels).map(([level, placement]) => [
      `./assets/${directory}/${id}_${level}.png`,
      new URL(`./hainan-art/${placement.asset}`, import.meta.url).href,
    ])))
}

const suppliedItemAssets = assetUrls(suppliedItems, 'items')
const suppliedProducerAssets = assetUrls(suppliedProducers, 'producers')
export { suppliedItemAssets, suppliedItems, suppliedProducerAssets, suppliedProducers }

export const suppliedLineNames = {
  food: '烤面包',
  meat: '海南方糕',
  bev: '冷饮冰沙',
  mint: '清补凉',
  toy: '早茶点心',
  wand: '海南粉汤',
  bed: '海南文昌鸡',
  plant: '椰子蛋糕',
  fish: '海南海鲜',
  dog: '招财猫摆件',
}

export const suppliedProducerNames = {
  food: '点心餐车',
  bev: '冷饮机',
  toy: '蒸煮炉',
  bed: '文昌鸡舍',
  boat: '捕鱼船',
  net: '鲜货冰箱',
  plant: '椰子树',
  dog: '招财猫神龛',
}

const levels = [...Object.values(suppliedItems), ...Object.values(suppliedProducers)]
export const suppliedPlacementSet = new Set(levels.flatMap(chain => Object.values(chain)))

export function pieceRect(box, placement, legacyCellWidth) {
  const scale = suppliedPlacementSet.has(placement) ? box.w : box.w / legacyCellWidth
  return {
    x: box.x + placement.x * scale,
    y: box.y + placement.y * scale,
    w: placement.w * scale,
    h: placement.h * scale,
  }
}
