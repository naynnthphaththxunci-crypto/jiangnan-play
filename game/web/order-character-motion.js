const jumpMs = 520
const breathMs = 2800
const ease = t => t * t * (3 - 2 * t)
const mix = (a, b, t) => a + (b - a) * t

export function orderCharacterPose(age) {
  const t = Math.max(0, age) / jumpMs
  if (t < 0.68) {
    const travel = 1 - (1 - t / 0.68) ** 2
    return { y: mix(0.78, -0.10, travel), sx: mix(0.9, 1.025, travel), sy: mix(0.83, 1.035, travel) }
  }
  if (t < 0.86) {
    const land = ease((t - 0.68) / 0.18)
    return { y: mix(-0.10, 0.012, land), sx: mix(1.025, 1.046, land), sy: mix(1.035, 0.967, land) }
  }
  if (t < 1) {
    const settle = ease((t - 0.86) / 0.14)
    return { y: mix(0.012, 0, settle), sx: mix(1.046, 1, settle), sy: mix(0.967, 1, settle) }
  }
  const breath = (1 - Math.cos((age - jumpMs) / breathMs * Math.PI * 2)) / 2
  return { y: -0.016 * breath, sx: 1 + 0.007 * breath, sy: 1 + 0.022 * breath }
}

export function drawOrderCharacter(ctx, image, source, box, age) {
  if (!image?.naturalWidth || !image.naturalHeight || box.w <= 0 || box.h <= 0) return false
  const fit = Math.min(box.w / source.w, box.h / source.h)
  const w = source.w * fit
  const h = source.h * fit
  const pose = orderCharacterPose(age)
  ctx.save()
  ctx.translate(box.x + box.w / 2, box.y + box.h + h * pose.y)
  ctx.scale(pose.sx, pose.sy)
  ctx.drawImage(image, source.x, source.y, source.w, source.h, -w / 2, -h, w, h)
  ctx.restore()
  return true
}
