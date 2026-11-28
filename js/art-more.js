// Wordcraft round 6: more items in every world.
// A step more realistic than before: real proportions, soft light from the top-left,
// small material details (seams, rims, reflections), but still clean and friendly.
// Same rules as art.js: 100x100 box, standing on the ground line (y ≈ 94).
import { F, FH, FR, shade, sh } from './art.js';

const DARK = '#2B3440';
const METAL = '#B7C3CE';
const WHITE = '#F4F2EC';
const WOOD = '#B98653';
const dk = (c, a = -16) => shade(c, a);
const lt = (c, a = 18) => shade(c, a);
const shine = (x, y, w, h, r = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#FFFFFF" opacity=".28"/>`;

export const MORE_ART = {
  // ---------------- bedroom ----------------
  blanket: (c) => `${sh(50, 94, 42)}
    <path d="M8 60 Q30 52 50 58 Q70 64 92 56 L92 88 Q70 96 50 90 Q30 84 8 92 Z" fill="${F(c)}"/>
    <path d="M8 60 Q30 52 50 58 Q70 64 92 56 L92 64 Q70 72 50 66 Q30 60 8 68 Z" fill="${lt(c, 14)}"/>
    <path d="M30 60 L30 88 M50 66 L50 90 M70 64 L70 92" stroke="${dk(c, -10)}" stroke-width="1" stroke-dasharray="3 3"/>
    <path d="M8 76 Q30 70 50 76 Q70 82 92 74" stroke="${dk(c, -10)}" stroke-width="1" stroke-dasharray="3 3" fill="none"/>`,
  slippers: (c) => `${sh(50, 94, 36)}
    <path d="M14 92 Q10 80 22 76 L40 74 Q48 76 46 86 Q44 94 30 94 Z" fill="${F(c)}"/>
    <path d="M22 76 Q30 66 40 74 Q42 82 30 84 Q22 84 22 76 Z" fill="${FH(lt(c, 10))}"/>
    <path d="M54 92 Q50 80 62 76 L80 74 Q88 76 86 86 Q84 94 70 94 Z" fill="${F(c)}"/>
    <path d="M62 76 Q70 66 80 74 Q82 82 70 84 Q62 84 62 76 Z" fill="${FH(lt(c, 10))}"/>
    <path d="M14 92 L46 90 M54 92 L86 90" stroke="${dk(c, -20)}" stroke-width="2"/>`,
  backpack: (c) => `${sh(50, 94, 26)}
    <path d="M30 26 Q30 12 50 12 Q70 12 70 26" stroke="${dk(c, -16)}" stroke-width="4" fill="none"/>
    <rect x="24" y="22" width="52" height="72" rx="14" fill="${FH(c)}"/>
    <rect x="32" y="56" width="36" height="30" rx="7" fill="${F(dk(c, -6))}"/>
    <path d="M34 64 L66 64" stroke="${METAL}" stroke-width="2"/><rect x="47" y="62" width="6" height="5" rx="1" fill="${METAL}"/>
    <path d="M36 30 Q50 26 64 30" stroke="${lt(c, 18)}" stroke-width="2" fill="none"/>
    ${shine(28, 28, 5, 24, 3)}`,
  speaker: (c) => `${sh(50, 94, 22)}
    <rect x="28" y="12" width="44" height="82" rx="5" fill="${FH(c, 8, -12)}"/>
    <circle cx="50" cy="34" r="10" fill="${F('#3A4552')}"/><circle cx="50" cy="34" r="4" fill="#1C2430"/>
    <circle cx="50" cy="68" r="16" fill="${F('#3A4552')}"/><circle cx="50" cy="68" r="10" fill="#26303B"/><circle cx="50" cy="68" r="4" fill="${METAL}"/>
    <circle cx="66" cy="18" r="2" fill="#3DDBC4"/>`,

  // ---------------- park ----------------
  pond: (c) => `
    <ellipse cx="50" cy="82" rx="46" ry="13" fill="${F('#8C7A5C')}"/>
    <ellipse cx="50" cy="81" rx="41" ry="10" fill="${F(c, 14, -10)}"/>
    <path d="M22 80 Q30 77 38 80 M58 84 Q66 81 74 84" stroke="#FFFFFF" stroke-width="1.5" opacity=".6" fill="none"/>
    <ellipse cx="70" cy="78" rx="7" ry="3" fill="#4E9A4A"/><path d="M70 78 L76 76" stroke="#2F6A2C" stroke-width="1"/>
    <path d="M10 80 L8 62 M14 80 L16 58 M88 82 L90 64" stroke="#5E8C3A" stroke-width="2"/>
    <rect x="14" y="54" width="4" height="10" rx="2" fill="#7A5230"/>`,
  scooter: (c) => `${sh(50, 94, 34)}
    <path d="M66 16 L76 82" stroke="${F(c)}" stroke-width="5" stroke-linecap="round"/>
    <path d="M58 16 L76 14" stroke="#2B3440" stroke-width="5" stroke-linecap="round"/>
    <rect x="18" y="78" width="54" height="7" rx="3" fill="${F(c)}"/>
    <circle cx="22" cy="86" r="8" fill="#2B3440"/><circle cx="22" cy="86" r="3" fill="${METAL}"/>
    <circle cx="78" cy="86" r="8" fill="#2B3440"/><circle cx="78" cy="86" r="3" fill="${METAL}"/>`,
  frisbee: (c) => `${sh(50, 92, 30)}
    <ellipse cx="50" cy="62" rx="34" ry="12" fill="${dk(c, -14)}"/>
    <ellipse cx="50" cy="58" rx="34" ry="11" fill="${FR(c)}"/>
    <ellipse cx="50" cy="57" rx="22" ry="6" fill="none" stroke="${lt(c, 20)}" stroke-width="2"/>
    <path d="M24 46 Q14 40 10 32 M30 42 Q24 34 22 26" stroke="${DARK}" stroke-width="1.2" opacity=".35" fill="none"/>`,
  tent: (c) => `${sh(50, 94, 44)}
    <path d="M50 14 L92 92 L8 92 Z" fill="${FH(c)}"/>
    <path d="M50 14 L60 92 L8 92 Z" fill="${lt(c, 8)}"/>
    <path d="M50 40 L38 92 L62 92 Z" fill="#2B3440"/><path d="M50 40 L44 92 L50 92 Z" fill="${dk(c, -20)}"/>
    <path d="M50 14 L50 8" stroke="${METAL}" stroke-width="2"/>
    <path d="M92 92 L98 94 M8 92 L2 94" stroke="${DARK}" stroke-width="1.5"/>`,

  // ---------------- track ----------------
  ambulance: (c) => `${sh(50, 94, 44)}
    <path d="M6 40 L64 40 L64 84 L6 84 Z" fill="${F(WHITE)}"/>
    <path d="M64 50 L82 50 L94 66 L94 84 L64 84 Z" fill="${F(WHITE)}"/>
    <path d="M68 54 L80 54 L88 66 L68 66 Z" fill="${F('#5FB8E8')}"/>
    <rect x="6" y="66" width="88" height="6" fill="${c}"/>
    <path d="M28 46 L36 46 L36 52 L42 52 L42 60 L36 60 L36 66 L28 66 L28 60 L22 60 L22 52 L28 52 Z" fill="${c}"/>
    <rect x="44" y="34" width="12" height="6" rx="2" fill="#3D7BE0"/>
    <circle cx="24" cy="86" r="9" fill="#2B3440"/><circle cx="24" cy="86" r="3.5" fill="${METAL}"/>
    <circle cx="76" cy="86" r="9" fill="#2B3440"/><circle cx="76" cy="86" r="3.5" fill="${METAL}"/>`,
  tractor: (c) => `${sh(50, 94, 44)}
    <path d="M40 30 L66 30 L68 60 L40 60 Z" fill="${F(c)}"/>
    <path d="M44 34 L62 34 L63 54 L44 54 Z" fill="${F('#9FD3EE')}"/>
    <path d="M14 56 L80 56 L84 74 L14 74 Z" fill="${F(c)}"/>
    <rect x="20" y="40" width="4" height="16" fill="#3A4552"/>
    <circle cx="66" cy="76" r="18" fill="#2B3440"/><circle cx="66" cy="76" r="8" fill="${F('#F2C14E')}"/>
    <circle cx="22" cy="84" r="10" fill="#2B3440"/><circle cx="22" cy="84" r="4" fill="${F('#F2C14E')}"/>`,
  camera: (c) => `${sh(50, 92, 36)}
    <rect x="14" y="40" width="72" height="46" rx="7" fill="${F(c, 8, -12)}"/>
    <path d="M34 40 L40 30 L60 30 L66 40 Z" fill="${dk(c, -8)}"/>
    <circle cx="50" cy="63" r="17" fill="${F('#3A4552')}"/><circle cx="50" cy="63" r="11" fill="${FR('#3D6A8C')}"/>
    <circle cx="46" cy="59" r="3" fill="#FFFFFF" opacity=".7"/>
    <rect x="72" y="46" width="8" height="5" rx="1" fill="#F2C14E"/><rect x="18" y="44" width="10" height="5" rx="2" fill="${lt(c, 20)}"/>`,
  stopwatch: (c) => `${sh(50, 94, 26)}
    <rect x="45" y="8" width="10" height="8" rx="2" fill="${F(c)}"/>
    <path d="M68 22 L74 16" stroke="${c}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="50" cy="56" r="36" fill="${FR(c)}"/><circle cx="50" cy="56" r="29" fill="${F('#FFFFFF', 0, -10)}"/>
    <path d="M50 30 L50 34 M50 78 L50 82 M24 56 L28 56 M72 56 L76 56" stroke="${DARK}" stroke-width="2"/>
    <path d="M50 56 L50 36 M50 56 L62 64" stroke="${DARK}" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="50" cy="56" r="3" fill="#E0453B"/>`,

  // ---------------- garden ----------------
  hose: (c) => `${sh(50, 94, 34)}
    <ellipse cx="44" cy="62" rx="28" ry="28" fill="none" stroke="${dk(c, -10)}" stroke-width="7"/>
    <ellipse cx="44" cy="62" rx="20" ry="20" fill="none" stroke="${c}" stroke-width="7"/>
    <ellipse cx="44" cy="62" rx="12" ry="12" fill="none" stroke="${lt(c, 12)}" stroke-width="6"/>
    <path d="M72 62 Q84 70 82 90" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <rect x="76" y="86" width="12" height="8" rx="2" fill="#F2C14E"/>`,
  rake: (c) => `${sh(50, 94, 22)}
    <path d="M50 8 L50 74" stroke="${F(WOOD)}" stroke-width="5" stroke-linecap="round"/>
    <rect x="28" y="72" width="44" height="6" rx="2" fill="${F(c)}"/>
    <path d="M31 78 L31 92 M38 78 L38 92 M45 78 L45 92 M52 78 L52 92 M59 78 L59 92 M66 78 L66 92" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`,
  garden_cactus: (c) => `${sh(50, 94, 24)}
    <path d="M32 74 L68 74 L64 94 L36 94 Z" fill="${F('#C8693A')}"/><rect x="30" y="70" width="40" height="7" rx="2" fill="#D9804E"/>
    <rect x="42" y="16" width="16" height="56" rx="8" fill="${FH(c)}"/>
    <path d="M42 46 L32 46 Q26 46 26 40 L26 30" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M58 38 L68 38 Q74 38 74 32 L74 24" stroke="${dk(c, -6)}" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M50 20 L50 70" stroke="${dk(c, -14)}" stroke-width="1"/>
    <circle cx="50" cy="14" r="4" fill="#EE7BAA"/>`,
  strawberry: (c) => `${sh(50, 94, 22)}
    <path d="M50 92 Q22 74 24 50 Q28 34 50 36 Q72 34 76 50 Q78 74 50 92 Z" fill="${FR(c)}"/>
    <path d="M36 36 L44 26 L50 34 L56 26 L64 36 Q50 44 36 36 Z" fill="#3FA66A"/><path d="M50 30 L50 18" stroke="#2F6A2C" stroke-width="3" stroke-linecap="round"/>
    <g fill="#F7E08A">${[[38, 52], [50, 50], [62, 52], [34, 64], [46, 62], [58, 64], [66, 62], [42, 74], [54, 74], [50, 84]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.4" ry="2"/>`).join('')}</g>`,

  // ---------------- kitchen ----------------
  spoon: (c) => `${sh(50, 94, 20)}
    <ellipse cx="50" cy="26" rx="13" ry="18" fill="${FH(c, 16, -14)}"/><ellipse cx="46" cy="22" rx="4" ry="8" fill="#FFFFFF" opacity=".4"/>
    <path d="M50 42 L50 90" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
  fork: (c) => `${sh(50, 94, 20)}
    <path d="M38 10 L38 30 Q38 42 50 44 Q62 42 62 30 L62 10" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M46 10 L46 34 M54 10 L54 34" stroke="${c}" stroke-width="4" stroke-linecap="round"/>
    <path d="M50 44 L50 90" stroke="${c}" stroke-width="6" stroke-linecap="round"/>
    <path d="M48 50 L48 84" stroke="#FFFFFF" stroke-width="1.5" opacity=".5"/>`,
  egg: (c) => `${sh(50, 94, 22)}
    <path d="M50 14 Q76 18 78 60 Q78 92 50 92 Q22 92 22 60 Q24 18 50 14 Z" fill="${FR(c)}"/>
    <ellipse cx="40" cy="40" rx="5" ry="10" fill="#FFFFFF" opacity=".5"/>`,
  milk: (c) => `${sh(50, 94, 22)}
    <path d="M30 32 L50 18 L70 32 L70 94 L30 94 Z" fill="${FH('#FFFFFF', 0, -14)}"/>
    <path d="M50 18 L70 32 L70 94 L58 94 L58 32 Z" fill="#E4E6EA"/>
    <rect x="44" y="10" width="12" height="10" rx="2" fill="${c}"/>
    <rect x="30" y="48" width="40" height="26" fill="${c}"/>
    <text x="44" y="66" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="11" fill="#FFFFFF">MILK</text>`,
  blender: (c) => `${sh(50, 94, 26)}
    <path d="M30 16 L70 16 L64 64 L36 64 Z" fill="#CFE9F5" opacity=".75"/>
    <path d="M34 40 L66 40 L64 64 L36 64 Z" fill="#F08A9A" opacity=".85"/>
    <rect x="28" y="10" width="44" height="8" rx="3" fill="${F('#3A4552')}"/>
    <path d="M70 22 Q82 26 70 46" stroke="#CFE9F5" stroke-width="4" fill="none"/>
    <path d="M30 64 L70 64 L74 94 L26 94 Z" fill="${F(c)}"/><circle cx="50" cy="80" r="5" fill="${METAL}"/>
    ${shine(36, 20, 4, 40)}`,

  // ---------------- beach ----------------
  flip_flops: (c) => `${sh(50, 94, 38)}
    <ellipse cx="30" cy="70" rx="14" ry="24" fill="${F(c)}"/><ellipse cx="70" cy="70" rx="14" ry="24" fill="${F(c)}"/>
    <path d="M30 56 L20 72 M30 56 L40 72 M70 56 L60 72 M70 56 L80 72" stroke="#2B3440" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="30" cy="70" rx="10" ry="19" fill="none" stroke="${lt(c, 20)}" stroke-width="1.5"/><ellipse cx="70" cy="70" rx="10" ry="19" fill="none" stroke="${lt(c, 20)}" stroke-width="1.5"/>`,
  seagull: (c) => `${sh(50, 94, 20)}
    <path d="M24 58 Q30 40 52 40 Q68 40 74 54 Q70 68 50 70 Q32 70 24 58 Z" fill="${FH(c, 6, -10)}"/>
    <path d="M40 52 Q58 44 80 56 Q64 64 44 62 Z" fill="#9AA6B2"/><path d="M68 56 L82 58 L70 62 Z" fill="#2B3440"/>
    <circle cx="68" cy="38" r="10" fill="${FH(c, 6, -10)}"/><circle cx="71" cy="36" r="1.8" fill="#2B3440"/>
    <path d="M77 38 L88 40 L77 42 Z" fill="#F2A33A"/>
    <path d="M46 70 L44 92 M54 70 L56 92" stroke="#F2A33A" stroke-width="2.5"/>`,
  lighthouse: (c) => `${sh(50, 94, 22)}
    <path d="M38 30 L62 30 L68 94 L32 94 Z" fill="${FH('#FFFFFF', 0, -14)}"/>
    <path d="M36 48 L64 48 L65 60 L35 60 Z M34 72 L66 72 L67 84 L33 84 Z" fill="${c}"/>
    <rect x="40" y="16" width="20" height="14" fill="${F('#FFE18A', 10, -6)}"/><path d="M36 16 L50 6 L64 16 Z" fill="${dk(c)}"/>
    <rect x="34" y="28" width="32" height="4" fill="#2B3440"/>
    <path d="M60 20 L96 10 L96 30 Z M40 20 L4 10 L4 30 Z" fill="#FFE18A" opacity=".35"/>
    <rect x="46" y="84" width="8" height="10" rx="3" fill="#2B3440"/>`,
  jellyfish: (c) => `
    <path d="M22 46 Q22 14 50 14 Q78 14 78 46 Q64 52 50 48 Q36 52 22 46 Z" fill="${FR(c)}" opacity=".9"/>
    <ellipse cx="40" cy="28" rx="6" ry="4" fill="#FFFFFF" opacity=".45"/>
    <path d="M30 48 Q26 62 32 74 Q36 84 30 92 M42 50 Q40 66 46 78 Q48 86 44 94 M58 50 Q60 66 54 78 Q52 86 56 94 M70 48 Q74 62 68 74 Q64 84 70 92" stroke="${dk(c, -6)}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,

  // ---------------- street ----------------
  taxi: (c) => `${sh(50, 94, 44)}
    <path d="M8 70 Q8 60 18 58 L28 42 Q32 38 40 38 L62 38 Q70 38 74 44 L82 58 Q94 60 94 70 L94 82 L8 82 Z" fill="${F(c)}"/>
    <path d="M32 44 L48 44 L48 58 L24 58 Z M52 44 L66 44 L76 58 L52 58 Z" fill="${F('#9FD3EE')}"/>
    <rect x="40" y="30" width="20" height="8" rx="2" fill="#2B3440"/><text x="50" y="36.5" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="6" fill="${c}">TAXI</text>
    <path d="M8 70 L94 70" stroke="#2B3440" stroke-width="3" stroke-dasharray="4 4"/>
    <circle cx="26" cy="84" r="9" fill="#2B3440"/><circle cx="26" cy="84" r="3.5" fill="${METAL}"/>
    <circle cx="76" cy="84" r="9" fill="#2B3440"/><circle cx="76" cy="84" r="3.5" fill="${METAL}"/>`,
  hospital: (c) => `${sh(50, 95, 46)}
    <rect x="8" y="24" width="84" height="70" fill="${F(WHITE, 6, -10)}"/>
    <rect x="8" y="20" width="84" height="6" fill="${dk(WHITE, -20)}"/>
    <rect x="38" y="6" width="24" height="18" fill="${F(WHITE, 6, -10)}"/>
    <path d="M47 9 L53 9 L53 12 L56 12 L56 18 L53 18 L53 21 L47 21 L47 18 L44 18 L44 12 L47 12 Z" fill="${c}"/>
    <g fill="${F('#7FB6D8')}">${[14, 30, 58, 74].map((x) => `<rect x="${x}" y="32" width="12" height="12"/><rect x="${x}" y="52" width="12" height="12"/>`).join('')}</g>
    <rect x="40" y="70" width="20" height="24" fill="${F('#7FB6D8')}"/><path d="M50 70 L50 94" stroke="${WHITE}" stroke-width="1.5"/>`,
  crosswalk: () => `
    <path d="M2 74 L98 74 L98 96 L2 96 Z" fill="#4A5260"/>
    <g fill="#F4F2EC">${[6, 22, 38, 54, 70, 86].map((x) => `<rect x="${x}" y="76" width="9" height="18" rx="1"/>`).join('')}</g>`,
  police_car: (c) => `${sh(50, 94, 44)}
    <path d="M8 70 Q8 60 18 58 L28 42 Q32 38 40 38 L62 38 Q70 38 74 44 L82 58 Q94 60 94 70 L94 82 L8 82 Z" fill="${F('#FFFFFF', 0, -12)}"/>
    <path d="M8 66 L94 66 L94 82 L8 82 Z" fill="${c}"/>
    <path d="M32 44 L48 44 L48 58 L24 58 Z M52 44 L66 44 L76 58 L52 58 Z" fill="${F('#9FD3EE')}"/>
    <rect x="40" y="32" width="10" height="6" rx="2" fill="#E0453B"/><rect x="50" y="32" width="10" height="6" rx="2" fill="#3D7BE0"/>
    <text x="50" y="77" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="8" fill="#FFFFFF">POLICE</text>
    <circle cx="26" cy="84" r="9" fill="#2B3440"/><circle cx="26" cy="84" r="3.5" fill="${METAL}"/>
    <circle cx="76" cy="84" r="9" fill="#2B3440"/><circle cx="76" cy="84" r="3.5" fill="${METAL}"/>`,

  // ---------------- restaurant ----------------
  pasta: (c) => `${sh(50, 92, 40)}
    <ellipse cx="50" cy="74" rx="42" ry="14" fill="${F('#FFFFFF', 0, -12)}"/><ellipse cx="50" cy="72" rx="32" ry="9" fill="#ECEAE4"/>
    <path d="M24 70 Q30 50 50 48 Q70 50 76 70 Q50 80 24 70 Z" fill="${FR('#F2CF6E')}"/>
    <path d="M30 66 Q40 56 50 62 Q60 68 70 60 M32 60 Q44 52 56 58 M40 70 Q50 64 62 70" stroke="#D9AE45" stroke-width="1.6" fill="none"/>
    <path d="M38 56 Q50 46 62 56 Q56 64 50 60 Q44 64 38 56 Z" fill="${c}"/>
    <circle cx="46" cy="54" r="2" fill="#3FA66A"/><circle cx="56" cy="56" r="2" fill="#3FA66A"/>`,
  soup: (c) => `${sh(50, 92, 36)}
    <path d="M14 54 L86 54 Q84 88 50 90 Q16 88 14 54 Z" fill="${FH('#FFFFFF', 0, -14)}"/>
    <ellipse cx="50" cy="54" rx="36" ry="8" fill="${F(c, 10, -10)}"/>
    <circle cx="40" cy="54" r="2.5" fill="#F08A2E"/><circle cx="58" cy="52" r="2.5" fill="#3FA66A"/><circle cx="52" cy="56" r="2" fill="#F08A2E"/>
    <path d="M40 42 Q36 34 42 28 M52 40 Q48 30 54 22 M64 42 Q60 34 66 28" stroke="#9AA6B2" stroke-width="2" fill="none" opacity=".7" stroke-linecap="round"/>`,
  coffee: (c) => `${sh(50, 94, 30)}
    <ellipse cx="46" cy="90" rx="34" ry="6" fill="${F('#FFFFFF', 0, -14)}"/>
    <path d="M24 48 L68 48 L64 84 Q46 90 28 84 Z" fill="${FH('#FFFFFF', 0, -14)}"/>
    <path d="M68 56 Q84 56 80 70 Q76 78 64 76" stroke="#E4E6EA" stroke-width="5" fill="none"/>
    <ellipse cx="46" cy="48" rx="22" ry="5" fill="${F(c)}"/><path d="M40 48 Q46 44 52 48 Q46 52 40 48 Z" fill="#F4E1C4"/>
    <path d="M38 38 Q34 30 40 24 M52 36 Q48 28 54 20" stroke="#9AA6B2" stroke-width="2" fill="none" opacity=".7" stroke-linecap="round"/>`,
  sandwich: (c) => `${sh(50, 92, 40)}
    <path d="M10 82 L50 50 L90 82 Z" fill="${F('#E9C27E')}"/>
    <path d="M12 78 L50 48 L88 78" stroke="#3FA66A" stroke-width="5" fill="none" stroke-linejoin="round"/>
    <path d="M14 72 L50 44 L86 72" stroke="${c}" stroke-width="5" fill="none" stroke-linejoin="round"/>
    <path d="M16 68 L50 40 L84 68 Z" fill="${F('#F2D49B')}"/><path d="M16 68 L50 40 L84 68" stroke="#C99A55" stroke-width="3" fill="none" stroke-linejoin="round"/>`,

  // ---------------- classroom ----------------
  class_eraser: (c) => `${sh(50, 92, 30)}
    <path d="M14 60 L70 60 L86 72 L86 86 L30 86 L14 74 Z" fill="${F(c)}"/>
    <path d="M14 60 L70 60 L86 72 L30 72 Z" fill="${lt(c, 14)}"/>
    <path d="M44 60 L60 72 L60 86 L44 74 Z" fill="#3D7BE0" opacity=".85"/>`,
  notebook: (c) => `${sh(50, 94, 30)}
    <rect x="24" y="12" width="54" height="80" rx="3" fill="${FH(c)}"/>
    <rect x="28" y="12" width="50" height="80" rx="3" fill="${F(c, 8, -10)}"/>
    <g fill="#E4E6EA">${[18, 30, 42, 54, 66, 78].map((y) => `<circle cx="24" cy="${y}" r="3"/>`).join('')}</g>
    <rect x="38" y="26" width="32" height="14" rx="2" fill="#FFFFFF"/><path d="M42 32 L66 32 M42 36 L58 36" stroke="#9AA6B2" stroke-width="1.5"/>`,
  calculator: (c) => `${sh(50, 94, 26)}
    <rect x="24" y="10" width="52" height="84" rx="7" fill="${F(c, 8, -14)}"/>
    <rect x="30" y="16" width="40" height="18" rx="2" fill="${F('#C9DDB6')}"/>
    <text x="66" y="30" text-anchor="end" font-family="Fredoka, sans-serif" font-weight="700" font-size="11" fill="#2B3440">123</text>
    <g>${[0, 1, 2, 3].map((r) => [0, 1, 2].map((k) => `<rect x="${31 + k * 13}" y="${40 + r * 13}" width="10" height="10" rx="2" fill="${r === 3 && k === 2 ? '#F08A2E' : '#F4F2EC'}"/>`).join('')).join('')}</g>`,
  glue: (c) => `${sh(50, 94, 18)}
    <rect x="36" y="34" width="28" height="60" rx="5" fill="${FH('#FFFFFF', 0, -16)}"/>
    <rect x="36" y="50" width="28" height="26" fill="${c}"/><text x="50" y="67" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="9" fill="#FFFFFF">GLUE</text>
    <path d="M40 34 L60 34 L56 20 L44 20 Z" fill="${dk(c)}"/><rect x="47" y="10" width="6" height="12" rx="2" fill="${dk(c, -24)}"/>`,

  // ---------------- airport ----------------
  passport: (c) => `${sh(50, 94, 26)}
    <rect x="24" y="14" width="52" height="76" rx="4" fill="${FH(c, 8, -14)}"/>
    <circle cx="50" cy="46" r="12" fill="none" stroke="#E6B43C" stroke-width="2"/><path d="M38 46 L62 46 M50 34 Q42 46 50 58 Q58 46 50 34" stroke="#E6B43C" stroke-width="1.5" fill="none"/>
    <text x="50" y="76" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="600" font-size="8" fill="#E6B43C">PASSPORT</text>`,
  ticket: (c) => `${sh(50, 92, 40)}
    <path d="M8 40 L92 40 L92 52 Q86 56 92 60 L92 74 L8 74 L8 60 Q14 56 8 52 Z" fill="${F(c, 10, -10)}"/>
    <path d="M66 42 L66 72" stroke="#FFFFFF" stroke-width="1.5" stroke-dasharray="3 3"/>
    <path d="M16 50 L56 50 M16 58 L46 58 M16 66 L52 66" stroke="#FFFFFF" stroke-width="2" opacity=".8"/>
    <path d="M72 58 L80 52 L80 56 L88 56 L88 60 L80 60 L80 64 Z" fill="#FFFFFF"/>`,
  luggage_cart: (c) => `${sh(50, 94, 40)}
    <path d="M14 78 L84 78" stroke="${c}" stroke-width="5" stroke-linecap="round"/>
    <path d="M80 78 L86 30 L92 30" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <rect x="18" y="46" width="34" height="30" rx="4" fill="${F('#3D6A8C')}"/><rect x="30" y="40" width="10" height="6" rx="2" fill="none" stroke="#2B3440" stroke-width="2"/>
    <rect x="52" y="56" width="24" height="20" rx="3" fill="${F('#E25C4F')}"/>
    <circle cx="22" cy="86" r="6" fill="#2B3440"/><circle cx="76" cy="86" r="6" fill="#2B3440"/>`,
  hot_air_balloon: (c) => `
    <path d="M50 6 Q86 6 86 40 Q86 58 60 72 L40 72 Q14 58 14 40 Q14 6 50 6 Z" fill="${FH(c)}"/>
    <path d="M50 6 Q36 30 42 72 L58 72 Q64 30 50 6 Z" fill="#FFE18A"/>
    <path d="M42 72 L44 82 M58 72 L56 82" stroke="#7A5230" stroke-width="1.5"/>
    <rect x="42" y="82" width="16" height="12" rx="2" fill="${F(WOOD)}"/>`,

  // ---------------- forest ----------------
  forest_bear: (c) => `${sh(50, 94, 34)}
    <path d="M16 70 Q14 46 40 42 L64 40 Q84 40 86 62 L86 92 L74 92 L72 78 L36 80 L34 92 L22 92 Z" fill="${FH(c)}"/>
    <circle cx="26" cy="44" r="15" fill="${FR(c)}"/><circle cx="18" cy="32" r="5" fill="${dk(c)}"/><circle cx="32" cy="30" r="5" fill="${dk(c)}"/>
    <ellipse cx="16" cy="50" rx="7" ry="5" fill="${lt(c, 22)}"/><circle cx="12" cy="48" r="2.2" fill="#2B3440"/><circle cx="24" cy="40" r="1.8" fill="#2B3440"/>`,
  campfire: (c) => `${sh(50, 94, 32)}
    <path d="M20 90 L80 78 M20 78 L80 90" stroke="${F('#7A5230')}" stroke-width="8" stroke-linecap="round"/>
    <path d="M50 20 Q64 40 66 56 Q68 76 50 80 Q32 76 34 56 Q36 44 44 36 Q44 50 50 52 Q48 36 50 20 Z" fill="${F(c, 10, -6)}"/>
    <path d="M50 46 Q58 58 56 68 Q54 76 50 76 Q44 76 44 68 Q44 58 50 46 Z" fill="#FFE18A"/>
    <g fill="#8E99A6">${[[14, 92], [86, 92], [30, 94], [70, 94]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="4"/>`).join('')}</g>`,
  log: (c) => `${sh(50, 94, 42)}
    <path d="M14 66 L82 62 Q92 62 92 76 Q92 90 82 90 L14 92 Z" fill="${F(c)}"/>
    <ellipse cx="14" cy="79" rx="9" ry="13" fill="${F('#E2C08F')}"/><ellipse cx="14" cy="79" rx="5" ry="8" fill="none" stroke="#B98653" stroke-width="1.5"/>
    <path d="M30 72 L60 70 M36 84 L74 82" stroke="${dk(c, -14)}" stroke-width="1.5"/>
    <path d="M70 62 Q72 54 78 56" stroke="#4E9A4A" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  hedgehog: (c) => `${sh(50, 94, 32)}
    <path d="M20 86 Q16 60 40 50 Q70 42 86 66 Q90 80 84 88 Z" fill="${F(dk(c, -10))}"/>
    <g stroke="${dk(c, -26)}" stroke-width="2" stroke-linecap="round">${[[34, 54, 30, 44], [44, 50, 42, 40], [54, 48, 54, 38], [64, 50, 66, 40], [74, 56, 78, 46], [82, 64, 88, 56], [28, 62, 22, 54]].map(([a, b, c2, d]) => `<path d="M${a} ${b} L${c2} ${d}"/>`).join('')}</g>
    <path d="M30 88 Q20 86 12 80 Q16 70 30 70 Q40 72 40 86 Z" fill="${FH(lt(c, 24))}"/>
    <circle cx="12" cy="80" r="2.6" fill="#2B3440"/><circle cx="26" cy="76" r="1.8" fill="#2B3440"/>`,

  // ---------------- graffiti ----------------
  paint_brush: (c) => `${sh(50, 94, 22)}
    <path d="M70 12 L34 66" stroke="${F(WOOD)}" stroke-width="7" stroke-linecap="round"/>
    <path d="M34 66 L28 74" stroke="${METAL}" stroke-width="9"/>
    <path d="M28 70 Q14 80 18 92 Q30 92 34 76 Z" fill="${c}"/>`,
  tag_love: (c) => `<text x="50" y="64" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="34" fill="${c}" stroke="#FFFFFF" stroke-width="4" paint-order="stroke" transform="rotate(-6 50 56)">LOVE</text>
    <path d="M78 30 Q78 22 84 22 Q90 22 90 30 Q90 36 84 40 Q78 36 78 30 Z" fill="#E0453B"/>`,
  music_note: (c) => `
    <path d="M38 76 L38 22 L80 12 L80 66" stroke="${c}" stroke-width="5" fill="none" stroke-linejoin="round"/>
    <path d="M38 22 L80 12 L80 22 L38 32 Z" fill="${c}"/>
    <ellipse cx="30" cy="78" rx="11" ry="8" fill="${FR(c)}" transform="rotate(-20 30 78)"/>
    <ellipse cx="72" cy="68" rx="11" ry="8" fill="${FR(c)}" transform="rotate(-20 72 68)"/>`,

  // ---------------- moon ----------------
  telescope: (c) => `${sh(50, 94, 30)}
    <path d="M50 60 L32 94 M50 60 L68 94 M50 60 L50 94" stroke="#3A4552" stroke-width="3" stroke-linecap="round"/>
    <g transform="rotate(-30 50 54)"><rect x="16" y="46" width="60" height="16" rx="3" fill="${FH(c)}"/><rect x="72" y="42" width="10" height="24" rx="3" fill="${dk(c)}"/><rect x="8" y="49" width="10" height="10" rx="2" fill="#3A4552"/></g>
    <circle cx="50" cy="58" r="4" fill="${METAL}"/>`,
  space_station: (c) => `
    <rect x="4" y="38" width="28" height="22" fill="${F('#3D6A8C')}"/><rect x="68" y="38" width="28" height="22" fill="${F('#3D6A8C')}"/>
    <path d="M4 49 L32 49 M18 38 L18 60 M68 49 L96 49 M82 38 L82 60" stroke="#9FD3EE" stroke-width="1"/>
    <rect x="30" y="46" width="40" height="6" fill="${METAL}"/>
    <rect x="38" y="34" width="24" height="30" rx="6" fill="${FH(c, 10, -14)}"/>
    <circle cx="50" cy="44" r="4" fill="#5FB8E8"/><circle cx="50" cy="56" r="3" fill="#5FB8E8"/>`,
  moon_rock: (c) => `${sh(50, 94, 34)}
    <path d="M16 92 Q12 70 26 58 Q36 44 54 46 Q74 46 84 62 Q92 78 86 92 Z" fill="${FR(c)}"/>
    <ellipse cx="40" cy="70" rx="7" ry="5" fill="${dk(c)}"/><ellipse cx="64" cy="62" rx="5" ry="3.5" fill="${dk(c)}"/><ellipse cx="66" cy="82" rx="4" ry="3" fill="${dk(c)}"/>`,
  comet: (c) => `
    <path d="M70 30 L10 86 Q30 60 62 24 Z" fill="${c}" opacity=".35"/>
    <path d="M70 30 L24 80 Q44 54 64 26 Z" fill="${c}" opacity=".55"/>
    <circle cx="72" cy="26" r="13" fill="${FR(lt(c, 24))}"/><circle cx="68" cy="22" r="4" fill="#FFFFFF" opacity=".7"/>`,
};
