"""Self-hosted animated SVG assets for the profile README (no third-party image services).
Everything is generated from public data, so new repos/stats show up on every Action run."""
import json, pathlib, re, urllib.request, datetime
from xml.sax.saxutils import escape as esc

BG, PANEL, LINE = "#070b12", "#0b1220", "#24365e"
CY, OR, GR = "#38bdf8", "#ff7a1a", "#38f9d7"
MONO = "font-family=\"ui-monospace,SFMono-Regular,Menlo,Consolas,monospace\""
SANS = "font-family=\"-apple-system,Segoe UI,Helvetica,Arial,sans-serif\""
LANGCOL = {"Python": "#3776ab", "JavaScript": "#f7df1e", "CSS": "#a78bfa", "HTML": "#e44d26", "Java": "#d9822b", "Jupyter Notebook": "#f37626",
           "C": "#8fa0c4", "C++": "#00599c", "Assembly": "#9a7b2f", "Shell": "#4eaa25", "TypeScript": "#3178c6"}

def W(path, s):
    p = pathlib.Path(path); p.parent.mkdir(parents=True, exist_ok=True); p.write_text(s, encoding="utf-8")

def svg(w, h, body, defs=""):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img">{"<defs>"+defs+"</defs>" if defs else ""}{body}</svg>'

