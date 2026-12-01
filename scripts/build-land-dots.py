"""Turn Natural Earth land (world-atlas land-110m TopoJSON) into a grid of land points for the globe.

Usage: python -I land_dots.py <land-110m.json> <out.json>
Output: {"step": STEP, "dots": [[lat, lon], ...], "pk": [index, ...]}
"""
import json
import math
import sys

STEP = 2.0  # degrees between dots at the equator

# Rough outline of Pakistan (lat, lon), only used to colour the dots that fall inside it.
PAKISTAN = [
    (36.9, 71.2), (37.0, 74.6), (35.9, 76.2), (34.9, 75.3), (33.0, 74.3), (32.4, 75.0), (31.1, 74.6),
    (30.0, 73.4), (28.4, 70.6), (27.5, 69.6), (26.6, 70.2), (25.7, 70.6), (24.4, 71.0), (24.2, 68.8),
    (23.7, 68.2), (24.8, 66.7), (25.4, 64.6), (25.1, 61.6), (26.3, 62.4), (27.3, 63.3), (28.6, 62.4),
    (29.4, 60.9), (29.9, 62.5), (29.5, 66.3), (31.3, 66.8), (31.9, 69.3), (33.3, 69.8), (34.0, 71.1),
    (35.4, 71.6),
]


def decode(topo):
    sx, sy = topo['transform']['scale']
    tx, ty = topo['transform']['translate']
    arcs = []
    for arc in topo['arcs']:
        x = y = 0
        pts = []
        for dx, dy in arc:
            x += dx
            y += dy
            pts.append((x * sx + tx, y * sy + ty))
        arcs.append(pts)

    def ring(idx):
        out = []
        for i in idx:
            pts = arcs[i] if i >= 0 else list(reversed(arcs[~i]))
            out.extend(pts if not out else pts[1:])
        return out

    rings = []
    for geom in topo['objects']['land']['geometries']:
        polys = geom['arcs'] if geom['type'] == 'MultiPolygon' else [geom['arcs']]
        for poly in polys:
            for r in poly:
                rings.append(ring(r))
    return rings


def inside(lon, lat, rings):
    """Even-odd rule over every ring, so lakes and holes come out as water."""
    hit = False
    for r in rings:
        n = len(r)
        j = n - 1
        for i in range(n):
            xi, yi = r[i]
            xj, yj = r[j]
            if (yi > lat) != (yj > lat) and lon < (xj - xi) * (lat - yi) / (yj - yi) + xi:
                hit = not hit
            j = i
    return hit


def main():
    topo = json.load(open(sys.argv[1], encoding='utf-8'))
    rings = decode(topo)
    pk_ring = [(lon, lat) for lat, lon in PAKISTAN]
    dots, pk = [], []
    lat = -58.0
    while lat <= 82:
        # fewer dots toward the poles so the spacing stays even on the sphere
        n = max(1, int(round(360 / STEP * math.cos(math.radians(lat)))))
        for k in range(n):
            lon = -180 + (k + 0.5) * 360 / n
            if inside(lon, lat, rings):
                if inside(lon, lat, [pk_ring]):
                    pk.append(len(dots))
                dots.append([round(lat, 1), round(lon, 1)])
        lat += STEP
    json.dump({'step': STEP, 'dots': dots, 'pk': pk}, open(sys.argv[2], 'w', encoding='utf-8'), separators=(',', ':'))
    print(len(dots), 'land dots,', len(pk), 'in Pakistan')


main()
