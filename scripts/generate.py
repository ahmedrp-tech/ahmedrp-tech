#!/usr/bin/env python3
"""Regenerates docs/data/projects.json and README.md from the owner's PUBLIC GitHub repos.
Run by .github/workflows/update-portfolio.yml. Repos not in curated.json are added
automatically using their GitHub description, language and topics."""
import json, os, sys, urllib.request, datetime, pathlib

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
    """First real screenshot in the repo README (skips badges), for repos without a curated image."""
    try:
        req = urllib.request.Request(f"https://raw.githubusercontent.com/{LOGIN}/{name}/HEAD/README.md", headers={"User-Agent": "portfolio-generator"})
        txt = urllib.request.urlopen(req, timeout=20).read().decode("utf-8", "ignore")
    except Exception:
        return None
    for m in re.finditer(r'<img[^>]+src="([^"]+)"|!\[[^\]]*\]\((\S+?)\)', txt):
        u = m.group(1) or m.group(2)
        if u.startswith("http") and not any(b in u for b in ("shields.io", "badge", "typing-svg", "img.shields", "githubusercontent.com/u/")):
            return u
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
        "summary": c.get("summary") or desc or "A project by " + P["name"] + ".",
        "category": c.get("category") or guess_category(r.get("language"), r.get("topics") or []),
        "tags": c.get("tags") or (r.get("topics") or []),
        "featured": bool(c.get("featured")),
        "language": r.get("language"),
        "languages": langs,
        "url": r["html_url"],
        "homepage": r.get("homepage") or None,
        "stars": r["stargazers_count"],
        "fork": r["fork"],
        "pushed_at": r["pushed_at"],
        "image": c.get("image") or readme_image(r["name"]),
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

# ---------- README ----------
site = f"https://{LOGIN}.github.io/{LOGIN}/"
L = []
L.append(f'<div align="center">\n\n## 🌐 [View my full portfolio → {site.replace("https://","")}]({site})\n\n<img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=26&pause=1200&color=7C9CFF&center=true&vCenter=true&width=720&lines=Hi%2C+I%27m+Ahmed+Sameh;Robotics+Engineering+student;Low-level+%26+systems+enthusiast;8086+%7C+OS+%7C+CPU+pipelines" alt="Typing intro" />\n\n**{P["tagline"]}**\n\n[![Portfolio](https://img.shields.io/badge/Live_portfolio-open-7C9CFF?style=for-the-badge)]({site}) [![LinkedIn](https://img.shields.io/badge/LinkedIn-connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)]({P["linkedin"]}) [![Email](https://img.shields.io/badge/Email-write_me-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:{P["email"]})\n\n</div>\n')
L.append("## About\n")
for para in P["about"]: L.append(para + "\n")
L.append(f"Based in {P['location']}. Currently learning: {P['learning']}.\n")
L.append("## Education\n")
for e in P["education"]: L.append(f"- **{e['degree']}**, {e['school']} ({e['period']}). {e['detail']}")
L.append("")
L.append("## Experience\n")
for e in P["experience"]: L.append(f"- **{e['role']}**, {e['org']} ({e['period']}). {e['detail']}")
L.append("")
L.append(f"[**Download my CV (PDF)**]({site}{P['cv']})\n")
L.append("## Skills\n")
for sg in P["skill_groups"]: L.append(f"**{sg['name']}:** " + " ".join(f"`{i}`" for i in sg["items"]) + "\n")
L.append("**Languages:** " + ", ".join(f"{x['name']} ({x['level']})" for x in P["languages_spoken"]) + "\n")
L.append("<!-- LANGS:START -->")
L.append("| Language | Used in |\n|---|---|")
for l in langs[:8]:
    L.append(f"| {l['name']} | {'█' * l['repos']} {l['repos']} repo{'s' if l['repos']!=1 else ''} |")
L.append("<!-- LANGS:END -->\n")
L.append("## Featured projects\n")
L.append("<!-- PROJECTS:START -->")
feat = [p for p in projects if p["featured"]]
L.append("| Project | What it is | Stack |\n|---|---|---|")
for p in feat:
    L.append(f"| [**{p['title']}**]({p['url']}) | {p['summary']} | {p['language'] or ''} |")
L.append("\n<details><summary>All projects (" + str(len(projects)) + ")</summary>\n")
L.append("| Project | Category | Summary |\n|---|---|---|")
for p in projects:
    L.append(f"| [{p['title']}]({p['url']}) | {p['category']} | {p['summary']} |")
L.append("\n</details>")
L.append("<!-- PROJECTS:END -->\n")
if P.get("certificates"):
    L.append("## Certificates\n")
    for c in P["certificates"]: L.append(f"- [{c['title']}]({c['url']}) ({c['note']})" if c["url"] else f"- {c['title']} ({c['note']})")
    L.append("")
L.append("## Contact\n")
L.append(f"- Email: {P['email']}\n- LinkedIn: {P['linkedin']}\n- Portfolio: {site}\n")
L.append(f"<sub>This page and the [portfolio site]({site}) are regenerated automatically from my public repositories by a GitHub Action (see `scripts/generate.py`). Last update: {datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%d')} UTC.</sub>\n")
(ROOT / "README.md").write_text("\n".join(L), encoding="utf-8")
print(f"{len(projects)} projects, {len(langs)} languages")
