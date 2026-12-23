"""Drawn artwork for directions 01, 03 and 06, written as static SVG files to shared/art/<nn>/.
No text and no data live inside the drawings, so nothing here needs translating or approving as a claim.

  01  one illustrative sport district in axonometric; each challenge fills in the part it is about
  03  tiles built from running-track lanes (the direction's motif)
  06  pictures made of lit cells, the same cells as the 365-day strip
"""
import math, pathlib

C30, S30 = math.cos(math.pi / 6), 0.5
f = lambda v: f"{v:.1f}".rstrip("0").rstrip(".")
def pts(ps): return " ".join(f"{f(x)},{f(y)}" for x, y in ps)
def svg(w, h, body, vb=None): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb or f"0 0 {w} {h}"}" width="{w}" height="{h}">{body}</svg>\n'


# ================================================================ 01 axonometric district
LINE, INK = "#174D39", "#202523"
FACE = dict(top="#FFFFFF", x="#E3E9E5", y="#F1F4F2", ln="#5E7469")
LIT = dict(top="#2C7A5B", x="#103B2B", y="#174D39", ln="#0B2A1F")
K = 10
def P(x, y, z=0): return ((x - y) * C30 * K, (x + y) * S30 * K - z * K)

class Scene:
    def __init__(self, lit=()): self.items, self.lit = [], set(lit)
    def c(self, tag): return LIT if tag in self.lit else FACE
    def add(self, depth, s): self.items.append((depth, s))
    def poly(self, ps, fill, ln, w=1): return f'<polygon points="{pts(ps)}" fill="{fill}" stroke="{ln}" stroke-width="{w}" stroke-linejoin="round"/>'
    def line(self, a, b, ln, w=.8): return f'<path d="M{f(a[0])} {f(a[1])}L{f(b[0])} {f(b[1])}" stroke="{ln}" stroke-width="{w}" fill="none"/>'

    def box(self, x, y, w, d, h, tag, floors=0, bays=0, z=0):
        c = self.c(tag); wl = "#5FA486" if tag in self.lit else "#A9B8B0"
        s = self.poly([P(x+w, y, z), P(x+w, y+d, z), P(x+w, y+d, z+h), P(x+w, y, z+h)], c["x"], c["ln"])
        s += self.poly([P(x, y+d, z), P(x+w, y+d, z), P(x+w, y+d, z+h), P(x, y+d, z+h)], c["y"], c["ln"])
        for i in range(1, floors):
            zz = z + h * i / floors
            s += self.line(P(x, y+d, zz), P(x+w, y+d, zz), wl) + self.line(P(x+w, y+d, zz), P(x+w, y, zz), wl)
        for i in range(1, bays):
            xx = x + w * i / bays
            s += self.line(P(xx, y+d, z), P(xx, y+d, z+h), wl, .6)
        s += self.poly([P(x, y, z+h), P(x+w, y, z+h), P(x+w, y+d, z+h), P(x, y+d, z+h)], c["top"], c["ln"])
        self.add(x + w/2 + y + d/2, s)

    def ring(self, cx, cy, rx, ry, z, n=72, e=2.6):
        out = []
        for i in range(n):
            t = 2 * math.pi * i / n; ct, st = math.cos(t), math.sin(t)
            out.append(P(cx + rx * math.copysign(abs(ct) ** (2/e), ct), cy + ry * math.copysign(abs(st) ** (2/e), st), z))
        return out

    def wall(self, cx, cy, rx, ry, h, c, e, n=72):
        b, t = self.ring(cx, cy, rx, ry, 0, n, e), self.ring(cx, cy, rx, ry, h, n, e); s = ""
        for i in range(n):
            a = 2 * math.pi * (i + .5) / n
            if math.cos(a) + math.sin(a) > -.12:
                j = (i + 1) % n
                s += self.poly([b[i], b[j], t[j], t[i]], c["x"] if math.cos(a) > math.sin(a) else c["y"], c["ln"], .7)
        return s

    def stadium(self, cx, cy, rx, ry, h, tag, uid):
        c = self.c(tag); lit = tag in self.lit
        s = self.wall(cx, cy, rx, ry, h, c, 2.6)
        outer, inner = self.ring(cx, cy, rx, ry, h), self.ring(cx, cy, rx*.72, ry*.68, h)
        s += f'<path d="M{pts(outer)}ZM{pts(inner)}Z" fill="{c["top"]}" fill-rule="evenodd" stroke="{c["ln"]}" stroke-width="1"/>'
        for i in range(0, 72, 3): s += self.line(outer[i], inner[i], "#7DB99E" if lit else "#A9B8B0", .7)
        s += f'<clipPath id="{uid}"><polygon points="{pts(inner)}"/></clipPath><g clip-path="url(#{uid})">'
        for k in range(9):
            q = k / 8; r = 1 - q * .34
            s += self.poly(self.ring(cx, cy, rx*.80*r, ry*.78*r, (h-1.5) * (1-q)), "#F1F4F2" if k % 2 else "#DDE5E0", "#8FA198", .6)
        s += self.pitch(cx - 10, cy - 6.4, 20, 12.8, "#C5D8CD", "#5E7469") + "</g>"
        s += f'<polygon points="{pts(inner)}" fill="none" stroke="{c["ln"]}" stroke-width="1.4"/>'
        self.add(cx + cy, s)

    def pitch(self, x, y, w, d, fill, ln):
        s = self.poly([P(x, y), P(x+w, y), P(x+w, y+d), P(x, y+d)], fill, ln, .9)
        s += self.line(P(x+w/2, y), P(x+w/2, y+d), ln) + f'<polygon points="{pts(self.ring(x+w/2, y+d/2, d*.17, d*.17, 0, 24, 2))}" fill="none" stroke="{ln}" stroke-width=".8"/>'
        for a in (x, x + w * .86): s += self.poly([P(a, y+d*.25), P(a+w*.14, y+d*.25), P(a+w*.14, y+d*.75), P(a, y+d*.75)], "none", ln, .8)
        return s

    def arena(self, cx, cy, r, h, tag):
        c = self.c(tag); s = self.wall(cx, cy, r, r, h, c, 2, 48)
        for k, (q, z) in enumerate([(1, 0), (.82, 1.1), (.6, 1.9), (.34, 2.4)]):
            s += self.poly(self.ring(cx, cy, r*q, r*q, h + z, 48, 2), c["top"], c["ln"], .8)
        self.add(cx + cy, s)

    def tree(self, x, y, tag="tree", r=1.15):
        lit = tag in self.lit; a, b = P(x, y), P(x, y, 1.6); cx, cy = P(x, y, 2.6)
        self.add(x + y, self.line(a, b, LINE if lit else "#8FA198", 1.1) + f'<circle cx="{f(cx)}" cy="{f(cy)}" r="{f(r*K)}" fill="{"#2C7A5B" if lit else "#EDF1EE"}" stroke="{"#0B2A1F" if lit else "#8FA198"}" stroke-width=".9"/>')

    def mast(self, x, y, h, tag):
        c = self.c(tag); lit = tag in self.lit; ln = LINE if lit else "#5E7469"; w = 1.6 if lit else 1; s = ""
        L = lambda z: (P(x - 1.6*(1-z/h), y + 1.6*(1-z/h), z), P(x + 1.6*(1-z/h), y - 1.6*(1-z/h), z))
        n = 8
        for i in range(n):
            a, b = L(h*i/n), L(h*(i+1)/n)
            s += self.line(a[0], b[0], ln, w) + self.line(a[1], b[1], ln, w) + self.line(a[0], b[1], ln, w*.7) + self.line(a[0], a[1], ln, w*.7)
        if lit:
            t = P(x, y, h)
            for r in (22, 42, 62):
                for sgn in (1, -1):
                    d = r * .707
                    s += f'<path d="M{f(t[0]+sgn*d)} {f(t[1]-d)}A{r} {r} 0 0 {1 if sgn>0 else 0} {f(t[0]+sgn*d)} {f(t[1]+d)}" fill="none" stroke="{LINE}" stroke-width="2.2"/>'
        self.add(x + y, s)

    def render(self): return "".join(s for _, s in sorted(self.items, key=lambda i: i[0]))


