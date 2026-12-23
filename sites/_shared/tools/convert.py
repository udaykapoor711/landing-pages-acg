#!/usr/bin/env python3
"""Convert one built HTML mockup direction (mockups/0X-*/) into its Next.js site (sites/0X-*/).

Same pages, same sections, same markup and CSS as the mockup. What changes:
  - links become locale routes (/en/prize ...), photos become next/image (local files),
  - the prototype's site-state switches (data-open-only, data-chair-only, ...) become
    server-side conditions on getSiteState(), and the countdown, timeline and
    finalist highlights are computed on the server,
  - site.js behaviour becomes small client components (menu, cookie banner,
    bio dialog, challenge jump, 6-step entry form).

Usage: python3 convert.py <mockups_dir> <site_dir> <slug>
"""
import html, json, re, shutil, subprocess, sys
from html.parser import HTMLParser
from pathlib import Path

MOCK, SITE, SLUG = Path(sys.argv[1]).resolve(), Path(sys.argv[2]).resolve(), sys.argv[3]
SRC = MOCK / SLUG
SHARED = Path(__file__).resolve().parent.parent
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

PAGES = [("prize", "The Prize"), ("challenges", "Challenges"), ("prizes", "Prizes"), ("enter", "How to Enter"),
         ("dates", "Key Dates"), ("jury", "Jury"), ("faq", "FAQ"), ("about", "About"), ("rules", "Official Rules"),
         ("privacy", "Privacy Policy"), ("contact", "Contact"), ("submit", "Submit"), ("finalists", "Finalists"),
         ("winner", "Winner")]

PHOTO_IDS = {"photo-1780445392447-1d3649d042b4": "A", "photo-1780445392443-e9ef6d7e1dac": "B",
             "photo-1708674286294-d0b434becea3": "C", "photo-1761342611712-e3e2e790f787": "D",
             "photo-1648708511872-5426c0f29c27": "E", "photo-1574907060871-4555aa8aca75": "F",
             "photo-1569706971306-de5d78f6418e": "H", "photo-1593717191400-84f38ee95485": "I"}

FONTS = {  # family in the mockup CSS -> (next/font import, options, css variable)
    "Manrope": ("Manrope", '{ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-manrope" }', "--font-manrope"),
    "Inter": ("Inter", '{ subsets: ["latin"], variable: "--font-inter" }', "--font-inter"),
    "Barlow Condensed": ("Barlow_Condensed", '{ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-barlow" }', "--font-barlow"),
    "Archivo": ("Archivo", '{ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" }', "--font-archivo"),
}

GATES = {"data-open-only": "s.isOpen", "data-closed-only": "!s.isOpen", "data-chair-only": "s.chairPublished",
         "data-prechair-only": "!s.chairPublished", "data-members-post": "s.juryPublished",
         "data-members-pre": "!s.juryPublished", "data-post-finalists": "s.finalistsPublished",
         "data-pre-finalists": "!s.finalistsPublished", "data-post-winner": "s.winnerPublished",
         "data-pre-winner": "!s.winnerPublished"}

VOID = {"br", "img", "input", "hr", "meta", "link", "source", "wbr", "col"}
NO_TEXT = {"ul", "ol", "table", "thead", "tbody", "tfoot", "tr", "select", "dl", "colgroup", "optgroup"}
ATTR = {"class": "className", "for": "htmlFor", "tabindex": "tabIndex", "colspan": "colSpan", "rowspan": "rowSpan",
        "maxlength": "maxLength", "readonly": "readOnly", "autocomplete": "autoComplete", "datetime": "dateTime",
        "crossorigin": "crossOrigin", "srcset": "srcSet", "fetchpriority": "fetchPriority", "enterkeyhint": "enterKeyHint"}
BOOL = {"hidden", "disabled", "open", "required", "multiple", "novalidate", "autofocus"}


