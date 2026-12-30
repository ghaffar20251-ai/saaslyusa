#!/usr/bin/env python3
"""Regenerate richer free PDFs from route source: direct answer, headings,
table rows, worked checks, checklist, FAQ and a Sources section whose URLs are
printed in full and carry clickable /Link annotations. Text-only, no internal
data. Sources are taken only from URLs actually stored in the route file:
external <a href> anchors (with their link text as the label) plus bare
domain/path mentions in prose (e.g. "checked ... at vendor.com/pricing").
Pages whose sources are named without any URL get no Sources section rather
than an invented link; add the href on the page and regeneration picks it up.

Usage:
  python3 scripts/generate-pdfs.py                 # all PDFs -> public/pdf
  python3 scripts/generate-pdfs.py --only seo-copywriting-services --out-dir /tmp
"""
import argparse, pathlib, re, textwrap, html

ROOT = pathlib.Path(__file__).resolve().parent.parent
ROUTES = ROOT / "src/routes"
OUT = ROOT / "public/pdf"

def clean(s):
    s = re.sub(r"\{[^}]*\}", " ", s)
    s = re.sub(r"<[^>]+>", " ", s)
    s = html.unescape(s)
    return re.sub(r"\s+", " ", s).strip()

def esc(s):
    return s.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)").encode("latin-1", "replace").decode("latin-1")

# Bare domain/path in prose. A path is required (or an explicit "at <domain>" /
# "Source: <domain>" context below) so product names printed as domains
# (Builder.io, Template.net) and JS property access (r.cost, rows.com) are
# never mistaken for source URLs.
_DOMAIN = r"(?:www\.)?[a-z0-9][a-z0-9-]*\.(?:com|org|net|io|co|gov|edu|agency|ai|app|dev)"
_BARE_PATH = re.compile(
    r"(?<![\w@./-])(" + _DOMAIN + r"(?:/[A-Za-z0-9._~%/-]*[A-Za-z0-9._~%-]))", re.I)
_BARE_CONTEXT = re.compile(
    r"(?:checked[^\"\n]{0,60}?\bat|Source:|vendor at)\s+(" + _DOMAIN +
    r"(?:/[A-Za-z0-9._~%/-]*[A-Za-z0-9._~%-])?)", re.I)

def guide_sources(slug):
    """Sources from src/lib/guides.ts guideSources record for this slug."""
    g=(ROOT/"src/lib/guides.ts").read_text()
    m=re.search(r'"(/'+re.escape(slug)+r')": \[(.*?)\n  \]',g,re.S)
    if not m: return []
    return re.findall(r'"name": "([^"]+)",\s*"url": "([^"]+)"',m.group(2))

def extract_sources(s, slug=""):
    """[(label, url)] deduped by normalised URL, in page order."""
    sources, seen = [], set()
    def add(label, url):
        url = url.strip().rstrip(".,;:")
        key = re.sub(r"^(https?://)www\.", r"\1", url.lower()).rstrip("/")
        if key in seen or "schema.org" in key:
            return
        seen.add(key)
        host = re.sub(r"^https?://(www\.)?", "", url).split("/")[0]
        sources.append((label or host, url))
    for label, url in guide_sources(slug):
        add(label, url)
    for url, text in re.findall(r'<a href="(https?://[^"]+)"[^>]*>(.*?)</a>', s, re.S):
        add(clean(text), url)
    # Bare mentions: blank out full URLs first so anchor hrefs are not re-found.
    prose = re.sub(r"https?://[^\s\"'<>)\\]+", " ", s)
    for bare in _BARE_PATH.findall(prose) + _BARE_CONTEXT.findall(prose):
        add(bare.split("/")[0], "https://" + bare)
    return sources