def district(lit=(), uid="b", net=False, plots=False, banners=False, dims=False):
    S = Scene(lit); on = S.lit; g = ""
    g += S.poly([P(0, 0), P(104, 0), P(104, 76), P(0, 76)], "#F7F9F8", "#8FA198", 1)
    for a, b in (((0, 14.5), (104, 14.5)), ((0, 17.5), (104, 17.5)), ((0, 54.5), (104, 54.5)), ((0, 57.5), (104, 57.5)), ((62, 0), (62, 76)), ((65, 0), (65, 76))):
        g += S.line(P(*a), P(*b), "#BCC8C1", .9)
    if plots:
        for x, y, w, d in ((3, 2, 18, 11), (23, 2, 17, 11), (42, 2, 18, 11), (67, 2, 35, 11), (67, 19.5, 18, 17), (87, 19.5, 15, 17), (67, 38.5, 35, 14.5), (67, 59.5, 17, 14.5), (86, 59.5, 16, 14.5), (43, 59.5, 17, 14.5)):
            g += S.poly([P(x, y), P(x+w, y), P(x+w, y+d), P(x, y+d)], "#B9D6C8", LINE, 2.2)
    for x in (3, 23):
        t = "pitch" in on
        g += S.pitch(x, 60, 17, 12, "#2C7A5B" if t else "#E3EBE6", "#D7EADF" if t else "#8FA198")
    t = "water" in on
    g += f'<polygon points="{pts(S.ring(76, 67, 7.5, 5, 0, 48, 2.2))}" fill="{"#8FC3AC" if t else "#E9EFEC"}" stroke="{LINE if t else "#8FA198"}" stroke-width="1"/>'
    S.box(4, 4, 15, 7.5, 9, "office", 4, 6); S.box(24, 4, 14, 7.5, 13, "office", 6, 6); S.box(43, 4, 15, 7.5, 7, "office", 3, 6)
    S.box(68, 3.5, 14, 8, 5, "media", 2, 5); S.mast(90, 7, 26, "media")
    S.stadium(31, 36, 27, 16.5, 9, "stadium", uid)
    S.arena(76, 28, 8.4, 6, "arena")
    S.box(90, 21, 8, 6, 30, "hotel", 14, 4); S.box(90, 30, 8, 5.5, 17, "hotel", 8, 4)
    for r in range(2):
        for c in range(6): S.box(68 + c*5.6, 40.5 + r*6, 3.9, 3.9, 2.6, "market", 0, 2)
    S.box(44, 61, 13, 8, 6, "academy", 3, 6)
    for r in range(2):
        for c in range(3):
            x, y = 88 + c*4.7, 61 + r*6; q = S.c("solar")
            S.add(x+y+3, S.line(P(x+2, y+4.4), P(x+2, y+4.4, 2), q["ln"], 1.1) + S.poly([P(x, y, 3.4), P(x+4, y, 3.4), P(x+4, y+5, 2), P(x, y+5, 2)], q["top"], q["ln"]) + S.line(P(x+2, y, 3.4), P(x+2, y+5, 2), "#7DB99E" if "solar" in on else "#A9B8B0") + S.line(P(x, y+2.5, 2.7), P(x+4, y+2.5, 2.7), "#7DB99E" if "solar" in on else "#A9B8B0"))
    for x in range(4, 61, 6): S.tree(x, 56)
    for x in range(68, 103, 6): S.tree(x, 56)
    for y in (22, 30, 38, 46): S.tree(63.5, y)
    for x, y in ((3, 20), (7, 51), (56, 20), (57, 51), (69, 38), (86, 38), (99, 38)): S.tree(x, y, r=1.4)
    s = g + S.render()
    if net:
        nodes = [(11, 8, 9), (31, 8, 13), (50, 8, 7), (31, 20, 9.5), (76, 28, 9), (94, 24, 30), (75, 7, 5), (79, 46, 3), (50, 65, 6), (90, 7, 26)]
        for a, b in ((0,1),(1,2),(1,3),(2,6),(6,9),(9,5),(3,4),(4,5),(4,7),(3,8),(8,7),(2,4)):
            p, q = P(*nodes[a]), P(*nodes[b]); m = ((p[0]+q[0])/2, min(p[1], q[1]) - 45)
            s += f'<path d="M{f(p[0])} {f(p[1])}Q{f(m[0])} {f(m[1])} {f(q[0])} {f(q[1])}" fill="none" stroke="{LINE}" stroke-width="2.4"/>'
        for n in nodes:
            p = P(*n); s += f'<circle cx="{f(p[0])}" cy="{f(p[1])}" r="8" fill="#fff" stroke="{LINE}" stroke-width="3.4"/>'
    if banners:
        for i in range(-3, 12):
            t = math.pi * (i + .5) / 9 - .12
            ct, st = math.cos(t), math.sin(t)
            if ct + st < .1: continue
            x = 31 + 27.6 * math.copysign(abs(ct) ** (2/2.6), ct); y = 36 + 17.1 * math.copysign(abs(st) ** (2/2.6), st)
            a, b = P(x, y, 8), P(x, y, 2)
            s += f'<path d="M{f(a[0]-7)} {f(a[1])}h14V{f(b[1])}l-7 -9l-7 9Z" fill="#fff" stroke="#0B2A1F" stroke-width="1"/>'
    return s