# ---------------- banner ----------------
def banner(name, role_lines, tag):
    w, h = 1000, 320
    traces = ["M0 250H140V210H300V250H420", "M1000 60H860V100H720V60H600", "M0 60H90V110H230", "M1000 270H880V230H760V270H640",
              "M380 20V60H520V20", "M430 300V270H560V300"]
    tr = "".join(f'<path id="t{i}" d="{d}" fill="none" stroke="{CY}" stroke-opacity=".18" stroke-width="2"/>'
                 f'<path d="{d}" fill="none" stroke="{GR}" stroke-opacity=".55" stroke-width="2" stroke-dasharray="6 26"><animate attributeName="stroke-dashoffset" from="64" to="0" dur="{2+i*.4}s" repeatCount="indefinite"/></path>'
                 f'<circle r="4" fill="{GR}"><animateMotion dur="{5+i}s" repeatCount="indefinite"><mpath href="#t{i}"/></animateMotion></circle>' for i, d in enumerate(traces))
    grid = "".join(f'<path d="M{x} 0V{h}" stroke="{CY}" stroke-opacity=".05"/>' for x in range(0, w, 40)) + "".join(f'<path d="M0 {y}H{w}" stroke="{CY}" stroke-opacity=".05"/>' for y in range(0, h, 40))
    # typing lines
    fs, cw = 26, 26 * .6
    n = len(role_lines); cyc = n * 3.6
    kt, kw, kc = ["0"], [], []
    def slot(i, L):
        s, e = i / n, (i + 1) / n
        return [(s, 0), (s + .38 / n, L * cw), (s + .86 / n, L * cw), (s + .95 / n, 0)]
    cur = []
    texts = ""
    for i, ln in enumerate(role_lines):
        L = len(ln); pts = [(0, 0)] + slot(i, L) + [(1, 0)]
        kts = ";".join(f"{min(max(p[0],0),1):.4f}" for p in pts); vals = ";".join(f"{p[1]:.1f}" for p in pts)
        texts += (f'<clipPath id="c{i}"><rect x="64" y="190" height="40" width="0"><animate attributeName="width" values="{vals}" keyTimes="{kts}" dur="{cyc}s" repeatCount="indefinite"/></rect></clipPath>'
                  f'<text x="64" y="218" font-size="{fs}" fill="{GR}" {MONO} clip-path="url(#c{i})">{esc(ln)}</text>')
        cur += pts
    # cursor follows the active slot
    cpts = []
    for i, ln in enumerate(role_lines): cpts += slot(i, len(ln))
    cpts = [(0, 0)] + cpts + [(1, 0)]
    cursor = (f'<rect x="64" y="194" width="12" height="28" fill="{OR}"><animate attributeName="x" values="{";".join(f"{64+p[1]:.1f}" for p in cpts)}" keyTimes="{";".join(f"{min(max(p[0],0),1):.4f}" for p in cpts)}" dur="{cyc}s" repeatCount="indefinite"/>'
              f'<animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite"/></rect>')
    robot = f'''<g transform="translate(790 70)"><g><animateTransform attributeName="transform" type="translate" values="0 0;0 -9;0 0" dur="3s" repeatCount="indefinite"/>
<line x1="70" y1="0" x2="70" y2="22" stroke="#8fa0c4" stroke-width="3"/><circle cx="70" cy="-2" r="6" fill="{OR}"><animate attributeName="opacity" values="1;.2;1" dur="1.2s" repeatCount="indefinite"/></circle>
<rect x="20" y="22" width="100" height="78" rx="20" fill="#10192e" stroke="{CY}" stroke-width="3"/><rect x="34" y="38" width="72" height="42" rx="12" fill="#050912"/>
<ellipse cx="54" cy="58" rx="9" ry="10" fill="{GR}"><animate attributeName="ry" values="10;10;1;10;10" keyTimes="0;.9;.94;.98;1" dur="4s" repeatCount="indefinite"/></ellipse>
<ellipse cx="86" cy="58" rx="9" ry="10" fill="{GR}"><animate attributeName="ry" values="10;10;1;10;10" keyTimes="0;.9;.94;.98;1" dur="4s" repeatCount="indefinite"/></ellipse>
<path d="M58 74q12 8 24 0" stroke="{GR}" stroke-width="3" fill="none" stroke-linecap="round"/>
<rect x="30" y="108" width="80" height="62" rx="14" fill="#10192e" stroke="{CY}" stroke-width="3"/>
<circle cx="52" cy="130" r="6" fill="{OR}"/><circle cx="70" cy="130" r="6" fill="{CY}"/><circle cx="88" cy="130" r="6" fill="#a78bfa"/><rect x="48" y="148" width="44" height="8" rx="4" fill="#050912"/>
<g><animateTransform attributeName="transform" type="rotate" values="-8 18 118;14 18 118;-8 18 118" dur="2.4s" repeatCount="indefinite"/><rect x="6" y="112" width="22" height="9" rx="4" fill="{CY}"/></g>
<rect x="112" y="112" width="22" height="9" rx="4" fill="{CY}"/><rect x="40" y="172" width="22" height="9" rx="4" fill="{CY}"/><rect x="78" y="172" width="22" height="9" rx="4" fill="{CY}"/></g></g>'''
    car = f'''<g><animateTransform attributeName="transform" type="translate" values="-120 0;1040 0" dur="16s" repeatCount="indefinite"/>
<g transform="translate(0 270) scale(.6)"><rect x="14" y="30" width="112" height="22" rx="7" fill="#e53935"/><rect x="22" y="22" width="64" height="12" rx="3" fill="#0a1020" stroke="{CY}" stroke-width="1.5"/>
<rect x="92" y="24" width="20" height="10" rx="2" fill="#16203a" stroke="{OR}" stroke-width="1.5"/><rect x="122" y="34" width="14" height="12" rx="3" fill="#1b2a4a" stroke="{GR}" stroke-width="1.5"/><circle cx="127" cy="40" r="3" fill="{GR}"/><circle cx="133" cy="40" r="3" fill="{GR}"/>
{"".join(f'<g transform="translate({cx} 58)"><circle r="15" fill="#10131c" stroke="#2b3345" stroke-width="3"/><g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur=".6s" repeatCount="indefinite"/><circle r="8" fill="#facc15"/><path d="M0 -7V7M-7 0H7" stroke="#a17c00" stroke-width="1.5"/></g></g>' for cx in (34, 104))}</g></g>
<path d="M0 306H1000" stroke="{LINE}" stroke-width="2"/>'''
    body = (f'<rect width="{w}" height="{h}" rx="18" fill="url(#bg)"/><clipPath id="r"><rect width="{w}" height="{h}" rx="18"/></clipPath><g clip-path="url(#r)">{grid}{tr}'
            f'<circle cx="150" cy="120" r="140" fill="{CY}" opacity=".08"><animate attributeName="opacity" values=".05;.14;.05" dur="6s" repeatCount="indefinite"/></circle>'
            f'<text x="64" y="104" font-size="19" fill="{OR}" {MONO} letter-spacing="3">&gt; HELLO, WORLD. I AM</text>'
            f'<text x="64" y="160" font-size="52" font-weight="800" fill="url(#nm)" {SANS}>{esc(name)}</text>'
            f'<g opacity="0"><animate attributeName="opacity" from="0" to="1" begin="0s" dur="1s" fill="freeze"/></g>{texts}{cursor}'
            f'<text x="64" y="262" font-size="14" fill="#8fa0c4" {MONO}>{esc(tag)}</text>{robot}{car}</g>'
            f'<rect x="1" y="1" width="{w-2}" height="{h-2}" rx="17" fill="none" stroke="{LINE}" stroke-width="2"/>')
    defs = (f'<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#050912"/><stop offset="1" stop-color="#0d1830"/></linearGradient>'
            f'<linearGradient id="nm" x1="0" x2="1"><stop offset="0" stop-color="#e8f4ff"/><stop offset=".6" stop-color="{CY}"/><stop offset="1" stop-color="{GR}"/></linearGradient>')
    return svg(w, h, body, defs)

