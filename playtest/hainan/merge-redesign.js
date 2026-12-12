const compactSkin = new Set(["wood", "dining-room", "counter"]);
const assets = [
  'board', 'wood', 'dining-room', 'counter', 'tray', 'tray-shadow', 'order-price',
  'order-coin', 'check', 'done', 'build', 'stash', 'info', 'detail', 'delete', 'sell',
  'undo', 'alert', 'energy', 'coin', 'gem',
  'plus', 'shop', 'avatar', 'star', 'star-fill', 'shop-alert', 'reward',
  'reward-badge', 'daily', 'warehouse', 'ribbon-title', 'intro-guest',
  'intro-dialogue', 'story-base', 'story-hammer', 'intro-story-base', 'intro-story-hammer',
  ...Array.from({ length: 9 }, (_, index) => 'guest-' + index),
];
export const mergeSkin = new Map(assets.map(name => {
  const image = new Image();
  image.fetchPriority = ['avatar','star','energy','coin','gem','plus'].includes(name) ? 'high' : 'low';
  image.src = new URL('./merge-redesign/' + name + (compactSkin.has(name) ? '-mobile.webp' : '.png'), import.meta.url).href;
  return [name, image];
}));
export function paintSkin(ctx, name, box) {
  const image = mergeSkin.get(name);
  if (image?.naturalWidth && box.w > 0 && box.h > 0) {
    ctx.drawImage(image, box.x, box.y, box.w, box.h);
  }
}

export function paintHammer(ctx, box, now, intro) {
  const key = intro ? 'intro-story' : 'story';
  paintSkin(ctx, key + '-base', box);
  const phase = (now % 1250) / 1250;
  const angle = phase < .31 ? -.24 * Math.sin(phase / .31 * Math.PI / 2)
    : phase < .46 ? -.24 + .38 * ((phase - .31) / .15) ** 2
    : phase < .67 ? .14 * Math.cos((phase - .46) / .21 * Math.PI * 1.5) * (1 - (phase - .46) / .21) : 0;
  const x = box.x + box.w * .26;
  const y = box.y + box.h * .77;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.translate(-x, -y);
  paintSkin(ctx, key + '-hammer', box);
  ctx.restore();
}

export function skinText(ctx, value, x, y, size, fill, outline, align = 'center') {
  ctx.save();
  ctx.font = Math.round(size) + 'px "975 Maru", sans-serif';
  ctx.textBaseline = 'middle';
  ctx.textAlign = align;
  if (outline) {
    ctx.strokeStyle = outline;
    ctx.lineWidth = Math.max(1, size * .15);
    ctx.lineJoin = 'round';
    ctx.strokeText(value, x, y);
  }
  ctx.fillStyle = fill;
  ctx.fillText(value, x, y);
  ctx.restore();
}
