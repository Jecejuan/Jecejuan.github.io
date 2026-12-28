#!/usr/bin/env python3
"""Build the Graphic Designer CV (PDF + DOCX) from cv-source.json.

    python3 cv-design/build_cv.py

Writes design/Juannico-Al-Qodir-Graphic-Designer-CV.pdf and .docx.
The Video Editor CV at the repo root is never touched.
"""
import json, os, subprocess, html, shutil, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DEST = os.path.join(ROOT, "design")
D = json.load(open(os.path.join(HERE, "cv-source.json")))
ACCENT = "#6268FA"
STEM = "Juannico-Al-Qodir-Graphic-Designer-CV"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

e = html.escape

# ---------------------------------------------------------------- HTML -> PDF
def build_html():
    def job(x):
        return f"""
    <section class="job">
      <div class="jobhead"><h3>{e(x['role'])}</h3><span class="dates">{e(x['dates'])}</span></div>
      <div class="org">{e(x['org'])}</div>
      <p>{e(x['body'])}</p>
      <ul>{''.join(f'<li>{e(b)}</li>' for b in x['bullets'])}</ul>
    </section>"""

    def award(a, small=False):
        return f"""<li class="{'aw small' if small else 'aw'}"><span class="place">{e(a['place'])}</span>
        <span class="atitle">{e(a['title'])}</span>
        <span class="aorg">{e(a['org'])} &middot; {e(a['year'])}</span></li>"""

    return f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>{e(D['name'])} — Graphic Designer CV</title>
