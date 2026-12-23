#!/usr/bin/env python3
"""Draws the maps for Bones of the Body (quizzes/bones/maps/): the skeleton, the skull, a hand and a foot, each bone
its own outline, with whatever is in front of it cut away.

The shapes come from a 3D scan: BodyParts3D, (c) The Database Center for Life Science, licensed under CC
Attribution-Share Alike 2.1 Japan, in the simplified copy at https://github.com/organui/skeleton-3d
(public/models/skeleton.glb). The drawings are shared under the same licence (see LICENCES.txt).

The scan has no tailbone, teeth or ear bones, and each hip bone is in one piece. So the tailbone and the ear bones are
drawn here by hand, and each hip bone is divided into its three parts.

Needs: pip install numpy numba opencv-python-headless trimesh
Run:   python3 tools/build-bones.py path/to/skeleton.glb
"""
import json
import re
import sys
from pathlib import Path

import cv2
import numpy as np
import trimesh
from numba import njit

OUT = Path(__file__).resolve().parent.parent / 'quizzes' / 'bones' / 'maps'

scene = trimesh.load(sys.argv[1])
MESHES = {}
for node in scene.graph.nodes_geometry:
    transform, geometry = scene.graph[node]
    MESHES[node] = scene.geometry[geometry].copy().apply_transform(transform).triangles.copy()


def split_hip(side):
    """Ilium above, then pubis (towards the middle) and ischium, either side of a line from the hip socket through the
    hole in the hip bone."""
    tri = MESHES.pop(f'{side}-hip-bone')
    flip = 1 if side == 'left' else -1
    femur = MESHES[f'{side}-femur'].reshape(-1, 3)
    top = femur[femur[:, 1] > femur[:, 1].max() - 0.12]
    socket = np.array([(top[:, 0] * flip).min() + 0.055, top[:, 1].max() - 0.055])
    u, y = tri[:, :, 0].mean(1) * flip, tri[:, :, 1].mean(1)
    low = y.min()
    hole = np.array([socket[0] * 0.63, low + (socket[1] - low) * 0.5])
    d = hole - socket
    above = y > socket[1] + 0.03
    middle = (u - socket[0]) * d[1] - (y - socket[1]) * d[0] > 0
    MESHES[f'{side}-ilium'] = tri[above]
    MESHES[f'{side}-pubis'] = tri[~above & middle]
    MESHES[f'{side}-ischium'] = tri[~above & ~middle]


for s in ('left', 'right'):
    split_hip(s)

RULES = [
    ('mandible', r'^mandible$'), ('frontal', '^frontal'), ('parietal', 'parietal'), ('temporal', 'temporal'),
    ('occipital', '^occipital'), ('sphenoid', '^sphenoid'), ('ethmoid', '^ethmoid'), ('zygomatic', 'zygomatic'),
    ('maxilla', 'maxilla'), ('nasal', 'nasal-bone'), ('lacrimal', 'lacrimal'), ('vomer', '^vomer'), ('hyoid', 'hyoid'),
    ('atlas', '^atlas'), ('axis', '^axis'), ('clavicle', 'clavicle'), ('scapula', 'scapula'),
    ('sternum', 'sternum|xiphoid'), ('ribs', '-rib$'), ('vertebrae', 'vertebra-'), ('sacrum', '^sacrum'),
    ('ilium', 'ilium'), ('ischium', 'ischium'), ('pubis', 'pubis'), ('humerus', 'humerus'), ('radius', 'radius'),
    ('ulna', 'ulna'), ('scaphoid', 'scaphoid'), ('lunate', 'lunate'), ('triquetrum', 'triquetral'),
    ('pisiform', 'pisiform'), ('trapezium', 'trapezium'), ('trapezoid', 'trapezoid'), ('capitate', 'capitate'),
    ('hamate', 'hamate'), ('metacarpals', 'metacarpal'), ('phalanges', 'phalanx'), ('femur', 'femur'),
    ('patella', 'patella'), ('tibia', 'tibia'), ('fibula', 'fibula'), ('talus', 'talus'), ('calcaneus', 'calcaneus'),
    ('navicular', 'navicular'), ('cuboid', 'cuboid'), ('cuneiforms', 'cuneiform'), ('metatarsals', 'metatarsal'),
]
CARPALS = {'scaphoid', 'lunate', 'triquetrum', 'pisiform', 'trapezium', 'trapezoid', 'capitate', 'hamate'}
TARSALS = {'talus', 'calcaneus', 'navicular', 'cuboid', 'cuneiforms'}
SKULL = {'frontal', 'parietal', 'temporal', 'occipital', 'sphenoid', 'ethmoid', 'zygomatic', 'maxilla', 'nasal', 'lacrimal', 'vomer'}


