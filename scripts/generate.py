#!/usr/bin/env python3
"""Regenerates docs/data/projects.json and README.md from the owner's PUBLIC GitHub repos.
Run by .github/workflows/update-portfolio.yml. Repos not in curated.json are added
automatically using their GitHub description, language and topics."""
import sys, json, os, urllib.request, datetime, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
cur = json.loads((ROOT / "scripts/curated.json").read_text(encoding="utf-8"))
P = cur["profile"]; LOGIN = P["login"]
TOKEN = os.environ.get("GITHUB_TOKEN", "")

def api(path):
    req = urllib.request.Request("https://api.github.com" + path, headers={"Accept": "application/vnd.github+json", "User-Agent": "portfolio-generator", **({"Authorization": f"Bearer {TOKEN}"} if TOKEN else {})})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)

def guess_category(lang, topics):
    t = " ".join(topics).lower()
    if any(k in t for k in ("robot", "arduino", "esp32", "embedded")): return "Robotics"
    if any(k in t for k in ("ml", "ai", "machine-learning", "deep-learning", "vision")) or lang == "Jupyter Notebook": return "AI"
    if lang in ("C", "Assembly", "C++", "Rust"): return "Systems"
    if lang in ("HTML", "JavaScript", "TypeScript", "CSS"): return "Web"
    return "Software"

import re
def readme_image(name):
    """First real screenshot in the repo README (skips badges, logos and marks), for repos without a curated image.
    Relative paths are resolved to the raw file so the site can use them directly."""
    try:
        req = urllib.request.Request(f"https://raw.githubusercontent.com/{LOGIN}/{name}/HEAD/README.md", headers={"User-Agent": "portfolio-generator"})
        txt = urllib.request.urlopen(req, timeout=20).read().decode("utf-8", "ignore")
    except Exception:
        return None
    skip = ("shields.io", "badge", "typing-svg", "img.shields", "githubusercontent.com/u/")
    exts = (".png", ".jpg", ".jpeg", ".webp", ".gif")
    for m in re.finditer(r'<img[^>]+src="([^"]+)"|!\[[^\]]*\]\((\S+?)\)', txt):
        u = (m.group(1) or m.group(2)).strip()
        low = u.lower().split("?")[0]
        if any(b in low for b in skip): continue
        if not low.endswith(exts): continue
        leaf = low.rsplit("/", 1)[-1]
        if any(k in leaf for k in ("logo", "mark", "icon", "avatar", "banner", "profile", "cover")): continue
        if u.startswith("http"): return u
        rel = re.sub(r'^\.?/', '', u.lstrip("/"))
        return f"https://raw.githubusercontent.com/{LOGIN}/{name}/HEAD/{rel}"
    return None

repos, page = [], 1
while True:
    chunk = api(f"/users/{LOGIN}/repos?type=owner&per_page=100&page={page}&sort=pushed")
    repos += chunk
    if len(chunk) < 100: break
    page += 1

projects, langbytes = [], {}
for r in repos:
    if r["private"] or r["name"] in cur["exclude"] or r.get("archived"): continue
    c = cur["projects"].get(r["name"], {})
    try: langs = api(f"/repos/{LOGIN}/{r['name']}/languages")
    except Exception: langs = {}
    for k in langs: langbytes[k] = langbytes.get(k, 0) + 1  # count of repos using the language
    desc = (r.get("description") or "").strip()
    if len(desc) > 200: desc = desc[:197].rsplit(" ", 1)[0] + "..."
    projects.append({
        "name": r["name"],
        "title": c.get("title") or r["name"].replace("-", " ").replace("_", " ").strip(),
        "summary": cur.get("summaries", {}).get(r["name"]) or c.get("summary") or desc or "A project by " + P["name"] + ".",
        "category": c.get("category") or guess_category(r.get("language"), r.get("topics") or []),
        "tags": [t for t in (c.get("tags") or (r.get("topics") or [])) if t not in cur.get("hidden_topics", [])],
        "featured": bool(c.get("featured")),
        "language": r.get("language"),
        "languages": langs,
        "url": r["html_url"],
        "homepage": r.get("homepage") or None,
        "stars": r["stargazers_count"],
        "fork": r["fork"],
        "pushed_at": r["pushed_at"],
        "image": cur.get("images", {}).get(r["name"]) or c.get("image") or readme_image(r["name"]),
        "curated": bool(c),
    })