VB_FULL = (-672, -330, 1590, 1250)
def vb(cx, cy, w, ratio): # window centred on a ground point
    x, y = P(cx, cy); h = w / ratio; return f"{f(x - w/2)} {f(y - h/2)} {f(w)} {f(h)}"
CH01 = [
 (dict(lit=("office", "market", "hotel", "arena")), (56, 34, 1500)), (dict(net=True), (56, 26, 1360)),
 (dict(lit=("arena",)), (72, 30, 860)), (dict(lit=("market", "academy")), (68, 48, 960)),
 (dict(plots=True), (60, 36, 1500)), (dict(lit=("hotel",)), (80, 20, 900)),
 (dict(lit=("pitch", "academy")), (30, 58, 960)), (dict(lit=("media",)), (72, 0, 940)),
 (dict(lit=("solar", "tree", "water")), (74, 56, 1060)), (dict(lit=("stadium",), banners=True), (32, 36, 960)),
]
def art01():
    out = {f"c{i+1}.svg": svg(960, 540, district(uid=f"c{i}", **kw), vb(*v, 16/9)) for i, (kw, v) in enumerate(CH01)}
    out["district.svg"] = svg(1600, 860, district(lit=("stadium",)), "-690 -270 1620 870")
    out["district.svg"] = svg(1600, 800, district(lit=("office", "market", "hotel", "arena", "media", "academy", "pitch", "solar", "tree")), "-700 -250 1650 1160")
    out["stadium.svg"] = svg(1200, 900, district(lit=("stadium",)), vb(33, 36, 1000, 4/3))
    out["year.svg"] = ruler(LINE, "#AEBBB4", 34, 64)
    return out