def bone_of(mesh):
    return next((code for code, rule in RULES if re.search(rule, mesh)), None)


@njit(cache=False)
def fill(ids, depth, tris, n):
    """Orthographic drawing: the nearest piece at each pixel."""
    h, w = ids.shape
    for t in range(tris.shape[0]):
        ax, ay, az, bx, by, bz, cx, cy, cz = tris[t].ravel()
        area = (bx - ax) * (cy - ay) - (cx - ax) * (by - ay)
        if abs(area) < 1e-9:
            continue
        for y in range(max(0, int(min(ay, by, cy))), min(h - 1, int(max(ay, by, cy)) + 1) + 1):
            for x in range(max(0, int(min(ax, bx, cx))), min(w - 1, int(max(ax, bx, cx)) + 1) + 1):
                u = ((x - ax) * (cy - ay) - (cx - ax) * (y - ay)) / area
                v = ((bx - ax) * (y - ay) - (x - ax) * (by - ay)) / area
                if u < -0.001 or v < -0.001 or u + v > 1.001:
                    continue
                z = az + u * (bz - az) + v * (cz - az)
                if z > depth[y, x]:
                    depth[y, x] = z
                    ids[y, x] = n


def view(names, right, up, px, code_of, crop=None):
    """Each named mesh seen along right x up. Returns { code: [rings] } in pixels, and the picture's size.
    Pieces are drawn one mesh at a time, so two ribs that touch keep the line between them."""
    right, up = np.array(right, float), np.array(up, float)
    right /= np.linalg.norm(right)
    up = up - right * up.dot(right)
    up /= np.linalg.norm(up)
    towards = np.cross(right, up)
    pts = {n: np.stack([MESHES[n] @ right, -(MESHES[n] @ up), MESHES[n] @ towards], -1) for n in names}
    every = np.concatenate([p.reshape(-1, 3) for p in pts.values()])
    lo, hi = every.min(0)[:2], every.max(0)[:2]
    if crop:
        lo, hi = crop(lo, hi)
    k = px / (hi - lo).max()
    size = np.ceil((hi - lo) * k).astype(int) + 5
    ids = np.zeros((size[1], size[0]), np.int32)
    depth = np.full(ids.shape, -1e9)
    for i, n in enumerate(names):
        p = pts[n].copy()
        p[..., :2] = (p[..., :2] - lo) * k + 2
        p[..., 2] *= k
        fill(ids, depth, p, i + 1)
    out = {}
    for i, n in enumerate(names):
        mask = (ids == i + 1).astype(np.uint8)
        if not mask.any():
            continue
        # a pixel or two of smoothing, and no specks
        mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8))
        rings, _ = cv2.findContours(mask, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
        kept = []
        for r in rings:
            if cv2.contourArea(r) < SPECK:
                continue
            q = r[:, 0, :].astype(float)
            q = sum(np.roll(q, j, 0) for j in (-2, -1, 0, 1, 2)) / 5
            q = cv2.approxPolyDP(q.astype(np.float32)[:, None, :], EASE, True)[:, 0, :]
            if len(q) > 2:
                kept.append(q)
        if kept:
            out.setdefault(code_of(n) or '', []).append(kept)
    return out, size


SPECK, EASE = 40, 0.8


class Drawing:
    """A map file: { width, height, other, areas, labels }, as World Geography's maps."""

    def __init__(self, width, height):
        self.width, self.height, self.areas, self.other, self.boxes = width, height, {}, [], []

    def add(self, pieces, k, dx, dy):
        for code, meshes in pieces.items():
            for rings in meshes:
                moved = [r * k + [dx, dy] for r in rings]
                (self.areas.setdefault(code, []) if code else self.other).append(moved)

    @staticmethod
    def path(rings):
        d = ''
        for r in rings:
            q = np.round(r * 10).astype(int)
            steps = np.diff(q, axis=0)
            num = lambda v: re.sub(r'^(-?)0\.', r'\1.', f'{v / 10:g}')
            join = lambda a, b: num(a) + ('' if num(b).startswith('-') else ' ') + num(b)
            d += f'M{join(*q[0])}l' + ' '.join(join(*s) for s in steps if s.any()) + 'z'
        return d

    def save(self, name, about):
        labels = {}
        for code, meshes in self.areas.items():
            # the middle of the biggest piece: the point furthest inside it
            rings = max(meshes, key=lambda m: cv2.contourArea(m[0].astype(np.float32)))
            lo = np.min([r.min(0) for r in rings], 0) - 2
            hi = np.max([r.max(0) for r in rings], 0) + 2
            z = 4
            m = np.zeros((int((hi[1] - lo[1]) * z) + 1, int((hi[0] - lo[0]) * z) + 1), np.uint8)
            cv2.fillPoly(m, [((r - lo) * z).astype(np.int32) for r in rings], 1)
            _, _, _, at = cv2.minMaxLoc(cv2.distanceTransform(m, cv2.DIST_L2, 5))
            labels[code] = [round(at[0] / z + float(lo[0]), 1), round(at[1] / z + float(lo[1]), 1)]
        data = {
            'width': self.width, 'height': self.height, 'insets': self.boxes,
            'other': ''.join(self.path(m) for m in self.other),
            'areas': {c: [self.path(m) for m in ms] for c, ms in self.areas.items()}, 'labels': labels,
        }
        text = f'// {about}\n// Drawn by tools/build-bones.py from BodyParts3D, (c) The Database Center for Life Science, licensed under CC\n// Attribution-Share Alike 2.1 Japan. Shared under the same licence.\nexport const MAP = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n'
        OUT.mkdir(parents=True, exist_ok=True)
        (OUT / f'{name}.js').write_text(text)
        print(name, self.width, self.height, len(text) // 1000, 'KB', sorted(self.areas))


def ring(points, steps=6):
    """A smooth closed line through some points, for the bones drawn by hand."""
    p = np.array(points, float)
    out = []
    for i in range(len(p)):
        a, b, c, d = p[i - 1], p[i], p[(i + 1) % len(p)], p[(i + 2) % len(p)]
        for t in np.linspace(0, 1, steps, endpoint=False):
            out.append(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return np.array(out)


ALL = list(MESHES)


def skeleton():
    def code(n):
        c = bone_of(n)
        if c in SKULL or c in (None, 'hyoid'):
            return None
        return {'atlas': 'vertebrae', 'axis': 'vertebrae'}.get(c, 'carpals' if c in CARPALS else 'tarsals' if c in TARSALS else c)
    pieces, size = view(ALL, [1, 0, 0], [0, 1, 0], 5200, code)
    k = 1000 / size[1]
    m = Drawing(round(size[0] * k) + 24, 1024)
    m.add(pieces, k, 12, 12)
    tail(m)
    m.save('skeleton', 'The skeleton from the front, for Bones of the Body.')


def tail(m):
    # four little bones, tapering, below the sacrum
    x = m.width / 2
    y = max(r[:, 1].max() for piece in m.areas['sacrum'] for r in piece) - 1
    out, w = [], 7.5
    for h in (6, 5, 4.2, 3.6):
        out.append([ring([[x - w, y + .4], [x, y], [x + w, y + .4], [x + w * .72, y + h * .75], [x, y + h], [x - w * .72, y + h * .75]])])
        y += h + .3
        w *= .7
    m.areas['coccyx'] = out


def skull():
    names = [n for n in ALL if bone_of(n) in SKULL | {'mandible', 'hyoid', 'atlas', 'axis'} or 'palatine' in n or 'concha' in n]
    front, fs = view([n for n in names if bone_of(n) not in ('hyoid', 'atlas', 'axis')], [1, 0, 0], [0, 1, 0], 1800, bone_of)
    side, ss = view(names, [0, 0, 1], [0, 1, 0], 2200, bone_of)
    m = Drawing(600, 960)
    k = 400 / fs[1]
    m.add(front, k, 10, 10)
    k = 520 / ss[1]
    m.add(side, k, 50, 430)
    ear(m, 376, 206)
    m.save('skull', 'The skull from the front and the side, and the three bones of the ear, for Bones of the Body.')


def ear(m, x, y):
    # much bigger than life, in a box of their own: the eardrum, then the three bones from left to right
    m.boxes.append([x, y, 218, 218])
    at = lambda pts: [ring(np.array(pts, float) + [x, y])]
    m.other.append(at([[38, 62], [50, 70], [60, 120], [58, 168], [50, 196], [40, 190], [44, 150], [44, 110]]))
    m.areas['malleus'] = [at([[78, 26], [98, 28], [108, 42], [104, 60], [92, 70], [84, 82], [80, 110], [72, 146], [64, 164], [58, 158], [62, 130], [66, 98], [62, 86], [68, 74], [64, 50], [68, 34]])]
    m.areas['incus'] = [at([[112, 38], [130, 36], [146, 44], [168, 50], [186, 58], [184, 66], [166, 68], [150, 74], [142, 92], [138, 118], [138, 136], [148, 142], [146, 150], [132, 148], [126, 132], [126, 104], [122, 80], [108, 66], [112, 54]])]
    # the stirrup, with its hole
    hoop = at([[150, 138], [160, 134], [170, 138], [184, 128], [196, 118], [204, 116], [208, 128], [209, 150], [208, 172], [203, 184], [196, 180], [184, 168], [170, 156], [158, 158], [150, 152]])
    hole = at([[176, 146], [188, 136], [197, 130], [199, 150], [197, 168], [188, 162], [177, 152]])
    m.areas['stapes'] = [[hoop[0], hole[0]]]


def hand():
    names = [n for n in ALL if n.startswith('right-') and (bone_of(n) in CARPALS | {'metacarpals', 'radius', 'ulna'} or 'finger' in n or 'thumb' in n)]
    mid = lambda n: MESHES[n].reshape(-1, 3).mean(0)
    # fingers up, palm towards you: the thumb is on the right
    up = mid('right-middle-finger-proximal-phalanx') + mid('right-middle-finger-middle-phalanx') - 2 * mid('right-capitate')
    across = mid('right-second-metacarpal-bone') - mid('right-fifth-metacarpal-bone')
    across -= up * across.dot(up) / up.dot(up)
    pieces, s = view(names, across, up, 2400, bone_of, crop=lambda lo, hi: (lo, np.array([hi[0], lo[1] + 0.55])))
    k = 1000 / s[1]
    m = Drawing(round(s[0] * k) + 24, 1014)
    m.add(pieces, k, 12, 14)
    m.save('hand', 'A right hand, palm side, for Bones of the Body.')


def foot():
    names = [n for n in ALL if n.startswith('right-') and (bone_of(n) in TARSALS | {'metatarsals'} or 'toe' in n or 'sesamoid' in n)]
    top, ts = view(names, [-1, 0, 0], [0, 0, 1], 2000, bone_of)
    leg = names + ['right-tibia', 'right-fibula']
    side, ss = view(leg, [0, 0, 1], [0, 1, 0], 2000, bone_of, crop=lambda lo, hi: (np.array([lo[0], hi[1] - 0.42]), hi))
    m = Drawing(600, 1000)
    k = 560 / ts[1]
    m.add(top, k, 300 - ts[0] * k / 2, 10)
    k = 560 / ss[0]
    m.add(side, k, 20, 990 - ss[1] * k)
    m.save('foot', 'A right foot from above and from the outside, for Bones of the Body.')


for draw in (skeleton, skull, hand, foot):
    draw()