order = list(cur["projects"].keys())
projects.sort(key=lambda p: (not p["featured"], order.index(p["name"]) if p["name"] in order else 999, p["pushed_at"]), reverse=False)
# new (non-curated) repos first inside the non-featured group, newest first
new = sorted([p for p in projects if not p["curated"]], key=lambda p: p["pushed_at"], reverse=True)
projects = [p for p in projects if p["curated"] and p["featured"]] + new + [p for p in projects if p["curated"] and not p["featured"]]

total = sum(langbytes.values()) or 1
langs = [{"name": k, "repos": v, "pct": round(100 * v / total, 1)} for k, v in sorted(langbytes.items(), key=lambda kv: -kv[1])]
u = api(f"/users/{LOGIN}")
data = {"profile": {**P, "avatar": u.get("avatar_url"), "followers": u.get("followers"), "public_repos": u.get("public_repos"), "bio": u.get("bio"), "url": u.get("html_url"), "since": (u.get("created_at") or "")[:4]},
        "projects": projects, "languages": langs, "excluded": cur["exclude"]}
(ROOT / "docs/data").mkdir(parents=True, exist_ok=True)
(ROOT / "docs/data/projects.json").write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

# ---------- README + self-hosted SVG assets ----------
sys.path.insert(0, str(ROOT / "scripts"))
import svgs
site = f"https://{LOGIN}.github.io/{LOGIN}/"
A = ROOT / "assets"
cvfile = f"{site}{P['cv']}"
svgs.W(A / "banner.svg", svgs.banner(P["name"], ["Robotics Engineering student", "Embedded systems + ESP32", "8086 | OS | CPU pipelines", "Python, C, Assembly, Linux"], "Helwan University  |  Cairo, Egypt"))
for num, key, title in [("01", "about", "About"), ("02", "journey", "Journey"), ("03", "skills", "Skills"), ("04", "projects", "Projects"), ("05", "stats", "GitHub stats"), ("06", "contact", "Contact")]:
    svgs.W(A / f"h-{key}.svg", svgs.header(num, title))
svgs.W(A / "btn-portfolio.svg", svgs.button("Live portfolio", svgs.OR))
svgs.W(A / "btn-cv.svg", svgs.button("Download CV", svgs.CY))
svgs.W(A / "btn-linkedin.svg", svgs.button("LinkedIn", "#0a66c2", "#ffffff"))
svgs.W(A / "btn-email.svg", svgs.button("Email me", svgs.GR))
svgs.W(A / "btn-github.svg", svgs.button("GitHub", "#8fa0c4", filled=False))
svgs.W(A / "skills.svg", svgs.skills(P["skill_groups"]))
svgs.W(A / "stats.svg", svgs.stats([("PUBLIC REPOS", len(projects), svgs.CY), ("LANGUAGES", len(langs), svgs.OR), ("FOLLOWERS", u.get("followers", 0), svgs.GR),
                                    ("STARS", sum(p["stars"] for p in projects), "#a78bfa"), ("SINCE", (u.get("created_at") or "")[:4], svgs.CY), ("FEATURED", len([p for p in projects if p["featured"]]), svgs.OR)], langs))
hm = svgs.contributions(LOGIN, TOKEN)
if hm: svgs.W(A / "contributions.svg", svgs.heatmap(*hm))
have_hm = (A / "contributions.svg").exists()

def cover_src(p):
    img = p.get("image")
    if img and img.startswith("img/"): return "docs/" + img
    cp = A / "covers" / f"{p['name']}.svg"
    if cp.exists():
        svgs.W(A / "cards" / f"{p['name']}.svg", svgs.card_wrap(cp.read_text(encoding="utf-8"), "CONCEPT PREVIEW"))
    else:
        svgs.W(A / "cards" / f"{p['name']}.svg", svgs.generic_card(p["title"], p["category"], p["language"]))
    return f"assets/cards/{p['name']}.svg"