# ---------------- section headers ----------------
def header(num, title):
    w, h = 1000, 64
    body = (f'<rect width="{w}" height="{h}" fill="{BG}" rx="12"/><rect x="0" y="0" width="{w}" height="{h}" rx="12" fill="url(#g)"/>'
            f'<rect x="18" y="16" width="40" height="32" rx="8" fill="{OR}"/><text x="38" y="39" font-size="17" font-weight="800" text-anchor="middle" fill="#1a0d00" {MONO}>{num}</text>'
            f'<text x="76" y="42" font-size="28" font-weight="800" fill="#e8f4ff" {SANS}>{esc(title)}</text>'
            f'<rect x="0" y="60" width="{w}" height="3" fill="{LINE}"/><rect x="0" y="60" width="140" height="3" fill="{OR}"><animate attributeName="x" values="-140;{w}" dur="4s" repeatCount="indefinite"/></rect>'
            f'<circle cx="{w-30}" cy="32" r="5" fill="{GR}"><animate attributeName="opacity" values="1;.2;1" dur="1.6s" repeatCount="indefinite"/></circle>')
    return svg(w, h, body, f'<linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#0d1830"/><stop offset="1" stop-color="#070b12"/></linearGradient>')

# ---------------- buttons ----------------
def button(label, accent, fg="#04121f", filled=True, wd=None):
    wd = wd or (len(label) * 10 + 44); h = 44
    fill = accent if filled else "#0d1424"
    tc = fg if filled else "#e8f4ff"
    body = (f'<rect x="1" y="1" width="{wd-2}" height="{h-2}" rx="10" fill="{fill}" stroke="{accent}" stroke-width="2"/>'
            f'<clipPath id="k"><rect width="{wd}" height="{h}" rx="10"/></clipPath><g clip-path="url(#k)"><rect x="-60" y="0" width="40" height="{h}" fill="#fff" opacity=".22" transform="skewX(-20)"><animate attributeName="x" values="-60;{wd+40}" dur="3.2s" repeatCount="indefinite"/></rect></g>'
            f'<text x="{wd/2}" y="28" font-size="15" font-weight="700" text-anchor="middle" fill="{tc}" {SANS}>{esc(label)}</text>')
    return svg(wd, h, body)

