// The drawings for Great Discoveries, by id: how each one was found. Each is what goes inside a 350 by 220 picture, with a
// description for screen readers that, like the drawing, doesn't give the answer away.
//
// Lines and words are var(--ink) and gaps var(--bg), so they work in light and dark.

const INK = 'var(--ink)', BG = 'var(--bg)', SOFT = 'var(--line-soft)';
const BLUE = '#0abbee', GREEN = '#02c245', YELLOW = '#ffdc1a', RED = '#ff614a', BLACK = '#000';

const f1 = n => Number(n.toFixed(1));
const path = (d, fill = 'none', stroke = INK, w = 3) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
const circle = (x, y, r, fill = 'none', stroke = INK, w = 3) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
const dot = (x, y, r, fill = INK) => circle(x, y, r, fill, 'none', 0);
const oval = (x, y, rx, ry, fill = 'none', turn = 0, stroke = INK, w = 3) => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${turn ? ` transform="rotate(${turn} ${f1(x)} ${f1(y)})"` : ''}/>`;
const rect = (x, y, w, h, fill = 'none', stroke = INK, sw = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const word = (x, y, t, a = 'middle', size = 14, fill = INK) => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${size}" fill="${fill}">${t}</text>`;
const line = (x1, y1, x2, y2, stroke = INK, w = 3) => path(`M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}`, 'none', stroke, w);
const head = (x, y, a, stroke, w = 3) => path(`M${f1(x - 11 * Math.cos(a + 0.5))} ${f1(y - 11 * Math.sin(a + 0.5))}L${f1(x)} ${f1(y)}L${f1(x - 11 * Math.cos(a - 0.5))} ${f1(y - 11 * Math.sin(a - 0.5))}`, 'none', stroke, w);
const arrow = (x1, y1, x2, y2, stroke = INK, w = 3) => line(x1, y1, x2, y2, stroke, w) + head(x2, y2, Math.atan2(y2 - y1, x2 - x1), stroke, w);
const many = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const around = (n, fn) => many(n, i => fn(Math.cos(i * 2 * Math.PI / n), Math.sin(i * 2 * Math.PI / n), i));
const star = (x, y, r = 6, fill = INK) => `<path d="M${around(10, (c, s, i) => `${i ? 'L' : ''}${f1(x + s * (i % 2 ? r * 0.45 : r))} ${f1(y - c * (i % 2 ? r * 0.45 : r))}`)}Z" fill="${fill}"/>`;
const flask = (x, neck, broth) => `<path d="M${x - 41} 152A42 42 0 0 0 ${x + 41} 152z" fill="${broth}"/>${circle(x, 150, 42)}${path(neck, 'none', INK, 15)}${path(neck, 'none', BG, 9)}`;
const thermometer = (x, h) => rect(x - 6, 92, 12, 84, BG, INK, 2.5) + rect(x - 3, 174 - h, 6, h, RED, 'none', 0) + circle(x, 182, 10, RED, INK, 2.5);
const galaxy = (x, y, r, turn, fill) => `<g transform="translate(${x} ${y}) rotate(${turn})">${oval(0, 0, r, r * 0.4, fill, 0, INK, 2)}${dot(0, 0, r * 0.2, BLACK)}</g>`;
const head3 = (x, y, fill) => circle(x, y, 9, fill, INK, 2.5) + path(`M${x - 13} ${y + 30}v-8a13 11 0 0 1 26 0v8z`, fill, INK, 2.5);
const wave = (x0, x1, y, h, len, stroke = INK, w = 3) => { let d = `M${x0} ${y}`; for (let x = x0; x <= x1; x += 2) d += `L${x} ${f1(y - h * Math.sin((x - x0) / len * 2 * Math.PI))}`; return path(d, 'none', stroke, w); };
const pea = (x, y, wrinkled, r = 15) => (wrinkled
  ? path(`M${around(16, (c, s, i) => `${i ? 'L' : ''}${f1(x + c * (i % 2 ? r * 0.8 : r * 1.04))} ${f1(y + s * (i % 2 ? r * 0.8 : r * 1.04))}`)}Z`, YELLOW, INK, 2.5) + path(`M${x - 6} ${y - 3}l5 3 5-4M${x - 4} ${y + 5}l5-2 4 3`, 'none', BLACK, 1.5)
  : circle(x, y, r, GREEN, INK, 2.5));
const finch = (x, y, beak, name) => path(beak(x, y), YELLOW, INK, 2.5) + path(`M${x - 34} ${y + 46}C${x - 40} ${y + 6} ${x - 30} ${y - 28} ${x} ${y - 28}C${x + 24} ${y - 28} ${x + 30} ${y - 6} ${x + 24} ${y + 10}C${x + 18} ${y + 24} ${x + 20} ${y + 34} ${x + 26} ${y + 46}Z`, SOFT, INK, 2.5) + dot(x + 9, y - 9, 4) + word(x, y + 74, name);