# ================================================================ 03 track lanes
G, G2, TE, LI, CA, W = "#102C24", "#1F4A3D", "#E96B35", "#E7FF43", "#131513", "#FFFFFF"
def rect(x, y, w, h, c): return f'<rect x="{f(x)}" y="{f(y)}" width="{f(w)}" height="{f(h)}" fill="{c}"/>'
def circ(x, y, r, c): return f'<circle cx="{f(x)}" cy="{f(y)}" r="{f(r)}" fill="{c}"/>'
def arcs(x, y, r0, r1, n, c, a0=0, a1=360):
    """n concentric lanes between r0 and r1, line and gap equal."""
    step = (r1 - r0) / n; s = ""
    for i in range(n):
        r = r0 + step * (i + .5)
        if a1 - a0 >= 360: s += f'<circle cx="{f(x)}" cy="{f(y)}" r="{f(r)}" fill="none" stroke="{c}" stroke-width="{f(step*.55)}"/>'
        else:
            p = lambda a: (x + r * math.cos(math.radians(a)), y + r * math.sin(math.radians(a)))
            a, b = p(a0), p(a1)
            s += f'<path d="M{f(a[0])} {f(a[1])}A{f(r)} {f(r)} 0 {1 if a1-a0>180 else 0} 1 {f(b[0])} {f(b[1])}" fill="none" stroke="{c}" stroke-width="{f(step*.55)}"/>'
    return s
def lanes(x, y, w, h, n, c, vert=False):
    s = ""
    for i in range(n):
        if vert: st = w / n; s += rect(x + st * (i + .225), y, st * .55, h, c)
        else: st = h / n; s += rect(x, y + st * (i + .225), w, st * .55, c)
    return s
def track(cx, cy, straight, r0, r1, n, cols):
    step = (r1 - r0) / n; s = ""
    for i in range(n):
        r = r0 + step * (i + .5)
        s += f'<rect x="{f(cx-straight/2-r)}" y="{f(cy-r)}" width="{f(straight+2*r)}" height="{f(2*r)}" rx="{f(r)}" fill="none" stroke="{cols[i % len(cols)]}" stroke-width="{f(step*.55)}"/>'
    return s