# ------------------------------------------------------------------ parse
class Node:
    def __init__(self, tag, attrs, parent=None):
        self.tag, self.attrs, self.parent, self.kids = tag, dict(attrs), parent, []

class P(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("#root", []); self.cur = self.root
    def handle_starttag(self, tag, attrs):
        n = Node(tag, attrs, self.cur); self.cur.kids.append(n)
        if tag not in VOID: self.cur = n
    def handle_startendtag(self, tag, attrs):
        self.cur.kids.append(Node(tag, attrs, self.cur))
    def handle_endtag(self, tag):
        c = self.cur
        while c is not self.root and c.tag != tag: c = c.parent
        if c is not self.root: self.cur = c.parent
    def handle_data(self, d):
        self.cur.kids.append(d)

def parse(fragment):
    p = P(); p.feed(fragment); p.close(); return p.root


# ------------------------------------------------------------------ emit
class Emitter:
    def __init__(self, mode):
        self.mode = mode          # "page" | "header" | "footer"
        self.uses = set()

    def js(self, s): return json.dumps(s, ensure_ascii=False)

    def text(self, t, parent_tag):
        t = re.sub(r"\s+", " ", t)
        if t == " ":
            return None if parent_tag in NO_TEXT else '{" "}'
        if t == "": return None
        if re.search(r"[{}<>\"'`&]", t) or t[0] == " " or t[-1] == " ":
            return "{" + self.js(t) + "}"
        return t

    def href(self, h):
        """Returns a JSX expression string for an href, and whether to use <Link>."""
        if not h or h.startswith(("http", "mailto:", "tel:")) or h == "#" or h.startswith("#"):
            return self.js(h or "#"), False
        if h.startswith("../"): return self.js("#"), False
        m = re.match(r"([a-z]+)\.html(.*)$", h)
        if not m: return self.js(h), False
        page, rest = m.groups()
        path = "/" if page == "index" else f"/{page}"
        if rest and path == "/": return "{L(" + self.js("/") + ") + " + self.js(rest) + "}", True
        return "{L(" + self.js(path + rest if path != "/" else "/") + ")}", True

    def style(self, s):
        out = []
        for decl in [d for d in s.split(";") if d.strip()]:
            if ":" not in decl: continue
            k, v = decl.split(":", 1); k, v = k.strip(), v.strip()
            key = self.js(k) if k.startswith("--") else re.sub(r"-([a-z])", lambda m: m.group(1).upper(), k)
            out.append(f"{key}: {self.js(v)}")
        cast = " as React.CSSProperties" if "--" in s else ""  # custom properties are not in the CSS types
        return "{{ " + ", ".join(out) + " }" + cast + "}"

    def attrs(self, n, skip=()):
        parts = []
        for k, v in n.attrs.items():
            if k in skip or k in GATES or k in ("data-cta", "data-days", "data-days-text", "data-tl", "data-i",
                                                 "data-fin", "data-bio", "data-jump", "data-x-form", "data-cookie-open"):
                continue
            if k == "style": parts.append(f"style={self.style(v or '')}"); continue
            if k == "href":
                e, _ = self.href(v); parts.append(f"href={e}" if e.startswith("{") else f"href={e}"); continue
            name = ATTR.get(k, k)
            if k in BOOL and (v is None or v == "" or v == k): parts.append(name); continue
            if v is None: parts.append(name); continue
            parts.append(f"{name}={self.js(v)}")
        return parts

    def open_tag(self, tag, parts):
        return f"<{tag}{(' ' + ' '.join(parts)) if parts else ''}"

    def node(self, n, d, ctx):
        """Emit one node as a list of JSX lines. ctx carries data-i / data-tl context."""
        if isinstance(n, str):
            t = self.text(n, ctx.get("parent_tag"))
            return [t] if t else []
        a = n.attrs; cls = a.get("class", "")
        # drop anything the prototype injected that is not part of the site
        if cls and re.search(r"\b(x-proto|x-fr-note|x-cookie|x-drawer|badge)\b", cls): return []
        if n.tag in ("script", "style", "template", "dialog"): return []

        # site-state gates
        gate = next((GATES[k] for k in a if k in GATES), None)
        if gate:
            n2 = Node(n.tag, {k: v for k, v in a.items() if k not in GATES and k != "hidden"}, n.parent); n2.kids = n.kids
            inner = self.node(n2, d + 1, ctx)
            return ["{" + gate + " && ("] + inner + [")}"]

        # photos
        if n.tag == "img" and "unsplash.com" in a.get("src", ""):
            return [self.image(n)]
        if n.tag == "img" and a.get("src", "").startswith("../shared/art/"):
            return [self.art(n)]
        st = a.get("style", "")
        if "background-image" in st and "unsplash.com" in st:
            return self.bg_image(n, d, ctx)

        kids_ctx = dict(ctx, parent_tag=n.tag)
        if "data-tl" in a: kids_ctx["tl"] = True
        tag = n.tag; parts = []; children = None

        if tag == "li" and ctx.get("tl") and "data-i" in a:
            i = int(a["data-i"]); kids_ctx["tl_i"] = i
            base = cls
            parts = [f"className={{{self.js(base)} + tl({i}, s).cls}}"] + self.attrs(n, skip=("class",))
            self.uses.add("tl")
        elif ctx.get("tl_i") is not None and re.search(r"\bx-st\b", cls):
            i = ctx["tl_i"]; p = self.attrs(n, skip=("hidden",))
            return [f"{{tl({i}, s).status && ({self.open_tag(tag, p)}>{{tl({i}, s).status}}</{tag}>)}}"]
        elif "data-fin" in a:
            i = int(a["data-fin"])
            parts = [f"className={{{self.js(cls)} + (s.top3Published && {i} < 3 ? \" top\" : \"\")}}"] + self.attrs(n, skip=("class",))
        elif "data-bio" in a:
            self.uses.add("BioButton")
            parts = [f"who={self.js(a['data-bio'])}"] + self.attrs(n, skip=("type",))
            tag = "BioButton"
        elif tag == "select" and "data-jump" in a:
            self.uses.add("JumpSelect"); tag = "JumpSelect"; parts = self.attrs(n, skip=("class",))
        elif "data-x-form" in a:
            self.uses.add("EntryForm")
            return [self.open_tag("div", self.attrs(n)) + ">", "<EntryForm lang={lang} />", "</div>"]
        elif "data-cookie-open" in a:
            self.uses.add("CookieLink")
            parts = self.attrs(n, skip=("href", "type")) + (["button"] if tag == "button" else []); tag = "CookieLink"
        elif tag == "a" and "data-cta" in a:
            self.uses.add("Link")
            parts = [f"className={{{self.js(cls)} + (cta.tbc ? \" tbc\" : \"\")}}", "href={L(cta.href)}"] + self.attrs(n, skip=("class", "href"))
            return [self.open_tag("Link", parts) + ">{cta.label}</Link>"]
        elif "data-days" in a or "data-days-text" in a:
            parts = self.attrs(n)
            return [self.open_tag(tag, parts) + ">{days}</" + tag + ">"]
        elif self.mode == "header" and tag in ("a", "button") and self.is_lang(n):
            return [self.lang_switch(n)]
        elif self.mode == "header" and tag == "button" and re.search(r"\bmenu(-btn)?\b", cls):
            parts = self.attrs(n, skip=("aria-expanded", "aria-controls")) + [
                'aria-expanded={menu}', 'aria-controls="x-drawer"', "onClick={() => setMenu((m) => !m)}"]
        elif tag == "a":
            e, link = self.href(a.get("href", "#"))
            parts = self.attrs(n, skip=("aria-current",))
            if self.mode == "header" and link and self.in_nav(n):
                parts.append(f"aria-current={{cur({e[1:-1]})}}")
            if link: tag = "Link"; self.uses.add("Link")
        else:
            parts = self.attrs(n)
            if tag == "input" and "value" in a:
                parts = [p if not p.startswith("value=") else "defaultValue" + p[5:] for p in parts]
            if tag == "option" and "selected" in a:
                parts = [p for p in parts if p != "selected"]

        if n.tag in VOID:
            return [self.open_tag(tag, parts) + " />"]
        kid_lines = []
        for k in n.kids: kid_lines += self.node(k, d + 1, kids_ctx)
        o = self.open_tag(tag, parts) + ">"
        if not kid_lines: return [o + f"</{tag}>"]
        flat = all(not l.startswith("<") or len(l) < 60 for l in kid_lines) and sum(len(l) for l in kid_lines) < 110 \
            and all("\n" not in l for l in kid_lines) and not any(l.startswith("{") and l.endswith("(") for l in kid_lines)
        if flat: return [o + "".join(kid_lines) + f"</{tag}>"]
        return [o] + ["  " + l for l in kid_lines] + [f"</{tag}>"]

    def is_lang(self, n):
        t = re.sub(r"\s+", " ", "".join(k for k in n.kids if isinstance(k, str))).strip()
        return "data-lang" in n.attrs or t in ("FR", "EN", "Français", "English")
    def lang_switch(self, n):
        t = re.sub(r"\s+", " ", "".join(k for k in n.kids if isinstance(k, str))).strip()
        target = n.attrs.get("data-lang") or ("fr" if t in ("FR", "Français") else "en")
        parts = [p for p in self.attrs(n, skip=("href", "aria-pressed", "data-lang")) ]
        if n.tag == "button":
            parts += [f"aria-pressed={{lang === {self.js(target)}}}", f"onClick={{() => router.push(swap({self.js(target)}))}}"]
            return self.open_tag("button", parts) + f">{t}</button>"
        self.uses.add("Link")
        return self.open_tag("Link", parts + [f"href={{swap({self.js(target)})}}"]) + f">{t}</Link>"
    def in_nav(self, n):
        p = n.parent
        while p is not None:
            if p.tag == "nav": return True
            p = p.parent
        return False

    def image(self, n, fill=False):
        a = n.attrs; key = PHOTO_IDS[re.search(r"(photo-[\w-]+)\?", a["src"]).group(1)]
        self.uses.add("Image")
        cls = a.get("class", "")
        fill = fill or bool(re.search(r"\bfill\b", cls))
        hero = self.hero_left > 0; self.hero_left -= 1
        parts = [f"src={{PHOTOS.{key}.src}}", f"alt={self.js(a.get('alt', ''))}"]
        if cls and cls != "fill": parts.append(f"className={self.js(cls)}")
        if a.get("style"): parts.append(f"style={self.style(a['style'])}")
        if fill: parts += ['fill', 'sizes="100vw"']
        else: parts.append(f'sizes={self.js(self.sizes(n))}')
        parts.append('placeholder="blur"')
        if hero: parts += ['loading="eager"', 'fetchPriority="high"']
        return self.open_tag("Image", parts) + " />"

    def art(self, n):
        """Drawn SVG artwork (mockups/_build/art.py): served as is from public/art."""
        a = n.attrs; rel = a["src"].removeprefix("../shared/art/"); self.uses.add("Art")
        w, h = re.search(r'width="([\d.]+)" height="([\d.]+)"', (MOCK / "shared/art" / rel).read_text()[:300]).groups()
        return self.open_tag("Image", [f'src="/art/{rel}"', f"alt={self.js(a.get('alt') or '')}", f"className={self.js(a.get('class', 'art').strip())}",
                                       f"width={{{round(float(w))}}}", f"height={{{round(float(h))}}}", "unoptimized"]) + " />"

    def sizes(self, n):
        p, chain = n.parent, ""
        while p is not None:
            chain += " " + p.attrs.get("class", "") if isinstance(p, Node) else ""
            p = p.parent
        if re.search(r"pano|wide|s-wide|c-wide|w-fig|a-chplate|home-fig|r-fig", chain): return "(max-width: 900px) 100vw, 1200px"
        return "(max-width: 900px) 100vw, 50vw"

    def bg_image(self, n, d, ctx):
        a = dict(n.attrs); st = a.pop("style")
        url = re.search(r"url\(([^)]+)\)", st).group(1)
        rest = re.sub(r"background-image:\s*url\([^)]+\);?", "", st).strip()
        if rest: a["style"] = rest
        n2 = Node(n.tag, a, n.parent); n2.kids = n.kids
        img = Node("img", {"src": url, "alt": "", "class": "fill"}, n2)
        n2.kids = [img] + n.kids
        return self.node(n2, d, ctx)

    def render(self, root, hero_images=1):
        self.hero_left = hero_images
        lines = []
        for k in root.kids: lines += self.node(k, 0, {"parent_tag": "#root"})
        return lines


# ------------------------------------------------------------------ helpers
def grab(pat, s, flags=re.S):
    m = re.search(pat, s, flags); return m.group(0) if m else ""

def dump_dom(path):
    """Home pages render their challenge index with inline JS; take the rendered DOM."""
    out = subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--virtual-time-budget=3000", "--dump-dom",
                          f"file://{path}"], capture_output=True, text=True, timeout=120)
    return out.stdout