def card(p):
    tags = " ".join(f"<code>{t}</code>" for t in (p["tags"] or [])[:3])
    return (f'<td width="33%" valign="top"><a href="{p["url"]}"><img src="{cover_src(p)}" alt="{p["title"]}" width="100%"></a><br>'
            f'<b><a href="{p["url"]}">{p["title"]}</a></b><br><sub>{p["category"]}{" | " + p["language"] if p["language"] else ""}</sub><br>'
            f'<sub>{p["summary"]}</sub><br>{tags}</td>')
def grid(ps):
    rows = []
    for i in range(0, len(ps), 3):
        row = ps[i:i + 3]; row += [None] * (3 - len(row))
        rows.append("<tr>" + "".join(card(p) if p else '<td width="33%"></td>' for p in row) + "</tr>")
    return "<table>" + "".join(rows) + "</table>"

def img(f, alt, w=None): return f'<img src="assets/{f}" alt="{alt}"' + (f' width="{w}"' if w else "") + ">"
def link(href, f, alt): return f'<a href="{href}">{img(f, alt)}</a>'
L = []
L.append(f'<div align="center">\n\n{img("banner.svg", "Ahmed Sameh Ibrahim, Robotics Engineering student", "100%")}\n\n'
         f'{link(site, "btn-portfolio.svg", "Live portfolio")} {link(cvfile, "btn-cv.svg", "Download CV")} {link(P["linkedin"], "btn-linkedin.svg", "LinkedIn")} '
         f'{link("mailto:" + P["email"], "btn-email.svg", "Email me")} {link("https://github.com/" + LOGIN, "btn-github.svg", "GitHub")}\n\n'
         f'<sub>{P["tagline"]}</sub>\n\n</div>\n')
L.append(img("h-about.svg", "About", "100%") + "\n")
for para in P["about"]: L.append(para + "\n")
L.append(f"**Based in** {P['location']}  |  **Currently learning:** {P['learning']}\n")
L.append(img("h-journey.svg", "Journey", "100%") + "\n")
for e in P["education"]: L.append(f"- 🎓 **{e['degree']}**, {e['school']} ({e['period']}). {e['detail']}")
for e in P["experience"]: L.append(f"- 💼 **{e['role']}**, {e['org']} ({e['period']}). {e['detail']}")
for c in P.get("certificates") or []: L.append(f"- 🏅 [{c['title']}]({c['url']}) ({c['note']})" if c["url"] else f"- 🏅 {c['title']} ({c['note']})")
L.append(f"\n[**Download my CV (PDF)**]({cvfile})\n")
L.append(img("h-skills.svg", "Skills", "100%") + "\n")
L.append(f'<div align="center">{img("skills.svg", "Skills and tools", "100%")}</div>\n')
L.append("**Spoken languages:** " + ", ".join(f"{x['name']} ({x['level']})" for x in P["languages_spoken"]) + "\n")
L.append(img("h-projects.svg", "Projects", "100%") + "\n")
L.append("<sub>Covers marked CONCEPT PREVIEW or AUTO COVER are illustrative mockups, not real screenshots. New repos are added automatically.</sub>\n")
L.append("<!-- PROJECTS:START -->")
feat = [p for p in projects if p["featured"]]
rest = [p for p in projects if not p["featured"]]
L.append(grid(feat) + "\n")
if rest:
    L.append(f"<details><summary><b>More projects ({len(rest)})</b></summary>\n\n" + grid(rest) + "\n\n</details>")
L.append("<!-- PROJECTS:END -->\n")
L.append(img("h-stats.svg", "GitHub stats", "100%") + "\n")
L.append(f'<div align="center">{img("stats.svg", "GitHub stats", "100%")}' + (f'<br>{img("contributions.svg", "Contribution graph", "100%")}' if have_hm else "") + "</div>\n")
L.append(img("h-contact.svg", "Contact", "100%") + "\n")
L.append(f'<div align="center">\n\n{link("mailto:" + P["email"], "btn-email.svg", "Email me")} {link(P["linkedin"], "btn-linkedin.svg", "LinkedIn")} {link(site, "btn-portfolio.svg", "Live portfolio")}\n\n'
         f'<sub>Generated automatically from my public repositories by a GitHub Action (scripts/generate.py). Last update: {datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d")} UTC.</sub>\n\n</div>\n')
(ROOT / "README.md").write_text("\n".join(L), encoding="utf-8")
print(f"{len(projects)} projects, {len(langs)} languages")