def wedge(x, y, r, a, c): # quarter disc, a = start angle
    p = lambda t: (x + r * math.cos(math.radians(t)), y + r * math.sin(math.radians(t))); u, v = p(a), p(a + 90)
    return f'<path d="M{f(x)} {f(y)}L{f(u[0])} {f(u[1])}A{f(r)} {f(r)} 0 0 1 {f(v[0])} {f(v[1])}Z" fill="{c}"/>'

def art03():
    t = []
    # 1 a circuit that never stops
    t.append(rect(0,0,300,200,G) + track(150,100,100,22,88,6,[LI,LI,TE]) )
    # 2 linked nodes
    t.append(rect(0,0,300,200,TE) + arcs(75,100,15,75,4,G,180,360) + arcs(225,100,15,75,4,G,0,180) + lanes(0,100,60,100,4,G,True) + lanes(240,0,60,100,4,G,True)
             + circ(75,100,15,LI) + circ(225,100,15,LI) + circ(120,170,15,LI) + circ(180,30,15,LI))
    # 3 stage and crowd
    t.append(rect(0,0,300,200,LI) + arcs(150,200,48,196,8,G,180,360) + f'<path d="M110 200a40 40 0 0 1 80 0Z" fill="{TE}"/>')
    # 4 many people
    s = rect(0,0,300,200,G)
    for r in range(4):
        for c in range(6):
            col = [TE, LI, W][(r + c) % 3]; x, y = 25 + c*50, 25 + r*50
            s += circ(x, y-7, 7, col) + f'<path d="M{x-13} {y+17}a13 13 0 0 1 26 0Z" fill="{col}"/>'
    t.append(s)
    # 5 growing stacks
    s = rect(0,0,300,200,"#E3EAE6")
    for i, h in enumerate((1,2,3,4,5)):
        for k in range(h): s += f'<rect x="{12+i*57}" y="{164-k*36}" width="48" height="26" rx="13" fill="{TE if k==h-1 else G}"/>'
    t.append(s)
    # 6 doorways
    s = rect(0,0,300,200,TE)
    for i in range(3):
        x = 50 + i*100
        s += f'<g>{arcs(x,92,12,46,3,G,180,360)}{lanes(x-46,92,34,108,3,G,True)}{lanes(x+12,92,34,108,3,G,True)}</g>' + f'<path d="M{x-11} 200V92a11 11 0 0 1 22 0V200Z" fill="{LI}"/>'
    t.append(s)
    # 7 bend into the straight
    t.append(rect(0,0,300,200,G) + arcs(0,200,30,180,6,TE,270,360) + circ(236,64,44,LI) + circ(236,64,20,G) + circ(24,176,14,W))
    # 8 signal
    t.append(rect(0,0,300,200,LI) + arcs(0,200,50,350,10,CA,270,360) + wedge(0,200,42,270,TE))
    # 9 sun over water
    t.append(rect(0,0,300,200,G2) + f'<path d="M70 112a80 80 0 0 1 160 0Z" fill="{TE}"/>' + arcs(150,112,88,106,1,LI,180,360) + lanes(0,118,300,82,5,LI))
    # 10 pennants
    s = rect(0,0,300,200,"#E3EAE6") + rect(0,0,300,14,G)
    for i in range(5):
        x = i*60; c = [TE, G, LI, G, TE][i]
        s += f'<path d="M{x+6} 14h48v120l-24 34l-24 -34Z" fill="{c}"/>' + (arcs(x+30,62,4,20,2,W if c != LI else G))
    t.append(s)
    out = {f"c{i+1}.svg": svg(600, 400, b, "0 0 300 200") for i, b in enumerate(t)}
    # hero / head / closing backdrop: a very large bend cropped by the frame
    out["bend.svg"] = svg(1600, 1000, arcs(1600, 1000, 330, 1290, 12, G2, 180, 270))
    out["oval.svg"] = svg(1600, 900, track(800, 450, 700, 170, 440, 8, [G2]))
    out["finish.svg"] = svg(1600, 520, rect(0,0,1600,520,TE) + lanes(0,0,1600,520,8,"#D95B27"))
    return out


