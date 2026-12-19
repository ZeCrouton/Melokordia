import { CREASE, INK, LABEL, SKIN, Verdict } from './flesh'

const BEHIND = '#efbd8e' // le majeur, plus loin que l'index
type Joint = [x: number, y: number, r: number]

/** Contour lisse d'un doigt (ou de la paume) qui passe par ses articulations, chacune avec son épaisseur. */
function limb(joints: Joint[]) {
  const at = (i: number) => joints[Math.max(0, Math.min(joints.length - 1, i))]
  const pts: Joint[] = []
  for (let i = 0; i < joints.length - 1; i++)
    for (let k = 0; k < 20 || (i === joints.length - 2 && k === 20); k++) {
      const t = k / 20
      const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
      pts.push([0, 1, 2].map((n) => b[n] + 0.4 * t * (c[n] - a[n]) + t * t * (0.8 * a[n] - 2.2 * b[n] + 1.8 * c[n] - 0.4 * d[n]) + t ** 3 * (-0.4 * a[n] + 1.2 * b[n] - 1.2 * c[n] + 0.4 * d[n])) as Joint)
    }
  // au creux d'un pli, les points du contour qui tombent à l'intérieur du doigt sont retirés
  const outside = ([x, y]: number[]) => pts.every(([a, b, r]) => Math.hypot(x - a, y - b) > r - 0.6)
  const side = (s: number) =>
    pts
      .map(([x, y, r], i) => {
        const [p, q] = [pts[Math.max(0, i - 1)], pts[Math.min(pts.length - 1, i + 1)]]
        const len = Math.hypot(q[0] - p[0], q[1] - p[1])
        return [x - (s * r * (q[1] - p[1])) / len, y + (s * r * (q[0] - p[0])) / len]
      })
      .filter(outside)
      .map((p) => p.map((n) => n.toFixed(1)).join(' '))
  const [first, last] = [pts[0][2], pts[pts.length - 1][2]]
  const [left, right] = [side(1), side(-1).reverse()]
  return `M${left.join('L')}A${last} ${last} 0 0 0 ${right[0]}L${right.join('L')}A${first} ${first} 0 0 0 ${left[0]}Z`
}

const STRING_Y = [102, 128, 153, 179, 204, 230] // de la corde 6 (en haut) à la corde 1

const VIEWS = [
  {
    ok: true,
    title: 'Pouce derrière',
    effect: 'chaque doigt appuie du bout, sur une seule corde',
    middle: limb([[244, 330, 36], [350, 214, 24], [322, 132, 20], [246, 127, 17]]),
    hand: [
      limb([[206, 490, 56], [212, 410, 54], [244, 326, 37], [336, 238, 24], [310, 160, 20], [246, 153, 17]]),
      limb([[196, 420, 44], [158, 322, 34], [117, 236, 25], [127, 158, 20]]),
      limb([[176, 352, 30], [232, 344, 30]]),
    ],
    creases: 'M316 226 q12 8 24 4 M294 170 q5 -9 2 -19 M104 228 q12 5 24 1 M186 322 Q206 350 196 396',
    touched: [] as number[],
  },
  {
    ok: false,
    title: 'Pouce par-dessus',
    effect: 'l’index se couche et touche plusieurs cordes à la fois (en rouge)',
    middle: limb([[236, 300, 36], [350, 190, 24], [300, 124, 20], [246, 100, 17]]),
    hand: [
      limb([[198, 490, 56], [202, 390, 54], [236, 298, 37], [338, 222, 24], [254, 194, 21], [247, 134, 17]]),
      limb([[186, 390, 44], [136, 280, 34], [114, 168, 25], [126, 92, 21], [178, 64, 19]]),
      limb([[160, 312, 30], [226, 304, 30]]),
    ],
    creases: 'M318 202 q8 11 22 10 M101 160 q12 5 25 2 M172 282 Q192 314 182 366',
    touched: [2, 3],
  },
]

/** Le manche coupé, vu par le bout, pendant que les doigts appuient : seul le pouce change de place. */
export function Pouce() {
  return (
    <div className="mx-auto grid w-full max-w-lg grid-cols-2 gap-3">
      {VIEWS.map((v) => (
        <figure key={v.title} className="text-center">
          <svg viewBox="68 28 320 402" className="block w-full" role="img" aria-label={`Le manche vu par le bout. ${v.title} : ${v.effect}`}>
            <path d={v.middle} fill={BEHIND} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
            {v.hand.map((d) => (
              <path key={d} d={d} fill="none" stroke={INK} strokeWidth="10" strokeLinejoin="round" />
            ))}
            {v.hand.map((d) => (
              <path key={d} d={d} fill={SKIN} />
            ))}
            <path d={v.creases} fill="none" stroke={CREASE} strokeWidth="4" strokeLinecap="round" />
            {/* le manche : dos arrondi à gauche, touche et cordes à droite */}
            <path d="M204 90 V242 Q150 236 150 166 Q150 96 204 90 Z" fill="#d9a066" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
            <rect x="202" y="88" width="14" height="156" rx="4" fill="#5b3a21" stroke={INK} strokeWidth="4.5" />
            {STRING_Y.map((y, i) => (
              <circle key={y} cx="222" cy={y} r={v.touched.includes(i) ? 8 : 6} fill={v.touched.includes(i) ? '#ff5d73' : INK} stroke={INK} strokeWidth="3" />
            ))}
            <text transform="translate(184 166) rotate(-90)" textAnchor="middle" {...LABEL} fontSize={22}>
              manche
            </text>
            <g transform="translate(92 52) scale(1.4)">
              <Verdict ok={v.ok} x={0} y={0} />
            </g>
          </svg>
          <figcaption className="mt-1 text-sm leading-tight">
            <strong className="block font-display">{v.title}</strong>
            {v.effect}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
