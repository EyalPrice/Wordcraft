// Wordcraft art, style 2 (round 5): a more grown-up, designed look, inspired by modern design-play games
// (our own drawings, nothing copied). Rules:
// - Flat colors, no glossy gradients or shiny highlights.
// - Things are seen slightly from above (3/4 view): front face, a lighter top face and a darker side face.
// - Real proportions and small real details: seams, handles, legs, stitching, fabric patterns.
// - Same box as before: 100x100, standing on the ground line (y ≈ 94).
import { shade } from './art.js';

const lt = (c, a = 10) => shade(c, a);
const dk = (c, a = -14) => shade(c, a);
const WOOD = '#C08A57';
const WOOD_D = '#8A5A33';
const WHITE = '#F3F1EB';
const INK = '#26313C';
const ground = (cx, rx) => `<ellipse cx="${cx}" cy="94.5" rx="${rx}" ry="${Math.max(1.5, rx * 0.09)}" fill="#0A2540" opacity=".13"/>`;

// A box seen slightly from above: front face (x, y, w, h), top and right side going back by depth d.
function box(x, y, w, h, d, c, { r = 0, top = true, side = true } = {}) {
  const dx = d * 0.55, dy = d * 0.42;
  let s = '';
  if (top) s += `<path d="M${x} ${y} L${x + dx} ${y - dy} L${x + w + dx} ${y - dy} L${x + w} ${y} Z" fill="${lt(c, 9)}"/>`;
  if (side) s += `<path d="M${x + w} ${y} L${x + w + dx} ${y - dy} L${x + w + dx} ${y + h - dy} L${x + w} ${y + h} Z" fill="${dk(c, -13)}"/>`;
  s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  return s;
}
const leg = (x, y, h, c = WOOD_D, w = 3.2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1" fill="${c}"/>`;
const stripes = (x, y, w, h, c, gap = 6, sw = 2) => {
  let s = '';
  for (let i = x + gap / 2; i < x + w; i += gap) s += `<rect x="${i}" y="${y}" width="${sw}" height="${h}" fill="${c}"/>`;
  return s;
};

export const V2_ART = {
  bed_single: (c) => `${ground(50, 46)}
    ${box(6, 34, 10, 60, 14, WOOD, { r: 2 })}
    ${box(14, 70, 72, 14, 24, WOOD)}
    ${leg(16, 84, 10)}${leg(80, 84, 10)}
    ${box(16, 60, 68, 10, 24, WHITE)}
    <rect x="22" y="47" width="22" height="9" rx="4" fill="#FFFFFF"/><path d="M24 55 Q33 58 42 55" stroke="#D9D5CB" stroke-width="1.2" fill="none"/>
    <path d="M44 56 L57 46 L97 46 L84 56 Z" fill="${lt(c, 8)}"/>
    <path d="M84 56 L97 46 L97 64 L84 74 Z" fill="${dk(c, -14)}"/>
    <rect x="44" y="56" width="40" height="18" fill="${c}"/>
    ${stripes(44, 56, 40, 18, lt(c, 14), 8, 2.5)}
    <rect x="44" y="56" width="40" height="3" fill="${dk(c, -8)}"/>`,
  bed_double: (c) => `${ground(50, 47)}
    ${box(4, 26, 12, 68, 16, c, { r: 3 })}
    <path d="M7 32 L7 60 M11 32 L11 60" stroke="${dk(c, -10)}" stroke-width="1.2"/>
    ${box(14, 70, 76, 14, 28, WOOD)}
    ${leg(16, 84, 10)}${leg(84, 84, 10)}
    ${box(16, 60, 72, 10, 28, WHITE)}
    <rect x="20" y="44" width="20" height="9" rx="4" fill="#FFFFFF"/><rect x="28" y="40" width="20" height="9" rx="4" fill="#ECE8DF"/>
    <path d="M42 56 L57 44 L98 44 L86 56 Z" fill="${lt('#6F8FA8', 8)}"/>
    <path d="M86 56 L98 44 L98 62 L86 74 Z" fill="${dk('#6F8FA8', -14)}"/>
    <rect x="42" y="56" width="44" height="18" fill="#6F8FA8"/>
    <g fill="${lt('#6F8FA8', 16)}">${[48, 58, 68, 78].map((x) => `<circle cx="${x}" cy="62" r="1.4"/><circle cx="${x + 5}" cy="68" r="1.4"/>`).join('')}</g>`,
  sofa: (c) => `${ground(50, 47)}
    ${box(8, 38, 80, 32, 14, c, { r: 4 })}
    ${box(10, 60, 38, 14, 18, lt(c, 4), { side: false })}${box(48, 60, 38, 14, 18, lt(c, 4))}
    <path d="M48 60 L48 74" stroke="${dk(c, -10)}" stroke-width="1"/>
    ${box(2, 52, 12, 30, 18, dk(c, -4), { r: 3 })}${box(84, 52, 12, 30, 18, dk(c, -4), { r: 3 })}
    <rect x="8" y="74" width="80" height="8" fill="${dk(c, -16)}"/>
    ${leg(10, 82, 12)}${leg(84, 82, 12)}
    <rect x="22" y="44" width="16" height="14" rx="3" fill="#E8B04A" transform="rotate(-8 30 51)"/>
    <path d="M24 48 L36 46 M25 52 L37 50" stroke="#C98F2E" stroke-width="1" transform="rotate(-8 30 51)"/>`,
  armchair: (c) => `${ground(50, 34)}
    ${box(20, 30, 56, 36, 12, c, { r: 5 })}
    ${box(22, 62, 52, 12, 16, lt(c, 4))}
    ${box(12, 50, 12, 32, 16, dk(c, -4), { r: 3 })}${box(72, 50, 12, 32, 16, dk(c, -4), { r: 3 })}
    <rect x="22" y="74" width="52" height="8" fill="${dk(c, -16)}"/>
    ${leg(16, 82, 12)}${leg(76, 82, 12)}
    <path d="M30 38 L66 38 M30 46 L66 46 M30 54 L66 54" stroke="${dk(c, -8)}" stroke-width="1" stroke-dasharray="2 2"/>`,
  chair_wood: (c) => `${ground(50, 22)}
    ${box(32, 16, 30, 40, 6, c, { r: 2 })}
    <rect x="36" y="22" width="22" height="26" fill="${dk(c, -6)}"/>
    ${stripes(36, 22, 22, 26, c, 7, 3)}
    ${box(28, 56, 38, 7, 16, c)}
    ${leg(30, 63, 31, dk(c, -16), 4)}${leg(62, 63, 31, dk(c, -16), 4)}
    ${leg(39, 58, 30, dk(c, -26), 3)}${leg(70, 54, 30, dk(c, -26), 3)}`,
  table_wood: (c) => `${ground(50, 44)}
    ${box(6, 40, 82, 7, 22, c)}
    <rect x="6" y="47" width="82" height="4" fill="${dk(c, -10)}"/>
    ${leg(10, 51, 43, dk(c, -16), 5)}${leg(80, 51, 43, dk(c, -16), 5)}
    ${leg(22, 44, 40, dk(c, -28), 4)}${leg(90, 44, 40, dk(c, -28), 4)}
    <path d="M14 43 L40 43 M50 43 L80 43" stroke="${lt(c, 14)}" stroke-width="1" opacity=".8"/>
    <rect x="58" y="30" width="10" height="10" rx="1" fill="#F3F1EB"/><rect x="68" y="33" width="3" height="5" rx="1.5" fill="none" stroke="#F3F1EB" stroke-width="1.5"/>`,
  desk: (c) => `${ground(50, 44)}
    ${box(6, 44, 80, 6, 20, c)}
    ${box(58, 50, 28, 44, 20, c, { top: false })}
    <rect x="61" y="54" width="22" height="16" rx="1" fill="${dk(c, -6)}"/><rect x="61" y="73" width="22" height="18" rx="1" fill="${dk(c, -6)}"/>
    <rect x="68" y="61" width="8" height="2" rx="1" fill="${INK}"/><rect x="68" y="81" width="8" height="2" rx="1" fill="${INK}"/>
    ${leg(8, 50, 44, dk(c, -18), 4)}${leg(19, 42, 40, dk(c, -28), 3.5)}
    <rect x="16" y="28" width="22" height="14" rx="1" fill="${INK}"/><rect x="18" y="30" width="18" height="10" fill="#7FB6D8"/><rect x="25" y="42" width="4" height="3" fill="${INK}"/>`,
  nightstand: (c) => `${ground(50, 24)}
    ${box(28, 52, 40, 36, 14, c, { r: 2 })}
    <rect x="31" y="56" width="34" height="13" rx="1" fill="${dk(c, -5)}"/><rect x="31" y="72" width="34" height="13" rx="1" fill="${dk(c, -5)}"/>
    <circle cx="48" cy="62.5" r="1.8" fill="${INK}"/><circle cx="48" cy="78.5" r="1.8" fill="${INK}"/>
    ${leg(30, 88, 6)}${leg(62, 88, 6)}
    <rect x="44" y="40" width="14" height="8" rx="2" fill="#E8B04A"/><rect x="49" y="34" width="4" height="6" fill="${INK}"/>`,
  wardrobe: (c) => `${ground(50, 40)}
    ${box(14, 10, 64, 80, 14, c, { r: 2 })}
    <path d="M46 14 L46 86" stroke="${dk(c, -12)}" stroke-width="1.4"/>
    <rect x="18" y="14" width="25" height="72" rx="1" fill="none" stroke="${dk(c, -6)}" stroke-width="1.2"/><rect x="49" y="14" width="25" height="72" rx="1" fill="none" stroke="${dk(c, -6)}" stroke-width="1.2"/>
    <rect x="41" y="44" width="2" height="10" rx="1" fill="${INK}"/><rect x="49" y="44" width="2" height="10" rx="1" fill="${INK}"/>
    ${leg(16, 90, 4)}${leg(74, 90, 4)}`,
  shelf: (c) => `${ground(50, 36)}
    ${box(16, 14, 6, 80, 12, c)}${box(76, 14, 6, 80, 12, c)}
    ${[22, 44, 66, 88].map((y) => box(22, y, 54, 4, 12, c, { side: false })).join('')}
    <rect x="26" y="28" width="5" height="16" fill="#C9553F"/><rect x="31" y="26" width="5" height="18" fill="#3E6E8E"/><rect x="36" y="30" width="4" height="14" fill="#E8B04A"/><rect x="40" y="29" width="5" height="15" fill="#5E8C61" transform="rotate(10 42 44)"/>
    <rect x="56" y="52" width="14" height="14" rx="2" fill="#E9E2D3"/><path d="M58 52 Q63 42 68 52" fill="#5E8C61"/>
    <rect x="28" y="74" width="20" height="14" rx="1" fill="#B9A88F"/><rect x="52" y="76" width="16" height="12" rx="6" fill="#D98A6A"/>`,
  lamp_floor: (c) => `${ground(50, 14)}
    <ellipse cx="50" cy="93" rx="11" ry="2.6" fill="${INK}"/>
    <rect x="49" y="30" width="2.4" height="63" fill="${INK}"/>
    <path d="M36 30 L64 30 L58 8 L42 8 Z" fill="${c}"/><path d="M50 8 L58 8 L64 30 L52 30 Z" fill="${dk(c, -10)}"/>
    <ellipse cx="50" cy="30" rx="14" ry="2.4" fill="#FFE7A3"/>`,
  lamp_desk: (c) => `${ground(32, 16)}
    <ellipse cx="30" cy="91" rx="14" ry="3.4" fill="${c}"/><ellipse cx="30" cy="90" rx="14" ry="3" fill="${lt(c)}"/>
    <path d="M30 90 L30 60 L56 42" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="30" cy="60" r="2.6" fill="${INK}"/>
    <path d="M50 32 Q66 24 76 34 L80 48 L58 54 Z" fill="${c}"/><path d="M66 28 Q74 30 76 34 L80 48 L70 51 Z" fill="${dk(c, -10)}"/>
    <ellipse cx="69" cy="51" rx="11" ry="2.6" fill="#FFE7A3" transform="rotate(-14 69 51)"/>`,
  plant: (c) => `${ground(50, 16)}
    <path d="M50 62 C40 50 26 46 18 30 C34 32 44 44 50 58 Z" fill="#4E8C5A"/>
    <path d="M50 62 C60 48 70 44 84 30 C70 30 58 40 50 56 Z" fill="#5E9E68"/>
    <path d="M50 62 C44 42 46 26 54 10 C60 28 58 44 52 62 Z" fill="#6DAF74"/>
    <path d="M50 60 C48 46 50 30 54 14 M50 58 C40 48 30 40 22 32 M51 58 C60 46 70 38 80 32" stroke="#3B6E46" stroke-width="1" fill="none"/>
    ${box(34, 62, 30, 30, 8, c, { r: 1 })}
    <rect x="34" y="62" width="30" height="5" fill="${dk(c, -8)}"/>`,
  rug: (c) => `
    <path d="M4 84 L18 68 L96 68 L82 84 Z" fill="${c}"/>
    <path d="M12 82 L22 71 L88 71 L78 82 Z" fill="none" stroke="${lt(c, 18)}" stroke-width="2"/>
    <path d="M24 79 L30 73 L76 73 L70 79 Z" fill="${dk(c, -10)}"/>
    <path d="M4 84 L82 84 L82 87 L4 87 Z" fill="${dk(c, -18)}"/>
    <path d="M6 88 L6 91 M14 88 L14 91 M22 88 L22 91 M30 88 L30 91 M38 88 L38 91 M46 88 L46 91 M54 88 L54 91 M62 88 L62 91 M70 88 L70 91 M78 88 L78 91" stroke="${lt(c, 10)}" stroke-width="1.4"/>`,
  window: (c) => `
    <rect x="12" y="10" width="76" height="70" rx="2" fill="${c}"/>
    <rect x="17" y="15" width="66" height="60" fill="#BFE0EE"/>
    <path d="M17 60 Q36 50 50 58 Q64 66 83 54 L83 75 L17 75 Z" fill="#9CCB8E"/>
    <circle cx="68" cy="28" r="6" fill="#FFE7A3"/>
    <rect x="48.5" y="15" width="3" height="60" fill="${c}"/><rect x="17" y="43" width="66" height="3" fill="${c}"/>
    <rect x="8" y="80" width="84" height="6" fill="${lt(c, 6)}"/><rect x="8" y="86" width="84" height="2.5" fill="${dk(c, -14)}"/>`,
  picture: (c) => `
    <rect x="18" y="16" width="64" height="52" rx="1" fill="${c}"/>
    <rect x="23" y="21" width="54" height="42" fill="#F3F1EB"/>
    <rect x="23" y="21" width="54" height="42" fill="#E9DFCB"/>
    <circle cx="38" cy="36" r="8" fill="#D98A6A"/>
    <path d="M23 63 L42 44 L54 54 L62 46 L77 60 L77 63 Z" fill="#5E8C61"/>
    <path d="M18 68 L82 68 L80 71 L20 71 Z" fill="${dk(c, -16)}"/>`,
  clock: (c) => `
    <circle cx="50" cy="44" r="30" fill="${c}"/><circle cx="50" cy="44" r="25" fill="#F7F5F0"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => { const a = (i / 12) * Math.PI * 2; return `<rect x="49.2" y="${i % 3 ? 21 : 20}" width="1.6" height="${i % 3 ? 3 : 5}" fill="${INK}" transform="rotate(${(a * 180) / Math.PI} 50 44)"/>`; }).join('')}
    <path d="M50 44 L50 28 M50 44 L61 49" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/><circle cx="50" cy="44" r="2" fill="#C9553F"/>`,
  pillow: (c) => `${ground(50, 32)}
    <path d="M18 56 Q16 46 26 46 L74 46 Q84 46 82 56 L84 82 Q84 90 74 90 L26 90 Q16 90 16 82 Z" fill="${c}"/>
    <path d="M18 56 Q16 46 26 46 L74 46 Q84 46 82 56 Z" fill="${lt(c, 8)}"/>
    <path d="M24 52 L76 52 M22 84 L78 84" stroke="${dk(c, -8)}" stroke-width="1" stroke-dasharray="2 2"/>
    <path d="M40 60 L60 76 M60 60 L40 76" stroke="${lt(c, 16)}" stroke-width="2"/>`,
};

// ---------------- round 5: new items for every world (style 2) ----------------
const glass = '#BFE0EE';
const wheel = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x}" cy="${y}" r="${r * 0.42}" fill="#C9D2DA"/>`;
export const NEW5_ART = {
  // bedroom
  n5_alarm_clock: (c) => `${ground(50, 22)}
    <path d="M34 88 L28 94 M66 88 L72 94" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="34" cy="30" r="9" fill="${dk(c, -10)}"/><circle cx="66" cy="30" r="9" fill="${dk(c, -10)}"/>
    <circle cx="50" cy="60" r="30" fill="${c}"/><circle cx="50" cy="60" r="24" fill="#F7F5F0"/>
    <path d="M50 60 L50 42 M50 60 L62 66" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/><circle cx="50" cy="60" r="2" fill="#C9553F"/>`,
  n5_chest: (c) => `${ground(50, 40)}
    ${box(12, 52, 66, 38, 18, c, { r: 2 })}
    <path d="M12 52 Q45 30 78 52" fill="${lt(c, 6)}"/><path d="M78 52 Q84 44 88 44 L88 82 L78 90 Z" fill="${dk(c, -13)}"/>
    <rect x="12" y="60" width="66" height="3" fill="${dk(c, -10)}"/><rect x="24" y="52" width="5" height="38" fill="#C9A24B"/><rect x="61" y="52" width="5" height="38" fill="#C9A24B"/>
    <rect x="41" y="58" width="8" height="10" rx="1" fill="#C9A24B"/>`,
  n5_mug: (c) => `${ground(46, 22)}
    <path d="M66 50 Q84 50 82 66 Q80 78 64 76" stroke="${dk(c, -8)}" stroke-width="5" fill="none"/>
    <rect x="22" y="40" width="46" height="52" rx="5" fill="${c}"/><ellipse cx="45" cy="40" rx="23" ry="5" fill="${dk(c, -18)}"/><ellipse cx="45" cy="41" rx="19" ry="3.6" fill="#6B4226"/>
    <path d="M32 60 Q38 54 44 60 Q50 54 56 60 Q50 70 44 74 Q38 70 32 60 Z" fill="${lt(c, 16)}"/>`,
  n5_piggy_bank: (c) => `${ground(50, 34)}
    <ellipse cx="48" cy="62" rx="34" ry="24" fill="${c}"/><path d="M48 38 A34 24 0 0 1 82 62 L48 62 Z" fill="${lt(c, 6)}"/>
    <ellipse cx="16" cy="62" rx="7" ry="9" fill="${dk(c, -8)}"/><circle cx="14" cy="60" r="1.4" fill="${INK}"/><circle cx="14" cy="65" r="1.4" fill="${INK}"/>
    <path d="M30 42 L26 28 L40 38 Z" fill="${dk(c, -8)}"/><circle cx="30" cy="54" r="2.2" fill="${INK}"/>
    <rect x="44" y="40" width="14" height="3" rx="1.5" fill="${INK}"/>
    ${leg(28, 82, 12, dk(c, -12), 7)}${leg(62, 82, 12, dk(c, -12), 7)}
    <path d="M82 60 Q92 56 88 50" stroke="${dk(c, -8)}" stroke-width="2.4" fill="none"/>
    <circle cx="52" cy="30" r="6" fill="#E8B04A"/><path d="M50 30 L54 30" stroke="#C98F2E" stroke-width="1.4"/>`,
  // park
  n5_basketball_hoop: (c) => `${ground(50, 22)}
    <rect x="47" y="30" width="6" height="64" fill="${INK}"/><rect x="38" y="88" width="24" height="6" rx="1" fill="${INK}"/>
    ${box(26, 8, 48, 32, 4, '#F3F1EB', { r: 2 })}<rect x="40" y="18" width="20" height="14" fill="none" stroke="${c}" stroke-width="2"/>
    <ellipse cx="50" cy="40" rx="12" ry="3" fill="none" stroke="${c}" stroke-width="2.5"/>
    <path d="M38 41 L42 56 L58 56 L62 41 M44 41 L46 56 M50 41 L50 56 M56 41 L54 56" stroke="#F3F1EB" stroke-width="1.2" fill="none"/>`,
  n5_hot_dog: (c) => `${ground(50, 36)}
    <path d="M12 62 Q12 50 24 50 L76 50 Q88 50 88 62 Z" fill="#E2B270"/>
    <rect x="8" y="56" width="84" height="12" rx="6" fill="${c}"/><path d="M18 60 Q24 56 30 60 Q36 64 42 60 Q48 56 54 60 Q60 64 66 60 Q72 56 78 60" stroke="#F2C94C" stroke-width="2.4" fill="none"/>
    <path d="M12 64 Q12 78 24 78 L76 78 Q88 78 88 64 Z" fill="#D9A35E"/>`,
  n5_trampoline: (c) => `${ground(50, 44)}
    <ellipse cx="50" cy="60" rx="44" ry="14" fill="${c}"/><ellipse cx="50" cy="60" rx="36" ry="10" fill="${INK}"/>
    <path d="M12 64 L16 94 M88 64 L84 94 M36 73 L38 94 M64 73 L62 94" stroke="#8E99A6" stroke-width="3" stroke-linecap="round"/>
    <path d="M10 60 L10 30 M90 60 L90 30 M50 46 L50 22" stroke="#8E99A6" stroke-width="2.4"/>
    <path d="M10 30 Q30 26 50 22 Q70 26 90 30" stroke="#8E99A6" stroke-width="1.6" fill="none"/>
    <path d="M10 40 L50 32 L90 40" stroke="#8E99A6" stroke-width="1" stroke-dasharray="2 3" fill="none"/>`,
  n5_roller_skates: (c) => `${ground(50, 36)}
    <path d="M14 52 L14 30 L32 30 L34 56 L48 62 Q52 66 50 74 L14 74 Z" fill="${c}"/><path d="M14 30 L32 30 L32 36 L14 36 Z" fill="${lt(c, 12)}"/>
    <path d="M20 40 L30 40 M20 46 L30 46 M22 52 L32 52" stroke="#F3F1EB" stroke-width="1.6"/>
    <rect x="12" y="74" width="40" height="5" rx="2" fill="${INK}"/>${wheel(20, 84, 6)}${wheel(44, 84, 6)}
    <path d="M56 54 L56 32 L74 32 L76 58 L90 64 Q94 68 92 76 L56 76 Z" fill="${dk(c, -8)}"/>
    <rect x="54" y="76" width="40" height="5" rx="2" fill="${INK}"/>${wheel(62, 86, 6)}${wheel(86, 86, 6)}`,
  // track
  n5_toolbox: (c) => `${ground(50, 38)}
    <path d="M38 40 L38 32 L62 32 L62 40" stroke="${INK}" stroke-width="4" fill="none"/>
    ${box(12, 40, 70, 50, 14, c, { r: 2 })}
    <rect x="12" y="56" width="70" height="3" fill="${dk(c, -12)}"/><rect x="42" y="52" width="10" height="8" rx="1" fill="#C9D2DA"/>
    <rect x="12" y="70" width="70" height="2" fill="${dk(c, -12)}"/>`,
  n5_go_kart: (c) => `${ground(50, 44)}
    <path d="M10 76 L22 62 L72 62 L90 72 L90 80 L10 80 Z" fill="${c}"/><path d="M22 62 L72 62 L80 66 L18 66 Z" fill="${lt(c, 10)}"/>
    <rect x="36" y="48" width="18" height="16" rx="4" fill="${INK}"/><path d="M62 56 L70 46" stroke="${INK}" stroke-width="3"/><ellipse cx="70" cy="46" rx="5" ry="2" fill="${INK}"/>
    <text x="78" y="77" font-family="Fredoka, sans-serif" font-weight="700" font-size="9" fill="#F3F1EB">5</text>
    ${wheel(22, 84, 9)}${wheel(78, 84, 9)}`,
  n5_microphone: (c) => `${ground(50, 14)}
    <path d="M50 52 L50 92 M40 93 L60 93" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    <rect x="40" y="10" width="20" height="30" rx="10" fill="#8E99A6"/>
    <path d="M42 18 L58 18 M42 24 L58 24 M42 30 L58 30" stroke="#6E7883" stroke-width="1.2"/>
    <rect x="42" y="38" width="16" height="16" rx="3" fill="${c}"/>`,
  n5_medal: (c) => `${ground(50, 16)}
    <path d="M36 8 L50 44 L64 8 L56 8 L50 26 L44 8 Z" fill="#3E6E8E"/><path d="M44 8 L50 26 L56 8 Z" fill="#C9553F"/>
    <circle cx="50" cy="62" r="22" fill="${c}"/><circle cx="50" cy="62" r="16" fill="${lt(c, 12)}"/>
    <path d="M50 52 L53 59 L60 59 L54 64 L56 71 L50 67 L44 71 L46 64 L40 59 L47 59 Z" fill="${dk(c, -14)}"/>`,
  // garden
  n5_hammock: (c) => `${ground(50, 46)}
    <rect x="6" y="20" width="6" height="74" fill="${WOOD_D}"/><rect x="88" y="20" width="6" height="74" fill="${WOOD_D}"/>
    <path d="M12 34 Q50 82 88 34 L88 40 Q50 92 12 40 Z" fill="${c}"/>
    ${[22, 34, 46, 58, 70].map((x) => `<path d="M${x} ${44 + Math.abs(50 - x) * -0.2} L${x + 6} ${60 - Math.abs(50 - x) * 0.4}" stroke="${lt(c, 16)}" stroke-width="2.4"/>`).join('')}
    <path d="M12 34 Q50 82 88 34" stroke="${dk(c, -14)}" stroke-width="1.6" fill="none"/>`,
  n5_watermelon: (c) => `${ground(50, 40)}
    <path d="M8 56 A42 36 0 0 0 92 56 Z" fill="${c}"/><path d="M14 56 A36 30 0 0 0 86 56 Z" fill="#F3F1EB"/><path d="M18 56 A32 26 0 0 0 82 56 Z" fill="#E4565E"/>
    <g fill="${INK}">${[[32, 64], [44, 70], [56, 70], [68, 64], [50, 60], [38, 60], [62, 60]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.4" ry="2.4"/>`).join('')}</g>`,
  n5_scarecrow: (c) => `${ground(50, 18)}
    <rect x="47" y="30" width="6" height="64" fill="${WOOD_D}"/><rect x="14" y="44" width="72" height="5" fill="${WOOD_D}"/>
    <path d="M30 42 L70 42 L66 78 L34 78 Z" fill="${c}"/><rect x="40" y="56" width="8" height="8" fill="${dk(c, -14)}"/>
    <path d="M30 44 L16 52 L18 56 L30 50 M70 44 L84 52 L82 56 L70 50" fill="${c}"/><path d="M14 50 L10 54 M86 50 L90 54" stroke="#E2B270" stroke-width="2"/>
    <circle cx="50" cy="28" r="12" fill="#E2C590"/><circle cx="46" cy="27" r="1.6" fill="${INK}"/><circle cx="54" cy="27" r="1.6" fill="${INK}"/><path d="M45 33 Q50 36 55 33" stroke="${INK}" stroke-width="1.2" fill="none"/>
    <path d="M32 18 L68 18 L60 14 L56 4 L44 4 L40 14 Z" fill="#8A6A3A"/>`,
  n5_lemon: (c) => `${ground(50, 26)}
    <path d="M18 60 Q20 36 50 34 Q80 36 82 60 Q80 84 50 86 Q20 84 18 60 Z" fill="${c}"/><path d="M14 60 L18 60 M82 60 L86 60" stroke="${dk(c, -10)}" stroke-width="5" stroke-linecap="round"/>
    <path d="M30 70 Q50 82 72 68" stroke="${dk(c, -8)}" stroke-width="1.4" fill="none"/>
    <path d="M50 34 Q56 20 70 18 Q64 32 50 34 Z" fill="#5E8C61"/>`,
  // kitchen
  n5_cheese: (c) => `${ground(50, 38)}
    <path d="M10 60 L76 34 L90 50 L90 82 L10 82 Z" fill="${c}"/><path d="M10 60 L76 34 L90 50 L24 60 Z" fill="${lt(c, 10)}"/><path d="M90 50 L90 82 L76 82 Z" fill="${dk(c, -10)}"/>
    <g fill="${dk(c, -14)}"><circle cx="26" cy="70" r="5"/><circle cx="46" cy="66" r="3.5"/><circle cx="60" cy="74" r="6"/><circle cx="40" cy="78" r="2.5"/></g>`,
  n5_orange: (c) => `${ground(50, 26)}
    <circle cx="50" cy="62" r="30" fill="${c}"/><path d="M50 32 A30 30 0 0 1 80 62 L50 62 Z" fill="${lt(c, 6)}"/>
    <g fill="${dk(c, -8)}">${[[38, 54], [56, 50], [64, 66], [44, 72], [32, 66], [58, 78]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1"/>`).join('')}</g>
    <path d="M50 32 Q58 20 72 22 Q64 34 50 32 Z" fill="#5E8C61"/><rect x="48" y="28" width="3" height="6" fill="${WOOD_D}"/>`,
  n5_jar: (c) => `${ground(50, 22)}
    <rect x="30" y="20" width="40" height="10" rx="2" fill="${dk(c, -10)}"/>
    <path d="M28 32 Q26 30 30 30 L70 30 Q74 30 72 32 L72 86 Q72 92 66 92 L34 92 Q28 92 28 86 Z" fill="#D7ECF3" opacity=".9"/>
    <path d="M30 50 L70 50 L70 86 Q70 90 66 90 L34 90 Q30 90 30 86 Z" fill="${c}"/>
    <rect x="36" y="56" width="28" height="16" rx="2" fill="#F3F1EB"/><path d="M40 62 L60 62 M42 67 L56 67" stroke="#8E99A6" stroke-width="1.4"/>`,
  n5_cutting_board: (c) => `${ground(46, 40)}
    <path d="M8 66 L78 66 L92 54 L22 54 Z" fill="${lt(c, 8)}"/><rect x="8" y="66" width="70" height="7" fill="${c}"/><path d="M78 66 L92 54 L92 61 L78 73 Z" fill="${dk(c, -12)}"/>
    <path d="M30 60 L70 60 M26 64 L60 64" stroke="${dk(c, -6)}" stroke-width="1"/>
    <circle cx="40" cy="58" r="5" fill="#E4565E"/><circle cx="52" cy="58" r="5" fill="#E4565E"/><path d="M56 56 L76 56" stroke="#8E99A6" stroke-width="3"/><rect x="72" y="54" width="10" height="4" rx="1" fill="${INK}"/>`,
  // beach
  n5_cooler: (c) => `${ground(50, 38)}
    <path d="M34 34 L34 28 L64 28 L64 34" stroke="${INK}" stroke-width="3" fill="none"/>
    ${box(14, 38, 64, 52, 16, c, { r: 3 })}
    <rect x="14" y="38" width="64" height="12" fill="#F3F1EB"/><path d="M14 38 L23 31 L87 31 L78 38 Z" fill="#FFFFFF"/>
    <rect x="40" y="54" width="12" height="4" rx="2" fill="${dk(c, -16)}"/>`,
  n5_kayak: (c) => `${ground(50, 46)}
    <path d="M4 74 Q50 56 96 74 Q50 90 4 74 Z" fill="${c}"/><path d="M4 74 Q50 56 96 74 Q50 70 4 74 Z" fill="${lt(c, 12)}"/>
    <ellipse cx="50" cy="70" rx="12" ry="3.6" fill="${INK}"/>
    <path d="M22 50 L78 88" stroke="${INK}" stroke-width="2.4"/><ellipse cx="20" cy="48" rx="7" ry="3" fill="#E8B04A" transform="rotate(34 20 48)"/><ellipse cx="80" cy="90" rx="7" ry="3" fill="#E8B04A" transform="rotate(34 80 90)"/>`,
  n5_sunscreen: (c) => `${ground(50, 16)}
    <rect x="40" y="10" width="20" height="12" rx="2" fill="${dk(c, -12)}"/>
    <path d="M34 24 Q34 20 40 20 L60 20 Q66 20 66 24 L68 90 Q68 94 62 94 L38 94 Q32 94 32 90 Z" fill="${c}"/>
    <circle cx="50" cy="50" r="9" fill="#F2C94C"/><text x="50" y="76" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="10" fill="#F3F1EB">SPF</text>`,
  n5_dolphin: (c) => `${ground(50, 30)}
    <path d="M10 58 Q16 34 46 30 Q76 28 88 48 Q92 56 84 60 Q70 70 46 72 Q24 74 10 58 Z" fill="${c}"/>
    <path d="M14 60 Q30 72 48 70 Q66 68 82 58 Q66 64 48 64 Q30 66 14 60 Z" fill="#E8EEF2"/>
    <path d="M44 30 L54 14 L58 32 Z" fill="${dk(c, -8)}"/><path d="M88 48 Q98 38 96 30 Q90 42 84 44 Z M86 50 Q98 56 96 64 Q90 56 84 54 Z" fill="${dk(c, -8)}"/>
    <path d="M42 64 L36 80 L50 68 Z" fill="${dk(c, -8)}"/><circle cx="22" cy="46" r="2" fill="${INK}"/><path d="M10 56 L4 56" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  // street
  n5_school: (c) => `${ground(50, 46)}
    ${box(4, 40, 84, 54, 12, c)}
    <path d="M30 40 L46 20 L62 40 Z" fill="${dk(c, -10)}"/><circle cx="46" cy="32" r="5" fill="#F7F5F0"/><path d="M46 32 L46 29 M46 32 L48 33" stroke="${INK}" stroke-width="1"/>
    <rect x="46" y="8" width="1.6" height="13" fill="${INK}"/><path d="M47.6 8 L58 11 L47.6 14 Z" fill="#C9553F"/>
    <g fill="${glass}">${[10, 24, 62, 76].map((x) => `<rect x="${x}" y="48" width="10" height="12"/><rect x="${x}" y="66" width="10" height="12"/>`).join('')}</g>
    <rect x="38" y="66" width="16" height="28" fill="${WOOD}"/><text x="46" y="60" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="7" fill="#F3F1EB">SCHOOL</text>`,
  n5_fire_truck: (c) => `${ground(50, 46)}
    <rect x="4" y="44" width="62" height="36" fill="${c}"/><path d="M66 50 L82 50 L94 64 L94 80 L66 80 Z" fill="${c}"/>
    <path d="M70 54 L80 54 L88 64 L70 64 Z" fill="${glass}"/><rect x="4" y="66" width="90" height="4" fill="#F3F1EB"/>
    <path d="M8 40 L62 30" stroke="#C9D2DA" stroke-width="4"/>${[14, 24, 34, 44, 54].map((x) => `<path d="M${x} ${40 - (x - 8) * 0.18} L${x} ${34 - (x - 8) * 0.18}" stroke="#C9D2DA" stroke-width="1.6"/>`).join('')}
    <rect x="72" y="44" width="8" height="5" rx="1" fill="#3E7BD8"/><rect x="10" y="50" width="14" height="12" rx="1" fill="${dk(c, -12)}"/>
    ${wheel(22, 84, 9)}${wheel(78, 84, 9)}`,
  n5_garbage_truck: (c) => `${ground(50, 46)}
    ${box(4, 36, 58, 44, 8, c, { r: 3 })}<path d="M10 46 L56 46 M10 56 L56 56 M10 66 L56 66" stroke="${dk(c, -10)}" stroke-width="1.4"/>
    <path d="M66 50 L82 50 L94 64 L94 80 L66 80 Z" fill="#F3F1EB"/><path d="M70 54 L80 54 L88 64 L70 64 Z" fill="${glass}"/>
    <rect x="4" y="76" width="90" height="4" fill="${INK}"/>${wheel(22, 84, 9)}${wheel(78, 84, 9)}`,
  n5_billboard: (c) => `${ground(50, 30)}
    <rect x="28" y="56" width="5" height="38" fill="${INK}"/><rect x="67" y="56" width="5" height="38" fill="${INK}"/>
    ${box(6, 10, 84, 46, 6, '#F3F1EB', { r: 1 })}<rect x="10" y="14" width="76" height="38" fill="${c}"/>
    <circle cx="30" cy="33" r="11" fill="${lt(c, 22)}"/><text x="62" y="38" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="13" fill="#F3F1EB">SALE</text>`,
  // restaurant
  n5_fries: (c) => `${ground(50, 22)}
    <g fill="#F2C94C">${[[30, 20], [38, 14], [46, 18], [54, 12], [62, 20], [68, 16], [34, 26], [58, 24]].map(([x, y]) => `<rect x="${x}" y="${y}" width="6" height="38" rx="1" transform="rotate(${(x - 50) / 3} ${x} 60)"/>`).join('')}</g>
    <path d="M26 44 L74 44 L68 92 L32 92 Z" fill="${c}"/><path d="M26 44 Q50 56 74 44" fill="${dk(c, -12)}"/>
    <path d="M42 66 Q50 58 58 66 Q50 74 42 66 Z" fill="#F3F1EB"/>`,
  n5_sushi: (c) => `${ground(50, 42)}
    <path d="M6 80 L80 80 L94 70 L20 70 Z" fill="${WOOD}"/><rect x="6" y="80" width="74" height="6" fill="${WOOD_D}"/>
    ${[18, 44].map((x) => `<ellipse cx="${x + 10}" cy="68" rx="12" ry="5" fill="#F3F1EB"/><rect x="${x - 2}" y="58" width="24" height="10" fill="#F3F1EB"/><ellipse cx="${x + 10}" cy="58" rx="12" ry="5" fill="${c}"/><ellipse cx="${x + 10}" cy="57" rx="7" ry="2.6" fill="#F7A68A"/>`).join('')}
    <circle cx="80" cy="64" r="5" fill="#7DB36B"/><path d="M70 50 L96 40 M72 54 L98 46" stroke="${INK}" stroke-width="2"/>`,
  n5_pancakes: (c) => `${ground(50, 40)}
    <ellipse cx="50" cy="84" rx="42" ry="9" fill="#F3F1EB"/>
    ${[76, 68, 60, 52].map((y) => `<ellipse cx="50" cy="${y}" rx="30" ry="7" fill="${dk(c, -12)}"/><ellipse cx="50" cy="${y - 3}" rx="30" ry="7" fill="${c}"/>`).join('')}
    <path d="M28 46 Q34 58 40 50 Q50 62 60 48 Q66 58 72 46 Q50 40 28 46 Z" fill="#B5651D"/><rect x="44" y="38" width="12" height="7" rx="1.5" fill="#FFE7A3"/>`,
  n5_napkin: (c) => `${ground(50, 34)}
    <path d="M14 80 L50 56 L86 80 L50 92 Z" fill="${c}"/><path d="M50 56 L86 80 L50 92 Z" fill="${dk(c, -8)}"/>
    <path d="M24 80 L50 63 L76 80" stroke="${lt(c, 14)}" stroke-width="1.4" fill="none" stroke-dasharray="3 2"/>
    <path d="M58 40 L60 78 M66 40 L66 78" stroke="#8E99A6" stroke-width="3" stroke-linecap="round"/>`,
  // classroom
  n5_pen: (c) => `${ground(50, 26)}
    <g transform="rotate(-35 50 56)"><rect x="18" y="50" width="60" height="10" rx="3" fill="${c}"/><path d="M78 50 L90 55 L78 60 Z" fill="#E2C590"/><path d="M86 53.4 L90 55 L86 56.6 Z" fill="${INK}"/>
    <rect x="22" y="47" width="22" height="3" rx="1" fill="#C9D2DA"/><rect x="18" y="50" width="8" height="10" rx="2" fill="${dk(c, -14)}"/></g>`,
  n5_stapler: (c) => `${ground(50, 40)}
    <path d="M10 80 L84 80 L90 74 L16 74 Z" fill="${INK}"/><rect x="10" y="80" width="74" height="8" rx="2" fill="#3A4552"/>
    <path d="M14 72 Q14 58 30 58 L82 60 Q90 62 88 72 L14 74 Z" fill="${c}"/><path d="M30 58 L82 60 Q86 61 87 64 L28 63 Z" fill="${lt(c, 12)}"/>`,
  n5_sharpener: (c) => `${ground(50, 24)}
    ${box(26, 46, 40, 44, 14, c, { r: 3 })}<circle cx="46" cy="64" r="10" fill="${INK}"/><circle cx="46" cy="64" r="5" fill="#C9D2DA"/>
    <rect x="30" y="80" width="32" height="6" rx="1" fill="#C9D2DA"/>`,
  n5_paper: (c) => `${ground(50, 30)}
    <path d="M22 18 L70 18 L82 30 L82 92 L22 92 Z" fill="#FBFAF6"/><path d="M70 18 L70 30 L82 30 Z" fill="#E1DDD2"/>
    <path d="M30 40 L74 40 M30 50 L74 50 M30 60 L74 60 M30 70 L60 70" stroke="#B9C7D3" stroke-width="1.4"/><path d="M28 30 L28 86" stroke="${c}" stroke-width="1.4"/>
    <path d="M32 78 Q40 72 48 80 Q56 86 62 78" stroke="${c}" stroke-width="2" fill="none"/>`,
  // airport
  n5_departure_board: (c) => `${ground(50, 26)}
    <rect x="46" y="62" width="8" height="32" fill="${INK}"/><rect x="34" y="90" width="32" height="4" fill="${INK}"/>
    ${box(6, 14, 84, 48, 6, '#2B3440', { r: 2 })}<rect x="10" y="18" width="76" height="8" fill="${c}"/>
    <text x="48" y="24.5" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="6" fill="#2B3440">DEPARTURES</text>
    ${[32, 40, 48, 56].map((y, i) => `<text x="12" y="${y}" font-family="monospace" font-size="5.6" fill="#F2C94C">${['TLV 10:30', 'LON 11:05', 'NYC 12:40', 'ROM 13:15'][i]}</text><text x="84" y="${y}" text-anchor="end" font-family="monospace" font-size="5.6" fill="${i === 1 ? '#E4565E' : '#7DD3A0'}">${i === 1 ? 'LATE' : 'ON TIME'}</text>`).join('')}`,
  n5_baggage_belt: (c) => `${ground(50, 46)}
    <path d="M4 70 L18 58 L96 58 L82 70 Z" fill="#3A4552"/><rect x="4" y="70" width="78" height="14" fill="${c}"/><path d="M82 70 L96 58 L96 72 L82 84 Z" fill="${dk(c, -12)}"/>
    ${[10, 22, 34, 46, 58, 70].map((x) => `<path d="M${x} 70 L${x + 12} 60" stroke="#26313C" stroke-width="1"/>`).join('')}
    ${box(20, 42, 22, 20, 8, '#3E6E8E', { r: 2 })}${box(54, 48, 16, 14, 8, '#C9553F', { r: 2 })}
    <rect x="8" y="84" width="6" height="10" fill="#26313C"/><rect x="72" y="84" width="6" height="10" fill="#26313C"/>`,
  n5_neck_pillow: (c) => `${ground(50, 32)}
    <path d="M50 30 C78 30 86 56 76 76 C70 86 60 84 60 74 C62 62 62 50 50 50 C38 50 38 62 40 74 C40 84 30 86 24 76 C14 56 22 30 50 30 Z" fill="${c}"/>
    <path d="M50 30 C78 30 86 56 76 76 C72 82 66 84 62 82 C70 66 72 42 50 38 C34 36 28 46 26 54 C24 40 30 30 50 30 Z" fill="${lt(c, 10)}"/>
    <g fill="${dk(c, -10)}">${[[34, 40], [62, 40], [72, 58], [28, 60], [50, 34]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6"/>`).join('')}</g>`,
  n5_parachute: (c) => `
    <path d="M8 40 Q8 8 50 8 Q92 8 92 40 Q84 34 76 40 Q68 34 58 40 Q50 34 42 40 Q32 34 24 40 Q16 34 8 40 Z" fill="${c}"/>
    <path d="M50 8 Q36 20 42 40 Q50 34 58 40 Q64 20 50 8 Z" fill="#F3F1EB"/>
    <path d="M8 40 L44 76 M24 40 L46 76 M42 40 L48 76 M58 40 L52 76 M76 40 L54 76 M92 40 L56 76" stroke="${INK}" stroke-width=".8"/>
    <rect x="42" y="76" width="16" height="16" rx="3" fill="#5E8C61"/><circle cx="50" cy="72" r="5" fill="#E2C590"/>`,
  // forest
  n5_tree_house: (c) => `${ground(50, 40)}
    <rect x="42" y="50" width="14" height="44" fill="${WOOD_D}"/><path d="M42 94 L34 94 L42 86 M56 94 L64 94 L56 86" fill="${WOOD_D}"/>
    <circle cx="26" cy="30" r="20" fill="#5E8C61"/><circle cx="74" cy="30" r="20" fill="#5E8C61"/><circle cx="50" cy="18" r="18" fill="#6DAF74"/>
    ${box(30, 40, 36, 24, 8, c)}<path d="M26 40 L48 22 L70 40 Z" fill="#C9553F"/>
    <rect x="36" y="46" width="10" height="10" fill="${glass}"/><rect x="52" y="48" width="9" height="16" fill="${dk(c, -18)}"/>
    <path d="M70 64 L70 94 M78 64 L78 94 M70 72 L78 72 M70 80 L78 80 M70 88 L78 88" stroke="${WOOD}" stroke-width="2"/>`,
  n5_potion: (c) => `${ground(50, 22)}
    <rect x="44" y="10" width="12" height="8" rx="2" fill="${WOOD}"/><rect x="45" y="18" width="10" height="16" fill="#D7ECF3"/>
    <path d="M45 34 Q24 44 24 64 Q24 92 50 92 Q76 92 76 64 Q76 44 55 34 Z" fill="#D7ECF3"/>
    <path d="M26 60 Q50 54 74 60 Q76 90 50 90 Q24 90 26 60 Z" fill="${c}"/>
    <circle cx="42" cy="72" r="3" fill="${lt(c, 22)}"/><circle cx="56" cy="78" r="2" fill="${lt(c, 22)}"/><circle cx="50" cy="66" r="1.6" fill="${lt(c, 22)}"/>`,
  n5_treasure_chest: (c) => `${ground(50, 40)}
    ${box(12, 54, 66, 36, 16, c, { r: 2 })}
    <path d="M12 54 Q12 30 45 30 Q78 30 78 54 Z" fill="${lt(c, 6)}"/><path d="M78 54 Q78 30 87 30 L87 47 Z" fill="${dk(c, -13)}"/>
    <path d="M14 52 L76 52" stroke="#F2C94C" stroke-width="4"/><rect x="22" y="30" width="4" height="60" fill="#C9A24B"/><rect x="64" y="30" width="4" height="60" fill="#C9A24B"/>
    <rect x="40" y="50" width="10" height="12" rx="2" fill="#C9A24B"/><circle cx="45" cy="56" r="1.6" fill="${INK}"/>
    <circle cx="34" cy="50" r="3" fill="#F2C94C"/><circle cx="58" cy="50" r="3" fill="#F2C94C"/>`,
  n5_wolf: (c) => `${ground(50, 36)}
    <path d="M24 60 Q26 44 48 44 L72 44 Q88 46 86 66 L86 92 L76 92 L74 72 L42 72 L38 92 L28 92 Z" fill="${c}"/>
    <path d="M86 60 Q98 54 96 40 Q92 52 84 52 Z" fill="${dk(c, -10)}"/>
    <path d="M10 44 L24 40 L30 26 L36 38 L40 30 L42 46 Q42 60 28 60 Q18 58 10 50 Z" fill="${c}"/>
    <path d="M10 44 Q16 54 28 56 Q22 50 10 44 Z" fill="#E8EEF2"/><circle cx="8" cy="46" r="2" fill="${INK}"/><circle cx="26" cy="42" r="1.6" fill="${INK}"/>
    <path d="M30 58 Q38 66 48 64" fill="#E8EEF2"/>`,
  // graffiti
  n5_marker: (c) => `${ground(50, 26)}
    <g transform="rotate(-30 50 56)"><rect x="16" y="46" width="56" height="18" rx="4" fill="#F3F1EB"/><rect x="16" y="46" width="18" height="18" rx="4" fill="${c}"/>
    <path d="M72 48 L84 52 L84 58 L72 62 Z" fill="${INK}"/><path d="M84 52 L90 55 L84 58 Z" fill="${c}"/><rect x="40" y="50" width="26" height="10" rx="1" fill="${lt(c, 22)}"/></g>`,
  n5_sticker: (c) => `
    <path d="M50 10 L60 36 L88 36 L66 52 L74 80 L50 64 L26 80 L34 52 L12 36 L40 36 Z" fill="#F3F1EB"/>
    <path d="M50 18 L58 39 L80 39 L62 52 L69 74 L50 61 L31 74 L38 52 L20 39 L42 39 Z" fill="${c}"/>
    <path d="M62 52 L69 74 L60 68 Z" fill="${dk(c, -10)}"/><circle cx="44" cy="46" r="2" fill="${INK}"/><circle cx="56" cy="46" r="2" fill="${INK}"/><path d="M44 54 Q50 58 56 54" stroke="${INK}" stroke-width="1.6" fill="none"/>`,
  n5_tag_yes: (c) => `<text x="50" y="66" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="40" fill="${c}" stroke="#26313C" stroke-width="3" paint-order="stroke" transform="rotate(-10 50 56)">YES</text>
    <path d="M16 78 L86 70" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`,
  n5_tag_fun: (c) => `<text x="50" y="68" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="44" fill="${c}" stroke="#F3F1EB" stroke-width="4" paint-order="stroke" transform="rotate(5 50 56)">FUN</text>
    <circle cx="84" cy="26" r="4" fill="${c}"/><circle cx="16" cy="30" r="3" fill="${c}"/><circle cx="88" cy="40" r="2" fill="${c}"/>`,
  // moon
  n5_robot: (c) => `${ground(50, 22)}
    <rect x="49" y="6" width="2" height="10" fill="${INK}"/><circle cx="50" cy="6" r="3" fill="#E4565E"/>
    ${box(32, 16, 34, 24, 6, c, { r: 4 })}<rect x="37" y="22" width="24" height="12" rx="3" fill="${INK}"/><circle cx="44" cy="28" r="3" fill="#7DD3E8"/><circle cx="54" cy="28" r="3" fill="#7DD3E8"/>
    ${box(30, 44, 38, 34, 6, c, { r: 3 })}<rect x="40" y="52" width="18" height="10" rx="2" fill="${lt(c, 14)}"/><circle cx="44" cy="70" r="2" fill="#F2C94C"/><circle cx="52" cy="70" r="2" fill="#E4565E"/>
    <rect x="20" y="46" width="8" height="24" rx="4" fill="${dk(c, -10)}"/><rect x="72" y="46" width="8" height="24" rx="4" fill="${dk(c, -10)}"/>
    <rect x="36" y="78" width="10" height="14" fill="${dk(c, -16)}"/><rect x="54" y="78" width="10" height="14" fill="${dk(c, -16)}"/>`,
  n5_space_helmet: (c) => `${ground(50, 32)}
    <circle cx="50" cy="52" r="34" fill="${c}"/><path d="M50 18 A34 34 0 0 1 84 52 L50 52 Z" fill="${lt(c, 6)}"/>
    <path d="M26 50 Q26 30 50 30 Q74 30 74 50 Q74 68 50 68 Q26 68 26 50 Z" fill="#2B3E5A"/><path d="M32 46 Q34 36 46 34" stroke="#7DA3C8" stroke-width="3" fill="none" stroke-linecap="round"/>
    <rect x="20" y="80" width="60" height="12" rx="4" fill="#8E99A6"/>`,
  n5_solar_panel: (c) => `${ground(50, 30)}
    <path d="M46 60 L46 92 M54 60 L54 92 M38 93 L62 93" stroke="#8E99A6" stroke-width="3"/>
    <path d="M6 54 L26 20 L94 20 L74 54 Z" fill="${c}"/><path d="M74 54 L94 20 L94 24 L74 58 Z" fill="${dk(c, -14)}"/><rect x="6" y="54" width="68" height="4" fill="#8E99A6"/>
    <path d="M23 54 L43 20 M40 54 L60 20 M57 54 L77 20 M16 37 L84 37" stroke="${lt(c, 18)}" stroke-width="1.2"/>`,
  n5_antenna: (c) => `${ground(50, 24)}
    <path d="M50 52 L36 94 M50 52 L64 94 M50 52 L50 94 M42 76 L58 76" stroke="#8E99A6" stroke-width="2.4"/>
    <path d="M18 18 Q50 70 82 30 Z" fill="${c}"/><path d="M18 18 Q50 64 82 30 Q50 44 18 18 Z" fill="${dk(c, -10)}"/>
    <path d="M50 42 L64 20" stroke="${INK}" stroke-width="2"/><circle cx="65" cy="18" r="3.4" fill="#E4565E"/>`,
};
