# Junwen Huang — personal website

A static academic homepage served by GitHub Pages. The published HTML, CSS, and
JavaScript are committed to the repository, so deployment needs no package manager
or build service. Existing project pages keep their own assets and URLs.

## Structure

```text
data/publications.json   Publication titles, ordered authors, venues, project URLs, teasers
templates/index.html    Homepage biography, research interests, and activities
scripts/build.py        Generates index.html using Python's standard library
index.html              Generated homepage committed for GitHub Pages
assets/css/home.css     Homepage styles, including responsive layouts
assets/css/booking.css  Booking page styles
assets/js/booking.js    Booking language switching and Cal.com integration
booking.html            Booking page markup
assets/images/          Official university logos
web_pic/                Profile photo, favicon, and publication teasers
projects/               Standalone research project pages
```

## Update the homepage

1. Edit `templates/index.html` for biography, research interests, or activities.
2. Edit `data/publications.json` for publications. Entries appear in file order.
   Use the full author list; append `*` or `†` to names when applicable and explain
   the markers in `note`. Junwen Huang's name is highlighted automatically.
   Set `url` to the project's page or paper page; each entry has one Project Link.
3. Put teaser images in `web_pic/`, provide meaningful `image_alt` text, and set
   `image_width` / `image_height` to the image's original pixel dimensions.
4. Generate and verify the published page with Python 3.9 or newer:

   ```sh
   python3 scripts/build.py
   python3 scripts/build.py --check
   ```

The build checks required fields, duplicate publication IDs, HTTPS links, and local
image paths. Commit the generated `index.html` together with source changes.
Do not edit generated publication markup directly.

## Preview locally

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000/>. The homepage works without JavaScript and without
third-party fonts or icon libraries. The booking page embeds Cal.com and therefore
requires an internet connection for the calendar.

## Publish

Push the reviewed changes to the branch configured for GitHub Pages in the
repository's **Settings → Pages**. Existing project URLs remain unchanged. Update
the homepage's `lastmod` in `sitemap.xml` when changing its content.

## Image sources

- Metric-VLA thumbnail: provided by Junwen Huang; stored without modification.
- BOP-Refer thumbnail: provided by Junwen Huang; stored without modification.
- TUM logo: the blue TUM web logo distributed with
  <https://colin-de.github.io/Metric-VLA/>.
- Cambridge logo: the complete official logo from <https://www.cam.ac.uk/>.

University logos retain their original artwork and proportions. Other research
images belong to their respective authors.
