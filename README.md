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