def indent(lines, n):
    return "\n".join((" " * n + l) if l else l for l in lines)

def imports(uses, extra=()):
    out = []
    if "Link" in uses: out.append('import Link from "next/link";')
    if uses & {"Image", "Art"}: out.append('import Image from "next/image";')
    if "Image" in uses: out.append('import { PHOTOS } from "@/mock/photos";')
    inter = sorted(u for u in uses if u in ("BioButton", "JumpSelect", "CookieLink"))
    if inter: out.append(f'import {{ {", ".join(inter)} }} from "@/mock/Interactive";')
    if "EntryForm" in uses: out.append('import { EntryForm } from "@/mock/EntryForm";')
    return out + list(extra)


def write_page(path, title, body_lines, uses, comp):
    path.parent.mkdir(parents=True, exist_ok=True)
    need_tl = "tl" in uses
    imp = imports(uses, [f'import {{ pageCtx{", tl" if need_tl else ""} }} from "@/mock/state";'])
    meta = f'\nexport const metadata: Metadata = {{ title: {json.dumps(title)} }};\n' if title else ""
    src = "\n".join(['import type { Metadata } from "next";'] + imp) + "\n" + meta + f"""
export default async function {comp}() {{
  const {{ lang, s, cta, L }} = await pageCtx();
  const days = s.daysToDeadline;
  return (
    <>
{indent(body_lines, 6)}
    </>
  );
}}
"""
    if not title: src = src.replace('import type { Metadata } from "next";\n', "")
    path.write_text(src)