def make_pdf(path, title, blocks):
    lines = []  # (kind, text, url or None)
    lines.append(("title", title, None))
    lines.append(("body", "SaaSly USA free guide. Last updated December 30, 2026. Confirm current pricing, scope and terms with the vendor or provider before you buy or hire.", None))
    for block in blocks:
        kind, text = block[0], block[1]
        if not text:
            continue
        if kind == "h":
            lines.append(("h", text, None))
        elif kind == "link":
            url = block[2]
            for part in textwrap.wrap(text, 92):
                lines.append(("body", part, None))
            # Print the full URL (wrapped by character) so it survives print
            # and copy-paste; each chunk line also gets a /Link annotation.
            for chunk in textwrap.wrap(url, 88, break_long_words=True, break_on_hyphens=False):
                lines.append(("link", chunk, url))
            lines.append(("body", "", None))
        else:
            for part in textwrap.wrap(text, 92):
                lines.append(("body", part, None))
            lines.append(("body", "", None))
    pages, cur, y = [], [], 770
    for kind, text, url in lines:
        size = 20 if kind == "title" else 14 if kind == "h" else 10.5
        step = 30 if kind == "title" else 22 if kind == "h" else 15
        if y - step < 50:
            pages.append(cur); cur, y = [], 770
        cur.append((kind, text, y, size, url)); y -= step
    pages.append(cur)
    objs = []
    def add(body):
        objs.append(body if isinstance(body, bytes) else body.encode("latin-1", "replace"))
        return len(objs)
    font = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>")
    fontb = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>")
    page_ids = []
    for page in pages:
        stream, annots = [], []
        for kind, text, yy, size, url in page:
            f = "F2" if kind in ("title", "h") else "F1"
            if kind == "link" and url:
                # Helvetica at 10.5pt averages ~0.53em per URL character;
                # the rect only needs to cover the printed chunk.
                x2 = min(564, 48 + len(text) * 5.6)
                stream.append(f"0 0 0.75 rg BT /{f} {size} Tf 48 {yy} Td ({esc(text)}) Tj ET "
                              f"0 0 0.75 RG 0.6 w 48 {yy - 2} m {x2:.0f} {yy - 2} l S 0 0 0 rg")
                annots.append(f"<< /Type /Annot /Subtype /Link /Rect [48 {yy - 3} {x2:.0f} {yy + 11}] "
                              f"/Border [0 0 0] /A << /S /URI /URI ({esc(url)}) >> >>")
            else:
                stream.append(f"BT /{f} {size} Tf 48 {yy} Td ({esc(text)}) Tj ET")
        data = "\n".join(stream).encode("latin-1", "replace")
        cid = add(b"<< /Length " + str(len(data)).encode() + b" >>\nstream\n" + data + b"\nendstream")
        annot_ref = ""
        if annots:
            annot_ref = " /Annots [" + " ".join(f"{add(a)} 0 R" for a in annots) + "]"
        pid = add(f"<< /Type /Page /Parent PAGES /MediaBox [0 0 612 792] /Contents {cid} 0 R{annot_ref} /Resources << /Font << /F1 {font} 0 R /F2 {fontb} 0 R >> >> >>")
        page_ids.append(pid)
    pages_id = add("<< /Type /Pages /Kids [" + " ".join(f"{i} 0 R" for i in page_ids) + f"] /Count {len(page_ids)} >>")
    objs = [o.replace(b"PAGES", str(pages_id).encode()) for o in objs]
    catalog = add(f"<< /Type /Catalog /Pages {pages_id} 0 R >>")
    out = bytearray(b"%PDF-1.4\n"); offsets = []
    for i, body in enumerate(objs, 1):
        offsets.append(len(out))
        out += f"{i} 0 obj\n".encode() + body + b"\nendobj\n"
    xref = len(out)
    out += f"xref\n0 {len(objs)+1}\n0000000000 65535 f \n".encode()
    for off in offsets:
        out += f"{off:010d} 00000 n \n".encode()
    out += f"trailer\n<< /Size {len(objs)+1} /Root {catalog} 0 R >>\nstartxref\n{xref}\n%%EOF\n".encode()
    path.write_bytes(out)
    return len(pages)

