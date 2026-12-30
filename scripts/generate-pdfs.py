#!/usr/bin/env python3
"""Regenerate richer free PDFs from route source: direct answer, headings,
table rows, worked checks, checklist and FAQ. Text-only, no internal data."""
import pathlib, re, textwrap, html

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

def make_pdf(path, title, blocks):
    lines = []
    lines.append(("title", title))
    lines.append(("body", "SaaSly USA free guide. Last updated 30 December 2026. Confirm current pricing, scope and terms with the vendor or provider before you buy or hire."))
    for kind, text in blocks:
        if not text:
            continue
        if kind == "h":
            lines.append(("h", text))
        else:
            for part in textwrap.wrap(text, 92):
                lines.append(("body", part))
            lines.append(("body", ""))
    pages, cur, y = [], [], 770
    for kind, text in lines:
        size = 20 if kind == "title" else 14 if kind == "h" else 10.5
        step = 30 if kind == "title" else 22 if kind == "h" else 15
        if y - step < 50:
            pages.append(cur); cur, y = [], 770
        cur.append((kind, text, y, size)); y -= step
    pages.append(cur)
    objs = []
    def add(body):
        objs.append(body if isinstance(body, bytes) else body.encode("latin-1", "replace"))
        return len(objs)
    font = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>")
    fontb = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>")
    page_ids = []
    for page in pages:
        stream = []
        for kind, text, yy, size in page:
            f = "F2" if kind in ("title", "h") else "F1"
            stream.append(f"BT /{f} {size} Tf 48 {yy} Td ({esc(text)}) Tj ET")
        data = "\n".join(stream).encode("latin-1", "replace")
        cid = add(b"<< /Length " + str(len(data)).encode() + b" >>\nstream\n" + data + b"\nendstream")
        pid = add(f"<< /Type /Page /Parent PAGES /MediaBox [0 0 612 792] /Contents {cid} 0 R /Resources << /Font << /F1 {font} 0 R /F2 {fontb} 0 R >> >> >>")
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

# route -> pdf mapping from PageTools pdfHref
count = 0
for f in sorted(ROUTES.glob("*.tsx")):
    s = f.read_text()
    m = re.search(r'PageTools title="([^"]+)".*?pdfHref="/pdf/([^"]+)"', s, re.S)
    if not m:
        continue
    title, pdf = m.group(1), m.group(2)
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
    pages = make_pdf(OUT / pdf, title, blocks)
    count += 1
    print(pdf, pages, "pages")
print("total", count)
