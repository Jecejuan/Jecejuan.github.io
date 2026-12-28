# jecejuan.github.io

Juannico Al Qodir — portfolio and CV. Static site: no build step, no dependencies, no paid services.

```
index.html                 the portfolio
cv.html                    the CV as a readable web page
Juannico-Al-Qodir-CV.pdf   the CV as a PDF
css/site.css               styles
js/site.js                 behaviour (grid, player, scroll motion)
js/data.js                 the project catalogue — edit this to add or change work
img/                       cover frames, 420w and 720w WebP per project
.nojekyll                  tells GitHub Pages to serve the files as they are
```

Live at **https://jecejuan.github.io/**

## Deploying it the first time

This folder is already a git repository with one commit ready to go. Two steps are left, and only
you can do them because they need your GitHub login.

**1. Create the repository.** Go to https://github.com/new and create it with these exact settings:

| Field | Value |
| --- | --- |
| Repository name | `Jecejuan.github.io` |
| Visibility | **Public** |
| Initialise with README / .gitignore / licence | **leave all unticked** |

The name has to match your username followed by `.github.io`. That is what makes the site live at
`https://jecejuan.github.io/` rather than under a subfolder.

**2. Push.** From this folder:

```bash
./deploy.sh
```

It adds the remote, pushes to `main`, and prints the URL. Git will ask for your GitHub username and
a password — for the password use a **personal access token**, not your account password
(https://github.com/settings/tokens → Generate new token (classic) → tick `repo` → copy it).

GitHub Pages turns itself on automatically for a `username.github.io` repository. The site is
usually live within a minute; the first build can take up to ten.

### If you would rather not use the terminal

Create the repository as above, then on its page choose **uploading an existing file**, drag in
everything from this folder (including the `css`, `js` and `img` folders), and commit. Same result.

## Updating it later

```bash
git add -A
git commit -m "What changed"
git push
```

The URL never changes, so any CV you have already sent out keeps working.

## Replacing the CV

The CV is generated from one source file so the PDF, the DOCX and the web version can never drift
apart. Edit `../cv/cv-source.json`, then:

```bash
python3 ../cv/build_cv.py "https://jecejuan.github.io/" ../cv/dist
cp ../cv/dist/Juannico-Al-Qodir-CV.pdf ../cv/dist/cv.html .
git add -A && git commit -m "Update CV" && git push
```

## Adding work

`js/data.js` holds one entry per project: Instagram reel id, title, client, category, role,
contribution and description. Add an entry, drop matching `img/<id>-420.webp` and
`img/<id>-720.webp` cover frames beside it, and the grid picks it up.

## Video playback

Each project opens in a lightbox. On GitHub Pages the Instagram player is embedded and plays in the
page. On `claude.ai` third-party frames are blocked by that platform, so the lightbox shows the full
cover frame plus a direct link instead. `js/site.js` detects the host and switches automatically.

---

## Graphic Design portfolio — `/design/`

A second, separately positioned portfolio for the Graphic Designer / Social Media Designer track,
live at **https://jecejuan.github.io/design/**. It shares the repository and the brand, but has its
own design language, its own CV and its own URL. The Video Editor site at the root is unaffected and
keeps working exactly as before.

```
design/index.html                                 the graphic design portfolio
design/css/design.css                             styles (light + dark themes)
design/js/data.js                                 the work catalogue — edit to add or change work
design/js/profile.js                              about, experience, awards, skills, process, contact
design/js/app.js                                  behaviour (render, theme, lightbox, motion)
design/img/                                       optimised WebP artwork, 540w and 1080w per design
design/Juannico-Al-Qodir-Graphic-Designer-CV.pdf  the graphic design CV
design/Juannico-Al-Qodir-Graphic-Designer-CV.docx the same CV, editable
cv-design/                                        build sources for the above
```

The two CVs are completely separate files on separate paths. Updating one never touches the other:

| | Video Editor | Graphic Designer |
| --- | --- | --- |
| Site | `/` | `/design/` |
| CV | `Juannico-Al-Qodir-CV.pdf` | `design/Juannico-Al-Qodir-Graphic-Designer-CV.pdf` |
| Source | `../cv/cv-source.json` | `cv-design/cv-source.json` |

### Updating the Graphic Designer CV

Edit `cv-design/cv-source.json`, then:

```bash
python3 cv-design/build_cv.py
git add -A && git commit -m "Update graphic design CV" && git push
```

That rebuilds both the PDF and the DOCX from the same source, so they can never disagree.

### Adding or changing work

`design/js/data.js` holds one entry per collection: `slug`, `title`, `kicker`, `kind` (the work
classification shown on the site), `layout`, `direction`, `objective`, `contribution`, and an
`items` array of `{base, w, h, format, alt}`. Drop matching `design/img/<base>-540.webp` and
`design/img/<base>-1080.webp` beside it and the page picks it up.

To re-run the whole asset pipeline from the originals (which are never modified):

```bash
python3 cv-design/build_images.py && python3 cv-design/gen_data.py
```

`cv-design/selection.json` is the list of source artworks per collection. `build_images.py` reads
them from three places and writes optimised copies into `design/img/`:

| Prefix | Source folder | Used by |
| --- | --- | --- |
| `SQ` `VT` `ST` | `~/Documents/JECE STD/PORTO VISTA` | the six VistaCreate template collections |
| `P101` | `~/Documents/JECE STD/PERSONAL PROJECT/jecejuan` | Desain 101 |
| `BR` | `~/Downloads/DUMMY` | the AmbeTas client campaign, and the LUMÉA and DONATIN brand concepts |

**The `BR` folder sits in Downloads, which is not a safe long-term home.** Move it somewhere
permanent — `~/Documents/JECE STD/PERSONAL PROJECT/` alongside the others would be consistent — and
update the `BRANDS` path at the top of `cv-design/build_images.py` to match. The optimised copies
already committed under `design/img/` keep working either way; only a rebuild would break.

### Layouts available

`layout` in `data.js` picks how a collection is presented: `campaign` (one hero plus a staggered
grid), `stack` (two halves then three thirds), `grid` (three columns with offsets), `story`
(horizontal snap rail for 9:16 work), `carousel` (slide track with arrow controls), `feature`
(a descending ladder — two halves, three thirds, four quarters — which fills exactly for nine posts).

`kind` is the work classification printed on the collection, and it must match the piece's verified
origin: `Freelance client work`, `VistaCreate contributor templates`, or
`Personal concept project — invented brand`. Nothing is labelled client work without confirmation.

### Themes

Light and dark are both fully designed. The visitor's choice is stored in `localStorage` under
`jc-design-theme`; with nothing stored the operating system preference wins. Artwork is never
recoloured or inverted in either theme.