<style>
@page {{ size: A4; margin: 14mm 15mm; }}
* {{ box-sizing: border-box; }}
html, body {{ margin: 0; padding: 0; }}
body {{ font-family: "Helvetica Neue", Helvetica, Arial, sans-serif; font-size: 9.6pt; line-height: 1.45; color: #16161a; }}
h1 {{ font-size: 21pt; letter-spacing: .02em; margin: 0 0 1mm; font-weight: 700; }}
.headline {{ font-size: 10.6pt; color: {ACCENT}; font-weight: 600; margin: 0 0 1.6mm; letter-spacing: .01em; }}
.contact {{ font-size: 8.9pt; color: #44454c; margin: 0; }}
.contact a {{ color: #44454c; text-decoration: none; }}
.contact .sep {{ color: #b9bac2; padding: 0 1.4mm; }}
.rule {{ height: 1.6pt; background: {ACCENT}; margin: 3.4mm 0 4mm; }}
h2 {{ font-size: 9.4pt; letter-spacing: .12em; text-transform: uppercase; margin: 5mm 0 2mm;
     padding-bottom: 1.1mm; border-bottom: .6pt solid #d9dae2; color: #16161a; }}
h2:first-of-type {{ margin-top: 0; }}
p {{ margin: 0 0 1.6mm; text-align: justify; }}
.job {{ margin-bottom: 3.6mm; page-break-inside: avoid; }}
.jobhead {{ display: flex; justify-content: space-between; align-items: baseline; gap: 4mm; }}
h3 {{ font-size: 10.2pt; margin: 0; font-weight: 700; }}
.dates {{ font-size: 8.6pt; color: #5c5d66; white-space: nowrap; }}
.org {{ font-size: 9.2pt; color: {ACCENT}; font-weight: 600; margin: .3mm 0 1.3mm; }}
ul {{ margin: 0; padding-left: 4.2mm; }}
li {{ margin-bottom: .5mm; }}
ul.awards {{ list-style: none; padding: 0; margin: 0; }}
li.aw {{ margin-bottom: 1.9mm; page-break-inside: avoid; }}
li.aw .place {{ font-weight: 700; color: {ACCENT}; }}
li.aw .atitle {{ font-weight: 600; }}
li.aw .aorg {{ display: block; font-size: 8.7pt; color: #5c5d66; }}
li.aw.small {{ margin-bottom: 1.4mm; }}
.sub {{ font-size: 8.6pt; letter-spacing: .08em; text-transform: uppercase; color: #5c5d66; margin: 2.6mm 0 1.4mm; }}
.tags {{ margin: 0; padding: 0; list-style: none; }}
.tags li {{ display: inline-block; margin: 0 1.4mm 1.4mm 0; padding: .9mm 2.2mm;
            border: .6pt solid #d9dae2; border-radius: 2mm; font-size: 8.9pt; }}
.tags.soft li {{ border-color: {ACCENT}; color: {ACCENT}; }}
.edu h3 {{ font-size: 9.8pt; }}
.edu .org {{ color: #44454c; font-weight: 400; }}
a.pf {{ color: {ACCENT}; text-decoration: none; font-weight: 600; }}
</style></head><body>
<h1>{e(D['name'])}</h1>
<p class="headline">{e(D['headline'])}</p>
<p class="contact">{'<span class="sep">|</span>'.join(e(c) for c in D['contact'])}<span class="sep">|</span><a class="pf" href="{D['portfolio']}">{e(D['portfolio'])}</a></p>
<div class="rule"></div>

<h2>Professional Summary</h2>
<p>{e(D['summary'])}</p>

<h2>Professional Experience</h2>
{''.join(job(x) for x in D['experience'])}

<h2>Awards &amp; Recognition</h2>
<ul class="awards">{''.join(award(a) for a in D['awards'])}</ul>
<p class="sub">Additional creative achievements</p>
<ul class="awards">{''.join(award(a, True) for a in D['awards_secondary'])}</ul>

<h2>Design Skills</h2>
<ul class="tags soft">{''.join(f'<li>{e(s)}</li>' for s in D['skills'])}</ul>

<h2>Software</h2>
<ul class="tags">{''.join(f'<li>{e(s)}</li>' for s in D['software'])}</ul>

<h2>Education</h2>
<section class="edu">
  <h3>{e(D['education']['degree'])}</h3>
  <div class="org">{e(D['education']['detail'])}</div>
</section>
</body></html>"""

def build_pdf():
    tmp = tempfile.mkdtemp()
    src = os.path.join(tmp, "cv.html")
    open(src, "w").write(build_html())
    out = os.path.join(DEST, STEM + ".pdf")
    subprocess.run([CHROME, "--headless", "--disable-gpu", "--no-pdf-header-footer",
                    f"--print-to-pdf={out}", "file://" + src], check=True,
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    shutil.rmtree(tmp)
    print("PDF  ->", out)

# ------------------------------------------------------------------- DOCX
def build_docx():
    from docx import Document
    from docx.shared import Pt, Mm, RGBColor
    from docx.enum.text import WD_ALIGN_PARAGRAPH
    from docx.enum.section import WD_SECTION
    from docx.oxml.ns import qn
    from docx.oxml import OxmlElement

    AC = RGBColor(0x62, 0x68, 0xFA)
    GREY = RGBColor(0x5C, 0x5D, 0x66)
    doc = Document()
    s = doc.sections[0]
    s.page_width, s.page_height = Mm(210), Mm(297)
    s.top_margin = s.bottom_margin = Mm(14)
    s.left_margin = s.right_margin = Mm(15)
    st = doc.styles["Normal"]
    st.font.name = "Calibri"; st.font.size = Pt(9.5)
    st.element.rPr.rFonts.set(qn("w:eastAsia"), "Calibri")
    st.paragraph_format.space_after = Pt(3)
    st.paragraph_format.line_spacing = 1.08

    def para(text="", size=9.5, bold=False, color=None, align=None, after=3, before=0, italic=False):
        p = doc.add_paragraph()
        p.paragraph_format.space_after = Pt(after)
        p.paragraph_format.space_before = Pt(before)
        if align: p.alignment = align
        if text:
            r = p.add_run(text); r.bold = bold; r.italic = italic
            r.font.size = Pt(size)
            if color is not None: r.font.color.rgb = color
        return p

    def hrule(p, color="6268FA", size="12"):
        pPr = p._p.get_or_add_pPr(); b = OxmlElement("w:pBdr"); bo = OxmlElement("w:bottom")
        bo.set(qn("w:val"), "single"); bo.set(qn("w:sz"), size); bo.set(qn("w:space"), "2")
        bo.set(qn("w:color"), color); b.append(bo); pPr.append(b)

    def h2(text):
        p = para(text.upper(), size=9, bold=True, before=9, after=3)
        p.runs[0].font.color.rgb = RGBColor(0x16, 0x16, 0x1A)
        hrule(p, "D9DAE2", "6")

    # header
    para(D["name"], size=20, bold=True, after=1)
    para(D["headline"], size=10.5, bold=True, color=AC, after=2)
    c = doc.add_paragraph(); c.paragraph_format.space_after = Pt(4)
    for i, t in enumerate(D["contact"]):
        if i: c.add_run("  |  ").font.size = Pt(8.5)
        r = c.add_run(t); r.font.size = Pt(8.5); r.font.color.rgb = GREY
    c.add_run("  |  ").font.size = Pt(8.5)
    r = c.add_run(D["portfolio"]); r.font.size = Pt(8.5); r.font.color.rgb = AC; r.bold = True
    hrule(c, "6268FA", "12")

    h2("Professional Summary")
    para(D["summary"], align=WD_ALIGN_PARAGRAPH.JUSTIFY)

    h2("Professional Experience")
    for x in D["experience"]:
        p = doc.add_paragraph(); p.paragraph_format.space_after = Pt(0); p.paragraph_format.space_before = Pt(5)
        r = p.add_run(x["role"]); r.bold = True; r.font.size = Pt(10)
        r = p.add_run("   " + x["dates"]); r.font.size = Pt(8.5); r.font.color.rgb = GREY
        para(x["org"], size=9, bold=True, color=AC, after=2)
        para(x["body"], align=WD_ALIGN_PARAGRAPH.JUSTIFY, after=2)
        for b in x["bullets"]:
            bp = doc.add_paragraph(b, style="List Bullet")
            bp.paragraph_format.space_after = Pt(0)
            bp.paragraph_format.left_indent = Mm(5)
            bp.runs[0].font.size = Pt(9.5)

    h2("Awards & Recognition")
    def aw(a, after=3):
        p = doc.add_paragraph(); p.paragraph_format.space_after = Pt(0); p.paragraph_format.space_before = Pt(2)
        r = p.add_run(a["place"] + " — "); r.bold = True; r.font.color.rgb = AC; r.font.size = Pt(9.5)
        r = p.add_run(a["title"]); r.bold = True; r.font.size = Pt(9.5)
        q = doc.add_paragraph(); q.paragraph_format.space_after = Pt(after)
        r = q.add_run(f"{a['org']} · {a['year']}"); r.font.size = Pt(8.5); r.font.color.rgb = GREY
    for a in D["awards"]: aw(a)
    para("ADDITIONAL CREATIVE ACHIEVEMENTS", size=8.5, bold=True, color=GREY, before=5, after=1)
    for a in D["awards_secondary"]: aw(a, after=2)

    h2("Design Skills")
    para(" · ".join(D["skills"]))

    h2("Software")
    para(" · ".join(D["software"]))

    h2("Education")
    para(D["education"]["degree"], size=9.8, bold=True, after=0)
    para(D["education"]["detail"], size=9, color=GREY)

    out = os.path.join(DEST, STEM + ".docx")
    doc.save(out)
    print("DOCX ->", out)

if __name__ == "__main__":
    os.makedirs(DEST, exist_ok=True)
    build_pdf()
    build_docx()
