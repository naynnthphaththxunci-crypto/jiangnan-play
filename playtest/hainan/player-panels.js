import { paintSkin } from './merge-redesign.js';
const images = new Map();
const assets = [
  'profile', 'glow', 'rename', 'effects-on', 'effects-off', 'music-on', 'music-off',
  'hint-on', 'hint-off', 'tutorial-arrow', 'save', 'check', 'xp-empty', 'xp-full', 'level', 'gift',
  'task', 'hammer-frame', 'hammer-head', 'default-avatar', 'warehouse',
  ...Array.from({ length: 6 }, (_, index) => `avatar-${index + 1}`),
];

export function loadPlayerArt() {
  return assets.map(name => {
    const image = new Image();
    image.src = new URL(`./player-ui/${name}.webp`, import.meta.url).href;
    images.set(name, image);
    return image;
  });
}

export function paintPlayerArt(ctx, name, box) {
  const image = images.get(name);
  if (!image?.naturalWidth || box.w <= 0 || box.h <= 0) return;
  ctx.drawImage(image, box.x, box.y, box.w, box.h);
}

export function contains(box, x, y) {
  return box.w > 0 && x >= box.x && x <= box.x + box.w && y >= box.y && y <= box.y + box.h;
}

function panel(frame, width, height) {
  const scale = Math.min(frame.w * 950 / 1080 / width, frame.h * 1293 / 2340 / height);
  return { x: (frame.w - width * scale) / 2, y: frame.h * 1085.5 / 2340 - height * scale / 2,
    w: width * scale, h: height * scale, scale };
}

function region(base, x, y, w, h) {
  const scale = base.scale;
  return { x: base.x + x * scale, y: base.y + y * scale, w: w * scale, h: h * scale };
}

function shade(ctx, frame) {
  ctx.fillStyle = 'rgba(22, 11, 24, .62)';
  ctx.fillRect(0, 0, frame.w, frame.h);
}