# ---------------- skills marquee ----------------
def skills(groups):
    w = 1000
    rows = [[], []]
    for gi, g in enumerate(groups):
        for it in g["items"]: rows[gi % 2].append((it, [CY, OR, GR, "#a78bfa"][gi % 4]))
    body = f'<rect width="{w}" height="{16+2*58+30}" rx="14" fill="{PANEL}" stroke="{LINE}" stroke-width="2"/>'
    defs = ""
    for ri, row in enumerate(rows):
        x, items = 0, ""
        for label, col in row:
            pw = len(label) * 8.6 + 46
            items += (f'<g transform="translate({x} 0)"><rect width="{pw:.0f}" height="38" rx="19" fill="#10192e" stroke="{col}" stroke-opacity=".8" stroke-width="1.5"/><circle cx="20" cy="19" r="5" fill="{col}"><animate attributeName="opacity" values="1;.3;1" dur="{2+(x%7)/5:.1f}s" repeatCount="indefinite"/></circle>'
                      f'<text x="34" y="24.5" font-size="14" fill="#e8f4ff" {SANS}>{esc(label)}</text></g>')
            x += pw + 14
        total = x
        d, a, b = ("-", 0, -total) if ri == 0 else ("", -total, 0)
        body += (f'<g transform="translate(0 {24+ri*58})"><g><animateTransform attributeName="transform" type="translate" from="{a} 0" to="{b} 0" dur="{max(18,total/55):.0f}s" repeatCount="indefinite"/>'
                 f'<g>{items}</g><g transform="translate({total} 0)">{items}</g><g transform="translate({2*total} 0)">{items}</g></g></g>')
    h = 16 + 2 * 58 + 30
    body += f'<rect x="1" y="1" width="60" height="{h-2}" fill="url(#fl)"/><rect x="{w-61}" y="1" width="60" height="{h-2}" fill="url(#fr)"/>'
    defs = (f'<linearGradient id="fl"><stop offset="0" stop-color="{PANEL}"/><stop offset="1" stop-color="{PANEL}" stop-opacity="0"/></linearGradient>'
            f'<linearGradient id="fr"><stop offset="0" stop-color="{PANEL}" stop-opacity="0"/><stop offset="1" stop-color="{PANEL}"/></linearGradient>')
    return svg(w, h, body, defs)