def build_blocks(s, slug=""):
    blocks = []
    da = re.search(r'hub-direct-answer">\s*(.*?)\s*</p>', s, re.S)
    if da:
        blocks += [("h", "The short answer"), ("body", clean(da.group(1)))]
    else:
        sm = re.search(r'PageTools title="[^"]+" summary="([^"]+)"', s)
        if sm: blocks += [("h", "The short answer"), ("body", sm.group(1))]
    heads = []
    for h in re.findall(r"<h2[^>]*>(.*?)</h2>", s, re.S):
        t = clean(h)
        if t and t not in heads and "FAQ" not in t:
            heads.append(t)
    if heads:
        blocks += [("h", "What this guide covers"), ("body", ". ".join(heads[:10]) + ".")]
    rows = []
    for tr in re.findall(r"<tr>(.*?)</tr>", s, re.S):
        cells = [clean(c) for c in re.findall(r"<t[dh][^>]*>(.*?)</t[dh]>", tr, re.S)]
        cells = [c for c in cells if c]
        if len(cells) >= 2:
            rows.append(" | ".join(cells))
    if rows:
        blocks.append(("h", "Comparison tables from the guide"))
        for r in rows[:28]:
            blocks.append(("body", r))
    checks = [clean(c) for c in re.findall(r'Worked check:([^"<]+)', s)]
    checks += [clean(c) for c in re.findall(r'Example only\.([^"<]+)', s)]
    if checks:
        blocks.append(("h", "Worked examples"))
        for c in checks[:4]:
            blocks.append(("body", c))
    blocks += [("h", "Checklist before you hire or buy"),
               ("body", "1. Confirm the exact monthly or one-time price, setup fee, term and cancellation notice in writing. 2. Ask what work is counted each month and who does it. 3. Confirm you own your domain, website, profiles, data and content if you cancel. 4. Ask how results are reported against calls, bookings, revenue or finished work, not rankings alone. 5. Walk away from guaranteed rankings, bought reviews and prices with no scope.")]
    faqs = re.findall(r'question:\s*"([^"]+)",\s*answer:\s*"([^"]+)"', s)
    seen, faq_blocks = set(), []
    for q, a in faqs:
        if q not in seen:
            seen.add(q); faq_blocks.append((q, a))
    if faq_blocks:
        blocks.append(("h", "Frequently asked questions"))
        for q, a in faq_blocks[:15]:
            blocks.append(("body", q + " " + a))
    sources = extract_sources(s, slug)
    if sources:
        blocks += [("h", "Sources"),
                   ("body", "Source pages named in this guide. Open each link for the current figure, scope and terms before you rely on it.")]
        for i, (label, url) in enumerate(sources, 1):
            blocks.append(("link", f"{i}. {label}", url))
    return blocks, len(sources)

def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--only", help="only routes/PDFs whose name contains this text")
    ap.add_argument("--out-dir", type=pathlib.Path, default=OUT)
    args = ap.parse_args()
    args.out_dir.mkdir(parents=True, exist_ok=True)
    # route -> pdf mapping from PageTools pdfHref
    count = 0
    for f in sorted(ROUTES.glob("*.tsx")):
        s = f.read_text()
        m = re.search(r'PageTools title="([^"]+)".*?pdfHref="/pdf/([^"]+)"', s, re.S)
        if not m:
            continue
        title, pdf = m.group(1), m.group(2)
        if args.only and args.only not in f.name and args.only not in pdf:
            continue
        blocks, n_sources = build_blocks(s, f.stem)
        pages = make_pdf(args.out_dir / pdf, title, blocks)
        count += 1
        print(pdf, pages, "pages,", n_sources, "source links")
    print("total", count)

if __name__ == "__main__":
    main()