function label(ctx, text, x, y, size, { light = false, outline, maxWidth } = {}) {
  ctx.save();
  ctx.font = `800 ${size}px "975 Maru", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  if (outline) {
    ctx.lineWidth = size * .15;
    ctx.strokeStyle = outline;
    ctx.strokeText(text, x, y, maxWidth ?? 10000);
  }
  ctx.fillStyle = light ? '#fff8e6' : '#602e1e';
  ctx.fillText(text, x, y, maxWidth ?? 10000);
  ctx.restore();
}

export function scaleBox(box, scale) {
  return { x: box.x + box.w * (1 - scale) / 2, y: box.y + box.h * (1 - scale) / 2,
    w: box.w * scale, h: box.h * scale };
}

export function profileLayout(frame) {
  const base = panel(frame, 1101, 1429);
  const box = (...values) => region(base, ...values);
  return { base, box, close: box(900, 44, 154, 163), rename: box(409, 238, 512, 86),
    save: box(348, 1087, 405, 149),
    toggles: [box(413, 342, 98, 107), box(539, 342, 96, 105), box(664, 341, 98, 106)],
    avatars: Array.from({ length: 6 }, (_, index) =>
      box([214, 465, 714][index % 3], index < 3 ? 639 : 859, 171, 165)),
  };
}

export function profileSettings(state) {
  return { avatar: Number.isInteger(state.profileAvatar) && state.profileAvatar >= 0 && state.profileAvatar < 6
    ? state.profileAvatar : 0, name: state.profileName ?? '', effects: state.effectsOn ?? !state.soundMuted,
    music: state.musicOn ?? !state.soundMuted, hint: state.mergeHintsOn ?? true };
}

const saveFrames = [[0, 1], [.22, .82], [.52, 1.12], [.77, .96], [1, 1]];
function saveScale(elapsed) {
  const progress = Math.max(0, Math.min(1, elapsed / 150));
  const index = saveFrames.findIndex(([time]) => time >= progress);
  if (index <= 0) return 1;
  const [start, from] = saveFrames[index - 1];
  const [end, to] = saveFrames[index];
  return from + (to - from) * (progress - start) / (end - start);
}

export function drawProfile(ctx, frame, state, draft, neededXp, now) {
  const { base, box, avatars, toggles, save } = profileLayout(frame);
  const scale = base.scale;
  const settings = profileSettings(state);
  shade(ctx, frame);
  paintPlayerArt(ctx, `avatar-${draft.avatar + 1}`, box(166, 243, 211, 204));
  paintPlayerArt(ctx, 'profile', box(26, 0, 1051, 1429));
  paintPlayerArt(ctx, 'rename', box(862, 257, 50, 54));
  label(ctx, draft.name || '点击改名', base.x + 625 * scale, base.y + 281 * scale, scale * 38,
    { maxWidth: 410 * scale });
  ['effects', 'music', 'hint'].forEach((name, index) =>
    paintPlayerArt(ctx, `${name}-${settings[name] ? 'on' : 'off'}`, toggles[index]));
  const bar = box(153, 470, 796, 139);
  paintPlayerArt(ctx, 'xp-empty', bar);
  const track = box(163, 523, 771, 64);
  const fill = images.get('xp-full');
  const progress = Math.min(1, Math.max(0, state.xp / neededXp));
  if (fill?.naturalWidth && progress > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(track.x, track.y, track.w, track.h, track.h / 2);
    ctx.clip();
    ctx.beginPath();
    ctx.rect(track.x, track.y, track.w * progress, track.h);
    ctx.clip();
    // The PSD's full layer has its own frame and different transparent padding.
    ctx.drawImage(fill, 12, 24, 766, 68, track.x, track.y, track.w, track.h);
    ctx.restore();
  }
  paintPlayerArt(ctx, 'level', box(128, 464, 130, 124));
  paintPlayerArt(ctx, 'gift', box(856, 470, 110, 116));
  label(ctx, String(state.level), base.x + 194 * scale, base.y + 531 * scale, 52 * scale,
    { outline: '#fff6db' });
  label(ctx, `${state.xp}/${neededXp}`, track.x + track.w / 2, track.y + track.h / 2, 44 * scale,
    { light: true, outline: '#683b29' });
  avatars.forEach((avatar, index) => {
    if (index === draft.avatar) paintPlayerArt(ctx, 'glow',
      { x: avatar.x - 39 * scale, y: avatar.y - 40 * scale, w: 249 * scale, h: 247 * scale });
    paintPlayerArt(ctx, `avatar-${index + 1}`, avatar);
    if (index === draft.avatar) paintPlayerArt(ctx, 'check',
      { x: avatar.x + 103 * scale, y: avatar.y + 76 * scale, w: 119 * scale, h: 163 * scale });
  });
  paintPlayerArt(ctx, 'save', scaleBox(save, saveScale(now - draft.savedAt)));
}

export function drawHudAvatar(ctx, frame, state) {
  const box = frame.avatarSlot;
  const avatar = profileSettings(state).avatar;
  const width = box.w * .78;
  const height = box.w * .77;
  const x = box.x + (box.w - width) / 2;
  const y = box.y + box.h * .06;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, width * .22);
  ctx.clip();
  paintPlayerArt(ctx, avatar ? `avatar-${avatar + 1}` : 'default-avatar',
    avatar ? { x, y, w: width, h: height } : { x: x - width * .18, y: y - height * .37, w: width * 1.3, h: height * 1.72 });
  ctx.restore();
}

export function taskLayout(frame) {
  const base = panel(frame, 1070, 1470);
  const box = (...values) => region(base, ...values);
  return { base, box, close: box(853, 145, 157, 152), start: box(240, 1065, 590, 168) };
}

export const taskOpenMs = 290;

export function drawTask(ctx, frame, title, price, drawCoin, drawPortrait, elapsed) {
  const { base, box, start } = taskLayout(frame);
  const scale = base.scale;
  shade(ctx, frame);
  const points = [[0, .74], [90, 1.075], [156, .965], [220, 1.025], [taskOpenMs, 1]];
  const next = points.findIndex(([time]) => time > elapsed);
  let bounce = 1;
  if (next > 0) {
    const [fromTime, fromScale] = points[next - 1];
    const [toTime, toScale] = points[next];
    const progress = Math.max(0, (elapsed - fromTime) / (toTime - fromTime));
    bounce = fromScale + (toScale - fromScale) * (.5 - .5 * Math.cos(progress * Math.PI));
  }
  const centerX = base.x + base.w / 2;
  const centerY = base.y + base.h / 2;
  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.scale(bounce, bounce);
  ctx.translate(-centerX, -centerY);
  paintPlayerArt(ctx, 'task', base);
  const portrait = box(153, 383, 265, 253);
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(portrait.x + portrait.w / 2, portrait.y + portrait.h / 2, portrait.w / 2, portrait.h / 2, 0, 0, Math.PI * 2);
  ctx.clip();
  drawPortrait(portrait);
  ctx.restore();
  label(ctx, title, base.x + 648 * scale, base.y + 501 * scale, 59 * scale, { maxWidth: 405 * scale });
  const textStyle = { light: true, outline: '#446331' };
  label(ctx, '开始', start.x + start.w * .34, start.y + start.h / 2, 70 * scale, textStyle);
  drawCoin(box(522, 1114, 84, 62));
  label(ctx, String(price), start.x + start.w * .70, start.y + start.h / 2, 68 * scale, textStyle);
  ctx.restore();
}

export function warehouseLayout(frame) {
  const scale = Math.min(frame.w / 1080, frame.h / 2340);
  const base = { x: (frame.w - 1080 * scale) / 2, y: Math.max(0, frame.h - 2340 * scale), scale, w: 1080 * scale, h: 2340 * scale };
  const box = (...values) => region(base, ...values);
  const slots = Array.from({ length: 16 }, (_, index) =>
    box(125 + (index % 4) * 208, [716, 1001, 1296, 1600][Math.floor(index / 4)], 182, 181));
  return { base, slots, close: box(927, 460, 140, 140), previous: box(365, 1940, 125, 90),
    next: box(590, 1940, 125, 90) };
}

export function drawWarehouse(ctx, frame, pieces, page, paintPiece) {
  const { base, slots, previous, next } = warehouseLayout(frame);
  shade(ctx, frame);
  paintSkin(ctx, 'warehouse', region(base, 7, 460, 1059, 1595));
  paintSkin(ctx, 'ribbon-title', region(base, 296, 406, 481, 177));
  slots.forEach((slot, index) => {
    const piece = pieces[page * slots.length + index];
    if (piece) paintPiece(piece, scaleBox(slot, .88));
  });
  if (pieces.length > slots.length) {
    const pages = Math.ceil(pieces.length / slots.length);
    const style = { light: true, outline: '#472344' };
    if (page) label(ctx, '‹', previous.x + previous.w / 2, previous.y + previous.h / 2, 78 * base.scale, style);
    if (page + 1 < pages) label(ctx, '›', next.x + next.w / 2, next.y + next.h / 2, 78 * base.scale, style);
    label(ctx, `${page + 1}/${pages}`, base.x + base.w / 2, previous.y + previous.h / 2, 50 * base.scale, style);
  }
}

export function drawMainTaps(ctx, taps, now) {
  for (const { x, y, time } of taps) {
    const progress = (now - time) / 490;
    if (progress < 0 || progress >= 1) continue;
    const radius = 6 + 22 * (1 - Math.pow(1 - progress, 2));
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - progress * 1.75);
    ctx.shadowColor = '#ffee83';
    ctx.shadowBlur = 9;
    ctx.strokeStyle = '#fff2a9';
    ctx.lineWidth = 1 + 2 * (1 - progress);
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.stroke();
    const glow = ctx.createRadialGradient(x, y, 0, x, y, radius);
    glow.addColorStop(0, '#fff8a9dd');
    glow.addColorStop(1, '#ffe97800');
    ctx.fillStyle = glow;
    ctx.fill();
    ctx.globalAlpha = 1 - progress;
    ctx.fillStyle = '#fff4b6';
    for (let index = 0; index < 8; index++) {
      const angle = index * Math.PI / 4 + .2 * (index % 3);
      const distance = radius * (.71 + index % 3 * .17) + 15 * progress;
      ctx.beginPath();
      ctx.arc(x + Math.cos(angle) * distance, y + Math.sin(angle) * distance, (1.35 + index % 2) * (1 - progress), 0, 2 * Math.PI);
      ctx.fill();
    }
    ctx.restore();
  }
}


export const hammerJumpMs = 420;
export const rewardFlightMs = 390;
export const rewardStaggerMs = 55;
const xpStars = 4;
const xpArrivalMs = 95;
export const storyXpFlightMs = rewardFlightMs + (xpStars - 1) * rewardStaggerMs + xpArrivalMs;

export function rewardFlightPose({ fromX, fromY, toX, toY, bend }, progress) {
  const travel = progress ** 2 * (3 - 2 * progress);
  const rest = 1 - travel;
  const controlX = (fromX + toX) / 2 + bend;
  const controlY = fromY - 80;
  return {
    x: rest ** 2 * fromX + 2 * rest * travel * controlX + travel ** 2 * toX,
    y: rest ** 2 * fromY + 2 * rest * travel * controlY + travel ** 2 * toY,
    scale: progress < .32 ? .38 + .79 * progress / .32 : 1.17 - .84 * (progress - .32) / .68,
  };
}

export function hammerJump(box, elapsed) {
  const rise = Math.min(1, Math.max(0, elapsed / 240));
  const settle = Math.min(1, Math.max(0, (elapsed - 240) / 180));
  const offset = rise < 1 ? (1 - rise) ** 3 * .92 - .13 * rise : -.13 * (1 - settle) ** 2 + .055 * Math.sin(Math.PI * settle);
  const scale = elapsed < 240 ? .76 + .31 * (1 - (1 - rise) ** 2) : 1 + .07 * (1 - settle) - .07 * Math.sin(Math.PI * settle);
  return { ...scaleBox(box, scale), y: box.y + box.h * offset };
}

export function drawStoryXp(ctx, frame, amount, elapsed) {
  const avatar = frame.avatarSlot;
  const toX = avatar.x + avatar.w * .5;
  const toY = avatar.y + avatar.h * .51;
  const fromX = frame.w * .5;
  const fromY = frame.h * .57;
  const starSize = Math.max(22, Math.min(46, frame.w * .105));

  for (let index = 0; index < xpStars; index++) {
    const age = elapsed - index * rewardStaggerMs;
    if (age < 0 || age >= rewardFlightMs + xpArrivalMs) continue;
    if (age >= rewardFlightMs) {
      const impact = (age - rewardFlightMs) / xpArrivalMs;
      ctx.save();
      ctx.globalAlpha = .46 * (1 - impact);
      ctx.strokeStyle = '#fff1ae';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(toX, toY, avatar.w * (.28 + .30 * impact), 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      continue;
    }
    const bend = frame.w * .1 + (index - 1.5) * 13;
    const { x, y, scale } = rewardFlightPose({ fromX, fromY, toX, toY, bend }, age / rewardFlightMs);
    const size = starSize * scale;
    ctx.save();
    ctx.shadowColor = '#ffd36b';
    ctx.shadowBlur = 7 * scale;
    paintPlayerArt(ctx, 'level', { x: x - size / 2, y: y - size / 2, w: size, h: size });
    ctx.restore();
    label(ctx, 'XP', x, y + size * .03, size * .32, { light: true, outline: '#a55d20' });
  }
  if (elapsed < 280) {
    ctx.save();
    ctx.globalAlpha = 1 - Math.max(0, (elapsed - 140) / 140);
    label(ctx, `+${amount}`, fromX, fromY + starSize * .65 - elapsed * .025, starSize * .43,
      { light: true, outline: '#81501e' });
    ctx.restore();
  }
}