# ------------------------------------------------------------------ main
def main():
    built = {p: (SRC / f"{p}.html").read_text() for p, _ in PAGES}
    index = dump_dom(SRC / "index.html")
    assert "<main" in index, "dump-dom failed"
    app = SITE / "src/app/[lang]"

    # pages
    for slug, title in PAGES:
        s = built[slug]
        main = grab(r"<main.*?</main>", s)
        e = Emitter("page"); lines = e.render(parse(main))
        write_page(app / slug / "page.tsx", title, lines, e.uses, slug.capitalize() + "Page")

    # home: main gets x-home (the mockup put it on <body>); 06 has its closing band after </main>
    hm = grab(r"<main.*?</main>", index)
    hm = re.sub(r"^<main([^>]*)>", lambda m: '<main' + (m.group(1) if 'class=' in m.group(1) else m.group(1) + ' class=""') + ">", hm)
    hm = re.sub(r'^<main([^>]*)class="([^"]*)"', r'<main\1class="x-home \2"', hm).replace('class="x-home "', 'class="x-home"')
    after = index.split("</main>", 1)[1]
    closing = grab(r'<section class="closing" id="closing">.*?</section>', after)
    e = Emitter("page"); lines = e.render(parse(hm + closing))
    write_page(app / "page.tsx", None, lines, e.uses, "HomePage")

    # header (client: active link, menu, language switch, 05 solid-on-scroll)
    hdr = grab(r"<header.*?</header>(\s*<div class=\"motif\"[^>]*></div>)?", built["prize"])
    hdr = re.sub(r'\saria-current="page"', "", hdr)
    e = Emitter("header"); lines = e.render(parse(hdr), hero_images=0)
    # the header root element gets the scroll class for 05
    solid = SLUG.startswith("05")
    if solid:
        lines[0] = lines[0].replace('<header id="hdr"', '<header id="hdr" className={solid ? "solid" : undefined}', 1)
    drawer = """<nav className={menu ? "x-drawer open" : "x-drawer"} id="x-drawer" aria-label="Mobile">
  {NAV.map(([label, path]) => (
    <Link key={label} href={L(path)} aria-current={label !== "Log in" ? cur(L(path)) : undefined} onClick={() => setMenu(false)}>
      {label}
    </Link>
  ))}
  <Link href={swap(lang === "fr" ? "en" : "fr")} lang={lang === "fr" ? "en" : "fr"}>
    {lang === "fr" ? "English" : "Français"}
  </Link>
</nav>""".split("\n")
    # put the drawer inside <header>
    hi = max(i for i, l in enumerate(lines) if l.strip() == "</header>")
    lines = lines[:hi] + ["  " + l for l in drawer] + lines[hi:]
    e.uses.add("Link")
    (SITE / "src/mock").mkdir(parents=True, exist_ok=True)
    (SITE / "src/mock/Header.tsx").write_text("\n".join([
        '"use client";', "", *imports(e.uses),
        'import { usePathname, useRouter } from "next/navigation";',
        'import type { SiteState } from "@/lib/lifecycle";',
        f'import {{ useState{", useEffect" if solid else ""} }} from "react";', "",
        "const NAV: [string, string][] = [",
        '  ["The Prize", "/prize"], ["Challenges", "/challenges"], ["Prizes", "/prizes"], ["How to Enter", "/enter"],',
        '  ["Jury", "/jury"], ["FAQ", "/faq"], ["Log in", "/submit"],', "];", "",
        "export function Header({ lang, cta, days, s }: { lang: string; cta: { label: string; href: string; tbc?: boolean }; days: number; s: SiteState }) {",
        "  const pathname = usePathname();", "  const router = useRouter();",
        "  const [menu, setMenu] = useState(false);",
        *(["  const [solid, setSolid] = useState(false);",
           "  useEffect(() => {",
           "    const on = () => setSolid(scrollY > 40);",
           "    on();",
           '    addEventListener("scroll", on, { passive: true });',
           '    return () => removeEventListener("scroll", on);',
           "  }, []);"] if solid else []),
        "  const L = (p: string) => (p === \"/\" ? `/${lang}` : `/${lang}${p}`);",
        '  const cur = (href: string) => (pathname === href ? "page" : undefined);',
        "  const swap = (to: string) => pathname.replace(/^\\/(en|fr)(?=\\/|$)/, `/${to}`);",
        "  void days; void router; void s;",
        "  return (", "    <>", indent(lines, 6), "    </>", "  );", "}", ""]))

    # footer
    ftr = grab(r"<footer.*?</footer>", built["prize"])
    e = Emitter("footer"); lines = e.render(parse(ftr), hero_images=0)
    (SITE / "src/mock/Footer.tsx").write_text("\n".join([*imports(e.uses), "",
        "export function Footer({ lang }: { lang: string }) {",
        "  const L = (p: string) => (p === \"/\" ? `/${lang}` : `/${lang}${p}`);", "  void L;",
        "  return (", indent(lines, 4), "  );", "}", ""]))

    # css: theme, shared components, bridge, bespoke inner pages
    css = []
    for f in [SRC / "theme.css", MOCK / "shared/components.css", SRC / "bridge.css", SRC / "pages.css"]:
        if f.exists(): css.append(f"/* ---- {f.name} (from mockups/{f.parent.name}) ---- */\n" + f.read_text())
    css = "\n".join(css)
    used_fonts = [k for k in FONTS if re.search(rf"'{k}'", css)]
    for k in used_fonts: css = css.replace(f"'{k}'", f"var({FONTS[k][2]})")
    css = css.replace("body.x-home", "body:has(.x-home)").replace("body:not(.x-home)", "body:not(:has(.x-home))")
    head = ("/* Generated from the HTML mockup by sites/_shared/tools/convert.py. Edit the mockup, then reconvert.\n"
            "   Global fixes for next/image and the Next.js shell: */\n"
            "img{max-width:100%;height:auto}\n"
            "[hidden]{display:none!important}\n"
            ".x-drawer:not(.open){display:none}\n\n")
    (SITE / "src/app/globals.css").write_text(head + css)

    # layout
    font_imports = ", ".join(FONTS[k][0] for k in used_fonts)
    font_decl = "\n".join(f"const f{i} = {FONTS[k][0]}({FONTS[k][1]});" for i, k in enumerate(used_fonts))
    font_cls = " ".join("${f%d.variable}" % i for i in range(len(used_fonts)))
    (app / "layout.tsx").write_text(f'''import type {{ Metadata }} from "next";
import {{ {font_imports} }} from "next/font/google";
import {{ Header }} from "@/mock/Header";
import {{ Footer }} from "@/mock/Footer";
import {{ CookieBanner }} from "@/mock/Interactive";
import {{ getLocale, LOCALES }} from "@/lib/i18n";
import {{ ctaFor, getSiteState }} from "@/lib/lifecycle";
import "../globals.css";

{font_decl}

const PRIZE = "Africa Sport Infrastructure Innovation Prize";

export const metadata: Metadata = {{
  title: {{ default: PRIZE, template: `%s | ${{PRIZE}}` }},
  description:
    "A global competition inviting the world's boldest thinkers to solve 10 challenges facing sport and entertainment districts across Africa.",
}};

export async function generateStaticParams() {{
  return LOCALES.map((lang) => ({{ lang }}));
}}

export default async function RootLayout({{ children }}: LayoutProps<"/[lang]">) {{
  const lang = await getLocale();
  const s = await getSiteState();
  return (
    <html lang={{lang}} className={{`{font_cls}`}}>
      <body className={{lang === "fr" ? "x-fr" : undefined}}>
        <div className="x-fr-note" role="status">
          Version française — traduction fournie par ACG <span className="x-tag">FR copy TBC</span>, showing English copy
        </div>
        <Header lang={{lang}} cta={{ctaFor(s)}} days={{s.daysToDeadline}} s={{s}} />
        {{children}}
        <Footer lang={{lang}} />
        <CookieBanner />
      </body>
    </html>
  );
}}
''')

    # shared runtime + photos
    for f in (SHARED / "mock").iterdir(): shutil.copy(f, SITE / "src/mock" / f.name)
    ph = SITE / "public/images/photos"; ph.mkdir(parents=True, exist_ok=True)
    for f in (SHARED / "photos").glob("*.jpg"): shutil.copy(f, ph / f.name)
    src_art = MOCK / "shared/art" / SLUG[:2]
    if src_art.exists(): shutil.copytree(src_art, SITE / "public/art" / SLUG[:2], dirs_exist_ok=True)
    print("converted", SLUG)

main()