export const DRAWINGS = {
  'the-earth-goes-round-the-sun': ['The path of Mars against the stars over some months. It goes left to right, loops back and carries on.', () =>
    [[30, 40], [80, 180], [140, 30], [205, 190], [262, 28], [322, 150], [50, 110], [300, 70]].map(([x, y]) => star(x, y, 5)).join('')
    + path('M18 150C90 140 150 128 206 104C262 80 236 58 190 70C142 82 128 122 190 124C250 126 290 104 332 78', 'none', SOFT, 3)
    + [[42, 147], [92, 138], [148, 125], [203, 105], [234, 80], [190, 70], [152, 94], [190, 124], [242, 120], [290, 101]].map(([x, y]) => circle(x, y, 7, RED, INK, 2)).join('')
    + head(334, 77, -0.6, INK) + word(40, 178, 'Mars', 'middle')],
  'moons-of-jupiter': ['Four rows from a notebook, each with a planet and a few stars beside it in different places.', () =>
    [['7 January', [-86, -38, 52]], ['8 January', [34, 62, 96]], ['10 January', [-72, -36]], ['11 January', [-92, -62]]].map(([day, at], i) => {
      const y = 36 + i * 49;
      return word(14, y + 5, day, 'start') + circle(226, y, 13, YELLOW) + at.map(x => star(226 + x, y, 8)).join('') + (i < 3 ? line(14, y + 24, 336, y + 24, SOFT, 1.5) : '');
    }).join('')],
  gravity: ['An apple falling from a tree, and the Moon going round above.', () =>
    path('M58 206V116', 'none', INK, 14) + path('M58 130C10 134 0 96 26 82C22 50 62 38 80 58C112 48 134 82 114 104C110 128 84 134 58 130Z', GREEN)
    + arrow(128, 122, 128, 192) + circle(128, 106, 12, RED) + path('M128 95q2-8 8-9', 'none', INK, 2.5) + line(8, 206, 342, 206)
    + path('M150 60C200 14 284 22 326 92', 'none', INK, 2.5) + head(326, 93, 1.15, INK, 2.5) + circle(246, 34, 21, SOFT) + dot(240, 29, 4, INK) + dot(253, 40, 3, INK)],
  infrared: ['Sunlight split into colours by a prism, with three thermometers. The one past the red end reads highest.', () =>
    path('M8 62L82 44', 'none', INK, 4) + path('M88 12L122 70H54z', SOFT) + ['#7a4fd0', BLUE, GREEN, YELLOW, '#ff9a3c', RED].map((c, i) => `<path d="M104 46L${70 + i * 30} 200H${100 + i * 30}z" fill="${c}"/>`).join('')
    + thermometer(100, 24) + thermometer(190, 38) + thermometer(292, 72) + word(8, 40, 'Sunlight', 'start') + word(292, 212, 'In the dark')],
  'electromagnetic-induction': ['A bar magnet moving into a coil of wire joined to a dial, whose needle has jumped.', () =>
    path('M168 120V186H268V160', 'none', INK, 2.5) + path('M96 120V200H300V160', 'none', INK, 2.5) + many(7, i => oval(98 + i * 11.6, 90, 9, 32, 'none', 0, '#d9822b', 4))
    + rect(6, 78, 44, 24, RED) + rect(50, 78, 44, 24, SOFT) + word(28, 95, 'N', 'middle', 14, BLACK) + word(72, 95, 'S') + arrow(14, 52, 74, 52)
    + path('M232 160A52 52 0 0 1 336 160z', BG) + many(7, i => { const a = Math.PI + (i + 0.5) * Math.PI / 7; return line(284 + 43 * Math.cos(a), 160 + 43 * Math.sin(a), 284 + 50 * Math.cos(a), 160 + 50 * Math.sin(a), INK, 2); }) + line(284, 160, 315, 130, RED, 4) + dot(284, 160, 5)],
  'x-rays': ['A dark plate showing the bones of a hand, with a ring on one finger.', () => {
    const bone = (x1, y1, x2, y2, w = 7) => line(x1, y1, x2, y2, '#f2f2f2', w) + [[x1, y1], [x2, y2]].map(([x, y]) => dot(x, y, w * 0.68, '#f2f2f2')).join('');
    const finger = pts => pts.slice(1).map((p, i) => { const q = pts[i], u = 5 / Math.hypot(p[0] - q[0], p[1] - q[1]); return bone(q[0] + (p[0] - q[0]) * u, q[1] + (p[1] - q[1]) * u, p[0] - (p[0] - q[0]) * u, p[1] - (p[1] - q[1]) * u, 7 - i); }).join('');
    return rect(85, 4, 180, 212, BLACK) + finger([[158, 158], [140, 116], [128, 84], [121, 62], [117, 46]]) + finger([[169, 154], [160, 106], [154, 66], [151, 40], [149, 22]]) + finger([[181, 153], [182, 104], [183, 60], [184, 34], [184, 15]])
      + finger([[193, 156], [204, 110], [212, 72], [217, 48], [220, 31]]) + finger([[202, 168], [226, 142], [242, 118], [252, 100]])
      + [[160, 170], [172, 166], [184, 166], [196, 170], [166, 182], [179, 180], [191, 182]].map(([x, y]) => dot(x, y, 6.5, '#f2f2f2')).join('') + line(168, 196, 164, 214, '#f2f2f2', 11) + line(188, 196, 190, 214, '#f2f2f2', 15)
      + `<rect x="146" y="80" width="22" height="9" fill="${YELLOW}" transform="rotate(-9 157 84)"/>`;
  }],
  radioactivity: ['A lump of rock on a wrapped plate in a closed drawer, then the plate with a dark smudge the same shape.', () =>
    rect(10, 46, 140, 130) + rect(18, 100, 124, 62, SOFT) + rect(30, 138, 100, 12, BLACK) + path('M58 138l8-20 18-8 20 10 6 18z', YELLOW) + dot(80, 73, 6) + word(80, 200, 'In the drawer') + arrow(166, 110, 204, 110)
    + rect(220, 46, 116, 130, '#f2f2f2') + `<g fill="#000">${[[0, 0.14, 1.5], [0, 0.3, 1.2], [0, 1, 0.85]].map(([, o, k]) => `<path opacity="${o}" transform="translate(278 114) scale(${k})" d="M-27 16l8-22 20-10 22 12 6 20z"/>`).join('')}</g>` + word(278, 200, 'The plate')],
  electron: ['A beam in a glass tube bending up towards a plate marked plus, away from one marked minus.', () =>
    path('M12 84H190C230 84 246 34 300 30Q338 110 300 190C246 186 230 136 190 136H12Z', SOFT) + line(28, 92, 28, 128, INK, 6) + rect(110, 90, 74, 7, RED) + rect(110, 123, 74, 7, BLUE)
    + path('M32 110H112Q160 110 190 96L314 58', 'none', GREEN, 5) + circle(315, 58, 7, GREEN, INK, 2) + word(147, 76, '+', 'middle', 24) + word(147, 160, '−', 'middle', 24) + dot(318, 110, 3, INK)],
  relativity: ['Light from a star bending round the Sun on its way to us, so the star seems to be further out.', () =>
    `<path d="M40 178L306 26" stroke="${INK}" stroke-width="2.5" stroke-dasharray="7 7" fill="none"/>` + path('M40 178Q150 112 196 96Q260 78 318 82', 'none', '#e0a800', 4) + circle(196, 140, 34, YELLOW) + star(318, 82, 13) + star(306, 26, 11, SOFT)
    + circle(34, 182, 15, BLUE) + word(34, 214, 'Us') + word(300, 112, 'Where it is') + word(214, 22, 'Where it seems') + word(196, 145, 'Sun', 'middle', 14, BLACK)],
  'atomic-nucleus': ['Particles fired from a box at a thin sheet of gold. Most go through, and one bounces back.', () =>
    rect(14, 88, 56, 44, INK) + rect(188, 24, 10, 164, YELLOW, INK, 2.5) + arrow(74, 110, 330, 110, '#0a9fd0') + arrow(74, 102, 330, 66, '#0a9fd0') + arrow(74, 118, 330, 154, '#0a9fd0') + line(74, 96, 186, 74, '#e5452c', 4) + arrow(186, 74, 92, 26, '#e5452c')
    + word(42, 154, 'Particles') + word(193, 210, 'Gold foil')],
  superconductivity: ['A graph of resistance against temperature. It falls slowly, then drops straight to nothing at minus 269 degrees.', () =>
    path('M44 18V176H336', 'none') + path('M318 34Q220 66 142 84L138 174H46', 'none', RED, 5) + word(54, 26, 'Resistance', 'start') + word(336, 198, 'Warmer', 'end') + arrow(236, 193, 272, 193, INK, 2.5) + word(138, 198, '−269°C')],
  'expanding-universe': ['Galaxies all round us moving away, with longer arrows on the ones further off.', () =>
    [[-52, -30, 14], [58, -24, 14], [-40, 42, 14], [104, 38, 32], [-104, -8, 32], [22, 62, 18], [-118, 62, 38], [112, -58, 40], [-60, -72, 24]].map(([x, y, l], i) => { const r = Math.hypot(x, y), c = x / r, s = y / r; return arrow(175 + x + c * 14, 110 + y + s * 14, 175 + x + c * (16 + l), 110 + y + s * (16 + l), INK, 2.5) + galaxy(175 + x, 110 + y, 13, i * 47, [BLUE, YELLOW, RED][i % 3]); }).join('')
    + circle(175, 110, 7, GREEN, INK, 2.5) + word(175, 95, 'Us')],
  neutron: ['Particles hit a metal plate. Something unseen comes out the other side and knocks particles out of a block of wax.', () =>
    rect(8, 90, 40, 40, INK) + arrow(52, 110, 100, 110, '#0a9fd0') + rect(106, 62, 12, 96, SOFT) + many(3, i => `<path d="M124 ${96 + i * 14}H196" stroke="${INK}" stroke-width="2.5" stroke-dasharray="4 7"/>`) + word(160, 78, '?', 'middle', 26)
    + rect(204, 62, 46, 96, YELLOW) + [[-0.35, 88], [0, 110], [0.35, 132]].map(([a, y]) => arrow(256, y, 256 + 70 * Math.cos(a), y + 70 * Math.sin(a), '#e5452c') + circle(256 + 82 * Math.cos(a), y + 82 * Math.sin(a), 6, RED, INK, 2)).join('') + word(112, 182, 'Metal') + word(227, 182, 'Wax')],
  'nuclear-fission': ['A tiny ball flying at a big cluster marked uranium, which becomes two smaller clusters.', () => {
    const bunch = (x, y, n, r) => many(n, i => { const a = i * 2.4, q = r * Math.sqrt((i + 0.5) / n); return circle(x + q * Math.cos(a), y + q * Math.sin(a), 7, i % 2 ? RED : SOFT, INK, 1.5); });
    return circle(14, 104, 7, SOFT, INK, 1.5) + arrow(26, 104, 58, 104) + bunch(110, 104, 34, 36) + arrow(164, 104, 200, 104) + bunch(250, 60, 17, 24) + bunch(262, 156, 16, 23) + arrow(284, 48, 322, 34) + arrow(294, 168, 330, 182) + word(110, 172, 'Uranium');
  }],
  'cosmic-microwave-background': ['A big horn-shaped antenna on a hut, with a pigeon on top and faint waves coming from every side.', () =>
    path('M96 182V150L118 128L256 42L292 112L150 158V182Z', SOFT) + path('M256 42Q290 66 292 112Q258 96 256 42Z', BG) + rect(66, 140, 52, 42, BG) + line(24, 184, 326, 184) + many(2, i => circle(98 + i * 92, 192, 7, BG))
    + path('M176 86q-4-16 10-19q3-8 11-5l7 4l-7 3q2 14-10 18l-16 9z', '#8a8f98', INK, 2.5) + [[20, 30, 0], [22, 88, 0], [120, 24, 0], [296, 24, 0], [306, 152, 0]].map(([x, y]) => wave(x, x + 38, y, 6, 19, '#0a9fd0', 2.5)).join('')],
  pulsars: ['A trace on a paper chart with sharp spikes, all exactly the same distance apart.', () =>
    rect(8, 34, 334, 128, SOFT) + path(`M8 132${many(6, i => `H${24 + i * 56}l5-${72 + (i * 37) % 22}l5 ${72 + (i * 37) % 22}`)}H342`, 'none', RED, 3) + path('M85 176v12M141 176v12', 'none', INK, 2.5) + line(85, 182, 141, 182, INK, 2.5) + word(152, 188, '1.3 seconds', 'start')],
  'planets-around-other-stars': ['A star’s speed drawn as a wave: towards us, then away, again and again.', () =>
    path('M40 20V190', 'none') + line(40, 105, 338, 105, SOFT, 2) + wave(42, 336, 105, 56, 98, INK, 2.5) + many(19, i => dot(48 + i * 15.5, 105 - 56 * Math.sin((6 + i * 15.5) / 98 * 2 * Math.PI) + [3, -5, 4, -2, 5, -4][i % 6], 5, RED))
    + word(50, 30, 'Towards us', 'start') + word(50, 188, 'Away from us', 'start') + path('M164 176v12M262 176v12', 'none', INK, 2.5) + line(164, 182, 262, 182, INK, 2.5) + word(213, 204, '4 days')],
  'higgs-boson': ['Curved tracks bursting out from the middle of a round detector.', () =>
    circle(175, 110, 102, SOFT) + circle(175, 110, 78, BG) + circle(175, 110, 40, 'none', SOFT, 2) + many(18, i => { const a = i * 0.72 + (i % 3) * 0.2, b = a + (i % 2 ? 0.5 : -0.45), r = 48 + (i * 13) % 30; return path(`M175 110Q${f1(175 + r * 0.55 * Math.cos(a))} ${f1(110 + r * 0.55 * Math.sin(a))} ${f1(175 + r * Math.cos(b))} ${f1(110 + r * Math.sin(b))}`, 'none', i % 3 ? '#e0a800' : BLUE, 2); })
    + [0.35, 3.6].map(a => line(175, 110, 175 + 118 * Math.cos(a), 110 + 118 * Math.sin(a), RED, 5)).join('') + arrow(14, 110, 60, 110) + arrow(336, 110, 290, 110) + dot(175, 110, 5)],
  'gravitational-waves': ['A laser beam split down two long tunnels at right angles, each with a mirror at the end.', () =>
    rect(120, 148, 210, 22, SOFT) + rect(114, 14, 22, 156, SOFT) + rect(114, 148, 22, 22, BG) + path('M46 159H322M125 159V22', 'none', RED, 4) + line(116, 168, 134, 150, INK, 3) + rect(10, 146, 40, 26, INK) + rect(322, 144, 8, 30, BLUE) + rect(110, 12, 30, 8, BLUE)
    + circle(125, 200, 11, BG) + line(125, 170, 125, 188, RED, 4) + word(30, 192, 'Laser') + word(228, 192, '4 km') + word(150, 88, '4 km', 'start') + word(300, 134, 'Mirror') + word(150, 24, 'Mirror', 'start')],
  hydrogen: ['Metal fizzing in a flask of acid. The gas that comes off burns with a flame, and drops form on a cold plate above.', () =>
    path('M66 60V96L26 176Q22 190 38 190H128Q144 190 140 176L100 96V60', BG) + `<path d="M44 143L28 176Q24 188 38 188H128Q142 188 138 176L122 143Z" fill="${BLUE}"/>` + rect(66, 176, 34, 10, '#8a8f98', INK, 2) + [[60, 160], [84, 166], [104, 156], [78, 150], [94, 128], [76, 118]].map(([x, y]) => circle(x, y, 4, BG, INK, 1.5)).join('')
    + rect(62, 52, 42, 12, INK) + path('M83 52V30H250V96', 'none', INK, 5) + path('M250 96q-16 20 0 32q16-12 0-32z', YELLOW, RED, 2.5).replace(/(\d+) 96q/, '$1 98q') + path('M206 168L294 140', 'none', INK, 6) + [[232, 172], [252, 166], [272, 160]].map(([x, y]) => path(`M${x} ${y}q-7 11 0 15q7-4 0-15z`, BLUE, INK, 1.5)).join('') + word(83, 212, 'Metal and acid') + word(256, 206, 'Drops of water')],
  oxygen: ['A candle blazing under one glass jar, and a mouse sitting under another.', () =>
    [20, 188].map(x => path(`M${x} 186V86Q${x} 30 ${x + 71} 30Q${x + 142} 30 ${x + 142} 86V186`, BG) + circle(x + 71, 22, 8, BG)).join('') + line(6, 188, 344, 188, INK, 5) + rect(78, 128, 26, 57, SOFT) + path('M91 128V118', 'none', INK, 2.5) + path('M91 122C62 100 86 76 92 48C100 76 122 100 91 122Z', YELLOW, RED, 4) + many(8, i => { const a = Math.PI + (i + 0.5) * Math.PI / 8; return line(91 + 40 * Math.cos(a), 94 + 40 * Math.sin(a), 91 + 49 * Math.cos(a), 94 + 49 * Math.sin(a), '#e0a800', 2.5); })
    + path('M222 184C214 146 250 130 276 144Q300 150 312 174Q306 184 290 184Z', '#b9bdc4') + circle(279, 142, 11, '#f3b9b4', INK, 2.5) + dot(296, 162, 3, BLACK) + path('M222 182q-16-4-12-22q2-12-6-16', 'none', INK, 2.5) + path('M300 176l18-3M300 178l18 4', 'none', INK, 1.5)],
  'periodic-table': ['Cards in rows and columns with letters and numbers. Two have question marks.', () =>
    [['B', 11], ['C', 12], ['N', 14], ['Al', 27], ['Si', 28], ['P', 31], ['?', 68], ['?', 72], ['As', 75], ['In', 113], ['Sn', 118], ['Sb', 122]].map(([s, n], i) => {
      const x = 58 + (i % 3) * 80, y = 6 + Math.floor(i / 3) * 53;
      return rect(x, y, 74, 47, s === '?' ? YELLOW : BG, INK, 2.5) + word(x + 10, y + 31, s, 'start', 22, s === '?' ? BLACK : INK) + word(x + 66, y + 30, n, 'end', 15, s === '?' ? BLACK : INK);
    }).join('')],
  radium: ['A heap of ore, a cauldron being stirred, and a dish glowing in the dark.', () =>
    path('M6 184L30 134L52 116L78 140L98 184Z', '#8a6a4a') + path('M30 134l14 14 8-32M78 140l-18 14-8 30', 'none', INK, 2) + arrow(104, 150, 126, 150) + path('M136 112H218L210 176Q177 192 144 176Z', '#6b7078') + oval(177, 112, 41, 9, SOFT) + line(184, 112, 206, 48, INK, 5) + path('M156 92q-8-10 0-20q8-10 0-20M176 88q-8-10 0-20', 'none', '#8a8f98', 2.5)
    + arrow(224, 150, 246, 150) + rect(252, 58, 92, 128, BLACK) + [[34, 0.18], [24, 0.35], [14, 0.6]].map(([r, o]) => `<circle cx="298" cy="126" r="${r}" fill="#6dff9c" opacity="${o}"/>`).join('') + path('M276 134Q298 152 320 134', 'none', '#f2f2f2', 3) + dot(298, 130, 5, '#d8ffe5') + word(50, 206, 'Tonnes') + word(298, 206, 'A speck')],
  'continental-drift': ['The coasts of South America and Africa facing each other, with the same fossils marked on both.', () =>
    path('M72 14L104 22L122 40L150 54L160 74L148 92L142 118L122 138L108 156L98 178L92 206L80 212L74 190L78 150L74 118L52 92L46 66L56 40Z', YELLOW) + path('M214 12L262 10L292 18L302 44L318 72L336 74L326 98L308 118L306 146L292 162L282 190L264 200L252 178L248 148L238 122L242 104L230 92L204 92L186 76L184 52L198 28Z', GREEN)
    + `<path d="M124 146L244 158M112 170L254 184" stroke="${INK}" stroke-width="2.5" stroke-dasharray="3 6"/>` + [[112, 142], [98, 170], [262, 152], [266, 184]].map(([x, y]) => `<g transform="translate(${x} ${y})">${circle(0, 0, 9, '#fff', BLACK, 2)}<path d="M-4 1a4 4 0 1 1 4 4a6 6 0 0 1-3-1" fill="none" stroke="#000" stroke-width="1.8"/></g>`).join('')],
  'hole-in-the-ozone-layer': ['A bar chart of October readings above Antarctica from the 1950s to 1984, falling lower and lower.', () =>
    path('M30 20V176H336', 'none') + [300, 290, 305, 285, 295, 280, 288, 282, 262, 268, 240, 225, 205, 195].map((v, i) => rect(40 + i * 21, 176 - v * 0.46, 15, f1(v * 0.46), i > 9 ? RED : BLUE, INK, 2)).join('') + word(48, 198, '1957') + word(320, 198, '1984') + word(184, 198, 'October, above Antarctica')],
  graphene: ['A pencil, a strip of sticky tape with grey flakes on it, and a flat sheet of tiny hexagons.', () =>
    `<g transform="translate(12 40) rotate(28)">${rect(0, 0, 76, 18, YELLOW)}${path('M76 0L98 9L76 18Z', '#f0d2a8')}<path d="M90 5.7L98 9L90 12.3Z" fill="#000"/></g>` + path('M20 150Q70 128 134 146L130 178Q70 160 24 182Z', 'rgb(200 180 120 / 0.45)') + [[48, 158, 8], [72, 152, 6], [92, 158, 9], [112, 160, 5]].map(([x, y, r]) => oval(x, y, r, r * 0.6, '#5a5f66', -10, 'none', 0)).join('') + arrow(142, 120, 176, 120)
    + many(5, r => many(5, c => { const x = 206 + c * 28 + (r % 2) * 14, y = 40 + r * 24; return `<path d="M${around(6, (a, b, i) => `${i ? 'L' : ''}${f1(x + 16 * b)} ${f1(y - 16 * a)}`)}Z" fill="none" stroke="${INK}" stroke-width="2.5"/>`; })) + word(76, 206, 'Sticky tape') + word(268, 190, 'One atom thick')],
  'circulation-of-the-blood': ['An arm with a band tied above the elbow and swollen veins. A finger presses on one.', () =>
    path('M4 70C70 58 130 62 180 78C230 86 262 84 290 74L330 62L340 74L312 90L344 92L344 106L312 108L338 124L330 134L296 128C250 134 226 136 184 134C130 146 70 152 4 148Z', '#f0c9a8') + `<path d="M58 62q12 44 0 88h22q12-44 0-88z" fill="${RED}" stroke="${INK}" stroke-width="3"/>` + path('M82 98C130 92 160 112 206 104S262 108 284 102', 'none', '#2f6fd0', 7) + path('M150 104C170 118 196 124 240 120', 'none', '#2f6fd0', 5) + [[116, 97], [164, 105], [214, 103], [256, 105]].map(([x, y]) => dot(x, y, 7, '#2f6fd0')).join('')
    + path('M196 8Q212 4 220 18L222 82Q212 94 202 82Z', '#e0b088') + path('M204 76q8-6 16 0', 'none', INK, 2) + word(68, 176, 'Band') + word(246, 176, 'Vein', 'middle') + line(246, 162, 236, 126, INK, 2)],
  cells: ['The round view down a microscope: rows and rows of small empty boxes.', () =>
    `<clipPath id="lens"><circle cx="175" cy="110" r="99"/></clipPath><g clip-path="url(#lens)">${rect(70, 5, 210, 210, '#c89a5e', 'none', 0)}${many(11, r => many(11, c => `<rect x="${66 + c * 21 + (r % 2) * 9}" y="${4 + r * 20}" width="${16 + (c * r) % 3}" height="15" rx="4" fill="#f4e2c4" stroke="#5e3c17" stroke-width="2"/>`))}</g>` + circle(175, 110, 100, 'none', INK, 5)],
  bacteria: ['The round view through a tiny lens: rods, balls and spirals, some swimming.', () => {
    const rod = (x, y, t, l = 26) => `<rect x="${x - l / 2}" y="${y - 6}" width="${l}" height="12" rx="6" fill="${GREEN}" stroke="${INK}" stroke-width="2.5" transform="rotate(${t} ${x} ${y})"/>`;
    return circle(175, 110, 100, BG, INK, 5) + rod(140, 60, 30) + rod(206, 76, -40, 34) + rod(120, 126, 80) + rod(228, 134, 15) + rod(176, 176, -20, 32) + [[170, 110], [181, 117], [172, 123], [240, 96], [250, 103], [112, 90]].map(([x, y]) => circle(x, y, 6, YELLOW, INK, 2)).join('') + wave(136, 186, 146, 6, 14, RED, 4) + wave(180, 222, 42, 5, 12, RED, 4)
      + `<path d="M154 70q14 4 16 16M243 138q12-2 18 8" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="3 4"/>`;
  }],
  'cure-for-scurvy': ['Six pairs of sailors, each pair given something different. The pair with oranges and lemons are green, for better.', () =>
    ['Cider', 'Acid', 'Vinegar', 'Sea water', 'Citrus', 'Spices'].map((t, i) => { const x = 60 + (i % 3) * 115, y = 24 + Math.floor(i / 3) * 106, c = i === 4 ? GREEN : SOFT; return head3(x - 17, y, c) + head3(x + 17, y, c) + (i === 4 ? circle(x - 12, y + 50, 9, '#ff9a3c', INK, 2) + oval(x + 12, y + 50, 11, 8, YELLOW, -20, INK, 2) : word(x, y + 56, t)); }).join('')],
  vaccination: ['A cow, then a hand with a blister, then a scratch being made on a boy’s arm.', () =>
    path('M30 78Q10 62 14 48Q30 54 38 66Q54 58 70 66Q78 54 94 48Q98 62 78 78L74 112Q72 136 54 136Q36 136 34 112Z', '#fff') + path('M30 78Q34 62 46 64Q52 82 38 98Z', BLACK, 'none', 0) + oval(54, 124, 17, 11, '#f3b9b4', 0, INK, 2.5) + dot(48, 124, 2.5, BLACK) + dot(60, 124, 2.5, BLACK) + dot(42, 88, 3.5, '#8a8f98') + dot(66, 88, 3.5, BLACK)
    + arrow(100, 100, 126, 100) + path('M144 156V106Q142 96 148 96T154 106V72Q154 64 160 64T166 72V66Q166 58 172 58T178 66V72Q178 64 184 64T190 72V84Q190 76 196 76T202 86V130Q202 146 194 156Z', '#f0c9a8') + circle(174, 122, 8, RED, INK, 2) + arrow(212, 100, 238, 100)
    + circle(290, 56, 17, '#f0c9a8') + path('M274 52Q276 34 294 36Q308 40 306 52Q290 44 274 52Z', '#5a3a1e') + path('M262 156V104Q262 82 290 82T318 104V156Z', BLUE) + path('M262 102V156', 'none', INK, 3) + path('M304 100V156', 'none', INK, 3) + rect(304, 92, 14, 34, '#f0c9a8', INK, 2.5) + `<path d="M307 104l8 6M307 112l8 6" stroke="#e5452c" stroke-width="3"/>` + path('M320 104L342 82', 'none', INK, 4) + word(54, 184, 'Cow') + word(174, 184, 'Milkmaid') + word(290, 184, 'Boy')],
  evolution: ['Three finches, one with a huge thick beak, one with a medium one and one with a thin pointed one.', () =>
    finch(52, 76, (x, y) => `M${x + 16} ${y - 26}Q${x + 60} ${y - 20} ${x + 58} ${y + 8}Q${x + 40} ${y + 12} ${x + 18} ${y + 20}Z`, 'Big nuts') + finch(166, 76, (x, y) => `M${x + 18} ${y - 18}Q${x + 46} ${y - 10} ${x + 50} ${y + 2}Q${x + 36} ${y + 6} ${x + 20} ${y + 10}Z`, 'Small seeds') + finch(280, 76, (x, y) => `M${x + 20} ${y - 10}L${x + 60} ${y}L${x + 22} ${y + 6}Z`, 'Insects')
    + [[52, 172, 13], [146, 176, 4], [160, 180, 4], [174, 175, 4], [186, 180, 4]].map(([x, y, r]) => circle(x, y, r, '#a8703a', INK, 2)).join('') + oval(280, 176, 11, 6, INK, 0, INK, 1) + path('M272 170l-6-7M280 169v-8M288 170l6-7M272 182l-6 6M280 183v7M288 182l6 6', 'none', INK, 2)],
  'germ-theory': ['Two flasks of boiled broth. One has a long bent neck and is clear. The other has its neck snapped off and is cloudy.', () =>
    flask(92, 'M92 112V62C92 22 132 22 132 62S172 96 172 58', '#ffe98a') + flask(268, 'M268 112V78', '#9a8a52') + [[250, 170], [262, 178], [276, 168], [288, 176], [268, 162], [244, 160], [292, 161]].map(([x, y]) => dot(x, y, 3, BLACK)).join('') + word(92, 214, 'Still clear') + word(268, 214, 'Gone cloudy')],
  'laws-of-inheritance': ['A round pea crossed with a wrinkled one gives all round peas. Crossing those gives three round and one wrinkled.', () =>
    pea(140, 26, false) + word(175, 31, '×', 'middle', 20) + pea(210, 26, true) + arrow(175, 46, 175, 70) + many(4, i => pea(106 + i * 46, 96, false)) + arrow(175, 116, 175, 140) + many(4, i => pea(106 + i * 46, 166, i === 3)) + word(175, 208, 'Three round to one wrinkled')],
  'blood-groups': ['A grid of samples from three people mixed with each other. Some are smooth and some have clumped.', () =>
    many(3, r => word(100, 76 + r * 58, `Person ${r + 1}`, 'end') + many(3, c => { const x = 142 + c * 74, y = 70 + r * 58, clumped = r !== c && !(c === 2); return oval(x, y, 29, 23, clumped ? '#ffd9d2' : '#e5452c', 0, INK, 2.5) + (clumped ? [[-14, -6, 5], [-3, 7, 6], [9, -7, 6], [15, 6, 4], [-16, 8, 3], [0, -11, 3]].map(([a, b, q]) => dot(x + a, y + b, q, '#b3200d')).join('') : ''); })) + many(3, c => word(142 + c * 74, 30, `Person ${c + 1}`))],
  insulin: ['A graph of blood sugar, very high, falling to a normal level after an injection.', () =>
    path('M34 18V180H338', 'none') + rect(36, 134, 300, 30, 'rgb(2 194 69 / 0.3)', 'none', 0) + path('M38 54C70 40 100 60 142 46C176 50 184 140 232 148S300 146 334 150', 'none', RED, 5) + `<g transform="translate(146 40) rotate(0)">${line(0, 0, 26, 0, INK, 2.5)}${rect(26, -9, 50, 18, SOFT, INK, 2.5)}${rect(28, -7, 26, 14, BLUE, 'none', 0)}${line(76, 0, 92, 0)}${line(92, -9, 92, 9)}</g>` + word(44, 112, 'Blood sugar', 'start') + word(322, 130, 'Normal', 'end')],
  penicillin: ['A round dish covered in dots, with a patch of green mould and a clear ring around it.', () =>
    circle(175, 110, 98, SOFT) + many(90, i => { const a = i * 2.39996, r = 9.2 * Math.sqrt(i + 0.5), x = 175 + r * Math.cos(a), y = 110 + r * Math.sin(a); return Math.hypot(x - 222, y - 78) < 50 || r > 86 ? '' : circle(x, y, 4, YELLOW, BLACK, 1.5); })
    + path('M222 52c14-2 24 6 26 18 6 12-2 24-12 30-14 6-30 2-36-10-6-14 4-36 22-38z', GREEN, BLACK, 2.5) + dot(218, 74, 5, '#0a7a30') + dot(232, 84, 4, '#0a7a30') + dot(216, 90, 3, '#0a7a30') + word(20, 206, 'Mould', 'start') + line(66, 198, 206, 98, INK, 2)],
  'structure-of-dna': ['A round X-ray picture with dark smudges in the shape of a cross.', () =>
    circle(175, 110, 100, '#d9d9d9') + `<g fill="#1a1a1a">${[-1, 1].map(sx => [-1, 1].map(sy => [1, 2, 3, 5].map(n => `<ellipse cx="${175 + sx * n * 9}" cy="${110 + sy * n * 13}" rx="${8 + n * 1.4}" ry="4.5" opacity="${1 - n * 0.09}" transform="rotate(${sx * sy * 14} ${175 + sx * n * 9} ${110 + sy * n * 13})"/>`).join('')).join('')).join('')}<ellipse cx="175" cy="20" rx="34" ry="8"/><ellipse cx="175" cy="200" rx="34" ry="8"/></g>` + circle(175, 110, 9, '#fff', BLACK, 2)],
  hiv: ['A big round cell with tiny round particles budding from its edge and floating off.', () => {
    const bud = (x, y) => around(8, (c, s) => dot(x + 12 * c, y + 12 * s, 2.2, INK)) + circle(x, y, 9, RED, INK, 2) + path(`M${x - 3} ${y - 4}h6l-2 8h-2z`, BLACK, 'none', 0);
    return circle(130, 112, 86, '#cfe9f5') + path('M92 84C108 58 154 62 160 92C172 120 150 146 122 138C92 140 78 110 92 84Z', '#7a9fd0') + [[196, 54], [214, 92], [216, 128], [200, 164]].map(([x, y]) => bud(x, y)).join('') + [[252, 44], [270, 98], [252, 146], [308, 70], [312, 132], [286, 178]].map(([x, y]) => bud(x, y)).join('') + word(124, 214, 'White blood cell');
  }],
  'crispr-gene-editing': ['A twisted ladder with a pair of scissors cutting through it.', () => {
    const strand = (phase, c) => { let d = ''; for (let x = 8; x <= 342; x += 3) d += `${d ? 'L' : 'M'}${x} ${f1(136 + 30 * Math.sin(x / 26 + phase))}`; return path(d, 'none', c, 5); };
    return many(24, i => { const x = 14 + i * 14, y = 30 * Math.sin(x / 26); return line(x, 136 - y, x, 136 + y, [BLUE, YELLOW, RED, GREEN][(i * 7) % 4], 4); }) + strand(0, INK) + strand(Math.PI, INK) + rect(168, 96, 14, 80, BG, 'none', 0)
      + path('M154 58L190 164L172 104ZM196 58L160 164L178 104Z', INK, INK, 5) + circle(147, 38, 17, 'none', RED, 6) + circle(203, 38, 17, 'none', RED, 6) + dot(175, 108, 4, YELLOW);
  }],
};

/** The drawing for a discovery, as an SVG element's markup. */
export function drawing(id) {
  const [about, draw] = DRAWINGS[id];
  return `<svg class="drawing" viewBox="0 0 350 220" role="img" aria-label="${about}">${draw()}</svg>`;
}