# ---------------- stats ----------------
def stats(items, langs):
    w, h = 1000, 230
    body = f'<rect width="{w}" height="{h}" rx="14" fill="{PANEL}" stroke="{LINE}" stroke-width="2"/>'
    for i, (label, val, col) in enumerate(items):
        x = 24 + (i % 2) * 150; y = 24 + (i // 2) * 66
        body += (f'<g transform="translate({x} {y})" opacity="0"><animate attributeName="opacity" from="0" to="1" begin="{i*.25}s" dur=".6s" fill="freeze"/>'
                 f'<rect width="136" height="56" rx="10" fill="#10192e" stroke="{col}" stroke-opacity=".6"/><text x="14" y="30" font-size="26" font-weight="800" fill="{col}" {SANS}>{esc(str(val))}</text>'
                 f'<text x="14" y="47" font-size="11" fill="#8fa0c4" {MONO}>{esc(label)}</text></g>')
    body += f'<text x="360" y="38" font-size="12" fill="#8fa0c4" {MONO} letter-spacing="2">LANGUAGES ACROSS MY PUBLIC REPOS</text>'
    mx = max([l["repos"] for l in langs[:6]] or [1])
    for i, l in enumerate(langs[:6]):
        y = 56 + i * 26; col = LANGCOL.get(l["name"], CY); bw = 400 * l["repos"] / mx
        body += (f'<text x="360" y="{y+12}" font-size="13" fill="#e8f4ff" {SANS}>{esc(l["name"])}</text><rect x="500" y="{y}" width="400" height="14" rx="7" fill="#10192e"/>'
                 f'<rect x="500" y="{y}" width="0" height="14" rx="7" fill="{col}"><animate attributeName="width" from="0" to="{bw:.0f}" begin="{.3+i*.15}s" dur="1.1s" fill="freeze"/></rect>'
                 f'<text x="912" y="{y+12}" font-size="12" fill="#8fa0c4" {MONO}>{l["repos"]} repo{"s" if l["repos"]!=1 else ""}</text>')
    return svg(w, h, body)

def heatmap(weeks, total):
    cell, gap = 13, 3; w = 24 + 53 * (cell + gap) + 10; h = 40 + 7 * (cell + gap) + 36
    body = f'<rect width="{w}" height="{h}" rx="14" fill="{PANEL}" stroke="{LINE}" stroke-width="2"/><text x="24" y="28" font-size="12" fill="#8fa0c4" {MONO} letter-spacing="2">{total} CONTRIBUTIONS IN THE LAST YEAR</text>'
    cols = ["#10192e", "#0e4a5e", "#0f7a8a", "#1fb6a8", GR]
    mx = max([d["count"] for wk in weeks for d in wk] or [1]) or 1
    for wi, wk in enumerate(weeks):
        for di, d in enumerate(wk):
            lvl = 0 if d["count"] == 0 else min(4, 1 + int(3 * d["count"] / mx))
            body += f'<rect x="{24+wi*(cell+gap)}" y="{44+d["weekday"]*(cell+gap)}" width="{cell}" height="{cell}" rx="3" fill="{cols[lvl]}" opacity="0"><animate attributeName="opacity" from="0" to="1" begin="{wi*.03:.2f}s" dur=".4s" fill="freeze"/></rect>'
    body += f'<text x="{w-24}" y="{h-12}" font-size="11" fill="#8fa0c4" text-anchor="end" {MONO}>public activity, refreshed by a GitHub Action</text>'
    return svg(w, h, body)

# ---------------- project cards ----------------
def card_wrap(inner_svg, label):
    inner = re.sub(r'^<svg[^>]*>|</svg>\s*$', '', inner_svg.strip())
    return svg(400, 200, f'<clipPath id="cc"><rect width="400" height="200" rx="14"/></clipPath><g clip-path="url(#cc)">{inner}'
               f'<rect x="10" y="176" width="96" height="16" rx="5" fill="#070b12" fill-opacity=".85" stroke="{CY}" stroke-opacity=".5"/><text x="58" y="187.5" font-size="8.5" text-anchor="middle" fill="#9fe9ff" {MONO}>{label}</text></g>'
               f'<rect x="1" y="1" width="398" height="198" rx="13" fill="none" stroke="{LINE}" stroke-width="2"/>')

def generic_card(title, category, lang):
    col = LANGCOL.get(lang or "", CY)
    lines = "".join(f'<rect x="40" y="{70+i*18}" width="{[150,210,110,180,90][i]}" height="8" rx="4" fill="{[CY,GR,OR,"#a78bfa",CY][i]}" opacity=".55"><animate attributeName="opacity" values=".25;.8;.25" dur="{2+i*.5}s" repeatCount="indefinite"/></rect>' for i in range(5))
    inner = (f'<rect width="400" height="200" fill="{BG}"/><rect x="14" y="12" width="372" height="176" rx="9" fill="{PANEL}" stroke="{LINE}"/>'
             f'<circle cx="30" cy="26" r="4" fill="#ff5f57"/><circle cx="44" cy="26" r="4" fill="#febc2e"/><circle cx="58" cy="26" r="4" fill="#28c840"/>'
             f'<text x="200" y="30" font-size="9" fill="#8fa0c4" text-anchor="middle" {MONO}>{esc((title or "")[:34])}</text>{lines}'
             f'<text x="370" y="160" font-size="12" text-anchor="end" fill="{col}" {MONO}>{esc(lang or category or "")}</text>')
    return card_wrap(svg(400, 200, inner), "AUTO COVER")

# ---------------- contributions via GraphQL (needs a token; skipped quietly if unavailable) ----------------
def contributions(login, token):
    if not token: return None
    q = {"query": "query($l:String!){user(login:$l){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{contributionCount weekday}}}}}}", "variables": {"l": login}}
    try:
        req = urllib.request.Request("https://api.github.com/graphql", data=json.dumps(q).encode(), headers={"Authorization": f"Bearer {token}", "User-Agent": "portfolio-generator"})
        cal = json.load(urllib.request.urlopen(req, timeout=30))["data"]["user"]["contributionsCollection"]["contributionCalendar"]
        return [[{"count": d["contributionCount"], "weekday": d["weekday"]} for d in wk["contributionDays"]] for wk in cal["weeks"]], cal["totalContributions"]
    except Exception as e:
        print("contributions skipped:", e); return None
