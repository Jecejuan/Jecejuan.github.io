#!/usr/bin/env python3
"""Generate design/js/data.js from image-manifest.json plus the written copy below.
Run once after build_images.py. After that data.js can simply be edited by hand."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
M = json.load(open(os.path.join(HERE, "image-manifest.json")))

ALT = {
"retail": ["Black Friday shoe outlet post built around a price-tag device and diagonal ribbons",
 "Black Friday shoe outlet post in red and black with a bold offer lockup",
 "Black Friday fashion drop post with a stacked photo-frame grid",
 "Winter Magic outfit post with three polaroid-style frames on deep green",
 "Black Friday Blowout portrait post with repeated type and angled ribbons"],
"food": ["Street food menu post split on a diagonal in orange and white",
 "Street food saver post with a serif headline over a kitchen photograph",
 "Cake Moment portrait post with script type over a dark table setting",
 "Croissant Hour story with oversized stencil type on cobalt blue",
 "Dinner combo deal story in orange with a cut-out burger"],
"beauty": ["Full spa ritual post with an organic photo mask and serif type",
 "Daily moisturiser range post with a soft green callout system",
 "SPF explainer portrait post with numbered points on a sand background",
 "Serum testimonial story with a hand-drawn arrow annotation",
 "Holiday skincare sale story with botanical framing",
 "Personal trainer course post with a bold two-line headline and a checklist"],
"home": ["Bedroom furniture collection post with labelled product callouts",
 "Apartment goals post with a phone mockup on a diagonal colour block",
 "Seasonal plumbing service post with a circular photo inset",
 "Big Cool Sale air-conditioner portrait post with a checklist panel",
 "Property buying checklist portrait post with a numbered bar",
 "Window cleaning story with curved shapes and a cut-out figure"],
"editorial": ["Flash deal story with annotated product callout lines",
 "Old Money Aesthetic story with layered serif and script type",
 "Travel collage story built from taped photo cards on a grid",
 "Fashion picks story with a four-up photo mosaic",
 "Five tips story with arrow ornaments and a duotone portrait",
 "Five simple habits story with a checklist over a lifestyle photograph",
 "Spring collection story with condensed display type and a tilted photo frame"],
"festive": ["Merry Christmas story with snowflake ornaments and script type",
 "Happy New Year story with gold script on a red ribbon field",
 "Fire Horse starter kit story with a symmetrical illustrated crest",
 "Spring Festival sale story with lantern and cloud motifs",
 "Pick a Card post with illustrated tarot cards and a zodiac border",
 "Christmas flash sale story with a chequered border and a snow edge",
 "Thanksgiving cafe night story with an illustrated autumn garland"],
"ambetas": ["Product hero post introducing the supplement, with a benefit checklist and trust badges",
 "Benefits post setting four of the product's stated claims beside the bottle on a blue gradient",
 "POV-format post about discomfort from sitting too long, with a cut-out figure on violet",
 "Reasons-to-switch post pairing a five-point checklist with a glossy product render",
 "Educational post asking why the condition recurs, with a practitioner holding the product",
 "Product introduction post with a presenter, a five-point checklist and a soft violet field",
 "FAQ post built as a question-and-answer card stack over a clinical photograph",
 "Testimonial-format post with the product held to camera and a conversational headline",
 "Symptom awareness post with four labelled consequence chips arranged around a portrait"],
"lumea": ["Benefits post on vitamin C, with a tick list beside a close-cropped portrait",
 "Hydrating toner product post with layered display type and a stone plinth",
 "Brand voice post about consistency, shot as a mirror reflection",
 "Full range flat lay with the four products and a two-line statement headline",
 "Brand voice post set over a soft-focus skin close-up",
 "Barrier moisturiser product post with an ingredient tag and price lockup",
 "Routine order post numbering the five steps over a serum application shot",
 "Serum product post with an oversized italic wordmark and an ingredient tag",
 "Starter kit post with annotated product callouts and a bundle price"],
"donatin": ["Value box promo post with a thirty-piece donut box and a large price lockup",
 "Lifestyle post pairing donuts with morning coffee inside a heart-shaped light",
 "Three tips for storing donuts, as a numbered list over a chocolate and nut close-up",
 "Customer review post with a five-star quote card over a candid eating shot",
 "Best seller of the week post placing the top three flavours on a podium",
 "Flavour poll post with four labelled cards and matching ingredient icons",
 "Buy five get one free opening promo built on a stacked donut tower",
 "Process post on why the donuts stay light, with a handwritten checklist",
 "Grand opening announcement with an oversized donut and the location line"],
"desain101": ["Carousel cover reading: your design can look cleaner without changing anything",
 "Slide reading: a grid doesn't mean your design has to feel rigid",
 "Slide reading: find one invisible line that connects your elements",
 "Slide reading: if the grid works, the design should still feel organised without it",
 "Carousel cover reading: the same photo can feel completely different",
 "Slide reading: you don't always need to show the whole subject",
 "Slide reading: ask what people should notice first",
 "Slide reading: an unfinished photo isn't necessarily a bad photo"],
}

COPY = [
 dict(slug="ambetas", title="AmbeTas", kicker="Client campaign \u00b7 9 posts",
      kind="Freelance client work", layout="feature",
      direction="A trust-led health system: a deep blue-to-violet brand field, rounded checklist modules, a fixed row of certification and delivery badges, and product renders kept glossy and central so the packaging stays recognisable at feed size.",
      objective="A product education campaign for an Indonesian herbal supplement, spanning benefit explainers, FAQ, POV and testimonial formats so one visual system carries across every post type.",
      contribution="Layout system, typographic hierarchy, the checklist and badge components, colour direction and final artwork across the set."),
 dict(slug="retail", title="Seasonal Retail Campaigns", kicker="Campaign set",
      kind="VistaCreate contributor templates", layout="campaign",
      direction="High-contrast promotional typography, diagonal ribbons and framed product photography — built so a discount reads from a thumb-scroll away.",
      objective="Give retail accounts a seasonal sale set that stays recognisable across Black Friday, winter and spring drops.",
      contribution="Layout, typography, colour direction and export for every size in the set."),
 dict(slug="food", title="Food & Hospitality", kicker="Multi-format set",
      kind="VistaCreate contributor templates", layout="stack",
      direction="Appetite-led colour, cut-out food photography and a split between confident display type and quieter serif editorial.",
      objective="Cover the range a cafe or restaurant actually posts: menu announcements, offers and event nights.",
      contribution="Concept, composition, type pairing and the cut-out treatment on each dish."),
 dict(slug="beauty", title="Beauty, Wellness & Fitness", kicker="Product set",
      kind="VistaCreate contributor templates", layout="grid",
      direction="Soft neutral grounds, organic photo masks and annotation-style callouts that explain a product without crowding it.",
      objective="Let beauty, wellness and fitness accounts present a range, a routine or a single hero offer within one visual family.",
      contribution="Layout system, callout language, colour and typographic hierarchy."),
 dict(slug="home", title="Home, Interiors & Services", kicker="Industry set",
      kind="VistaCreate contributor templates", layout="grid",
      direction="Structured panels, checklists and device mockups — information-dense layouts kept legible through strict spacing.",
      objective="Serve service businesses whose posts have to carry specifics: what is included, what it costs, what to book.",
      contribution="Grid construction, information hierarchy, iconography placement and final artwork."),
 dict(slug="editorial", title="Editorial Lifestyle Stories", kicker="Story set",
      kind="VistaCreate contributor templates", layout="story",
      direction="Full-bleed 9:16 compositions with layered type, taped photo cards, arrows and annotation marks borrowed from print editorial.",
      objective="Give lifestyle accounts story templates that feel art-directed rather than filled in.",
      contribution="Visual direction, layering, type composition and ornament design across the set."),
 dict(slug="festive", title="Festive & Celebration", kicker="Seasonal set",
      kind="VistaCreate contributor templates", layout="story",
      direction="Ornamental borders, illustrated motifs and script-and-serif pairings tuned to each celebration rather than one generic holiday look.",
      objective="Cover Christmas, New Year and Lunar New Year with designs that read as specific to the occasion.",
      contribution="Illustrated ornament, border systems, type pairing and colour for each occasion."),
 dict(slug="lumea", title="LUM\u00c9A", kicker="Personal project \u00b7 Brand concept",
      kind="Personal concept project \u2014 invented brand", layout="campaign",
      direction="Quiet-luxury restraint: warm neutral grounds, a high-contrast display serif answered by an italic cut, generous negative space, and product photography lit like still life. One line \u2014 skin that speaks for itself \u2014 anchors every frame.",
      objective="A complete Instagram identity for an invented skincare label: product launches, range shots, routine education and brand-voice posts that hold together as a single feed.",
      contribution="Invented the brand, its name, tagline, type system, colour and art direction, then designed the full set of posts."),
 dict(slug="donatin", title="DONATIN", kicker="Personal project \u00b7 Brand concept",
      kind="Personal concept project \u2014 invented brand", layout="grid",
      direction="Loud, warm and appetite-driven: extruded display type with a heavy outline, a single orange brand field, and cut-out product photography that pushes past its frame.",
      objective="A launch feed for an invented donut shop \u2014 offers, best sellers, process posts, a flavour poll and a grand opening \u2014 written and designed as one campaign rather than nine separate posts.",
      contribution="Brand name, type treatment, colour system, the Indonesian copywriting and every post design."),
 dict(slug="desain101", title="Desain 101", kicker="Personal project \u00b7 2 carousels",
      kind="Personal project for my own account", layout="carousel",
      direction="A deliberately restrained monochrome system with one lilac accent, so the carousels demonstrate the typographic discipline they are describing.",
      objective="Educational Instagram carousels about graphic design fundamentals \u2014 grids, and cropping as a design decision \u2014 published on my own account.",
      contribution="Written, designed and published end to end: topic, copy, type system and layout."),
]

def fmt(w, h):
    r = w / h
    return "Instagram Post 1080\u00d71080" if abs(r-1) < .02 else ("Portrait Post 1080\u00d71350" if abs(r-.8) < .02 else "Story 1080\u00d71920")

out = []
for c in COPY:
    items = []
    for i, it in enumerate(M[c["slug"]]):
        items.append({"base": it["base"], "w": it["w"], "h": it["h"],
                      "format": fmt(it["w"], it["h"]), "alt": ALT[c["slug"]][i]})
    c = dict(c); c["items"] = items
    fs = []
    for it in items:
        f = it["format"].split(" 1080")[0]
        if f not in fs: fs.append(f)
    c["formats"] = fs
    out.append(c)

js = "/* Portfolio data. Edit this file to add, remove or re-word work.\n" \
     "   Each collection: slug, title, kicker, kind, layout, direction, objective,\n" \
     "   contribution, formats, items[{base,w,h,format,alt}].\n" \
     "   Artwork lives at img/<base>-540.webp (thumb) and img/<base>-1080.webp (full). */\n" \
     "window.WORK = " + json.dumps(out, indent=2, ensure_ascii=False) + ";\n"
open(os.path.join(ROOT, "design", "js", "data.js"), "w").write(js)
print("wrote design/js/data.js —", len(out), "collections,", sum(len(c["items"]) for c in out), "artworks")