# ================================================================ 06 lit cells
CELLS = [
"""
........................
..####################..
.#....................#.
.#..####..####..#####.#.
.#.....#..#.....#.....#.
.#...###..####..####..#.
.#.....#..#..#......#.#.
.#..####..####..####..#.
.#....................#.
..####################..
........................
""","""
.......#..#..#..#.......
.......#..#..#..#.......
.....##############.....
...###............###...
.....#..########..#.....
...###..#......#..###...
.....#..#......#..#.....
...###..########..###...
.....#............#.....
.....##############.....
.......#..#..#..#.......
""","""
........................
..#....#....##....#....#
..##...##...##...##...##
...##...##..##..##...##.
....##...##.##.##...##..
.....###..######..###...
.......############.....
........................
..####################..
..#.##.##.##.##.##.##.#.
..####################..
""","""
........................
...###.....###.....###..
...###.....###.....###..
...###.....###.....###..
........................
.#######.#######.#######
.#######.#######.#######
.#######.#######.#######
........................
########################
........................
""","""
........................
.....................##.
.....................##.
................##...##.
................##...##.
...........##...##...##.
...........##...##...##.
......##...##...##...##.
.##...##...##...##...##.
.##...##...##...##...##.
########################
""","""
........................
.......########.........
.......#.##.#.#.........
.......########.........
.......#.#.##.#..#####..
.......########..#.#.#..
.......##.#.#.#..#####..
.......########..#.#.#..
.......#.##.#.#..#####..
.......###..###..##.##..
########################
""","""
...............#......#.
...............########.
...............########.
................######..
.........##......####...
.........##.......##....
.....##..##......####...
.....##..##....########.
.##..##..##....########.
.##..##..##....########.
########################
""","""
........................
....#......##......#....
...#...#...##...#...#...
...#..#....##....#..#...
...#..#....##....#..#...
...#...#...##...#...#...
....#......##......#....
..........####..........
.........##..##.........
........##....##........
########################
""","""
...........##...........
......#....##....#......
.......#........#.......
..........####..........
.........######.........
....###..######..###....
.........######.........
........................
..##....##....##....##..
.####..####..####..####.
##..####..####..####..##
""","""
..####################..
..#..................#..
..#........##........#..
..#.....########.....#..
..#......######......#..
..#.....##....##.....#..
..#..................#..
..####################..
......##........##......
......##........##......
########################
"""]
def cellpic(txt, off="#1C4A31", on="#FFC83D", cw=20, ch=30, gap=4):
    rows = [r for r in txt.strip("\n").split("\n")]; rows = ["." * 24] + rows + ["." * 24]; s = ""
    for y, r in enumerate(rows):
        r = r.ljust(24, ".")[:24]
        for x, c in enumerate(r):
            s += f'<rect x="{x*(cw+gap)}" y="{y*(ch+gap)}" width="{cw}" height="{ch}" rx="2" fill="{on if c == "#" else off}"/>'
    w, h = 24*(cw+gap)-gap, len(rows)*(ch+gap)-gap; m = 24
    return svg(w+2*m, h+2*m, f'<rect x="{-m}" y="{-m}" width="{w+2*m}" height="{h+2*m}" fill="#12301F"/>' + s, f"{-m} {-m} {w+2*m} {h+2*m}")
def art06(): return {f"c{i+1}.svg": cellpic(t) for i, t in enumerate(CELLS)}


def ruler(on, off, h, hon, w=3.64, tw=1.6, ton=2.6):
    W_ = 365 * w; s = ""
    for i in range(365):
        k = i < 25; hh = hon if k else h
        s += f'<rect x="{f(i*w)}" y="{f(hon-hh)}" width="{ton if k else tw}" height="{hh}" fill="{on if k else off}"/>'
    return svg(f(W_), hon, s)

def write(root):
    for d, fn in (("01", art01), ("02", lambda: {"year.svg": ruler("#D4FA38", "#4A4A47", 72, 72, tw=2.2)}), ("03", art03), ("06", art06)):
        o = pathlib.Path(root) / d; o.mkdir(parents=True, exist_ok=True)
        for n, s in fn().items(): (o / n).write_text(s)

if __name__ == "__main__":
    write(pathlib.Path(__file__).resolve().parent.parent / "shared/art")
