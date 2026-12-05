# Chronodisrup

Chronodisrup is an independent technology company co-founded by Disrup and Chrono. Its work spans software engineering, Android and web applications, AI-assisted systems, developer tooling and responsible cybersecurity.

**Website:** https://disrup404.github.io/Chronodisrup-page/  
**GitHub:** https://github.com/disrup404/Chronodisrup-page  
**Founders:** https://github.com/disrup404 · https://github.com/chrono200  
**Contact:** chronodisrup@gmail.com

## Website structure

- `index.html` — Home
- `about.html` — Company and engineering approach
- `services.html` — Capabilities and engagement scope
- `projects.html` — Curated public project catalogue
- `team.html` — Founders
- `contact.html` — Contact
- `privacy.html`, `terms.html` — Legal information
- `thanks.html` — Legacy form confirmation (not indexed)

## Project portfolio and thumbnails

The Work page covers public repositories from both founders. Private repositories are intentionally excluded. Forks, concepts, prelaunch work and in-development applications are labelled rather than represented as finished client deliveries.

Thumbnail slots are reserved in each project card. Add project images under:

`assets/images/projects/<project-slug>.webp`

Current slugs are embedded in each card's `title` attribute and visible placeholder label. Recommended image size: 1200 × 675 (16:9), WebP, compressed for mobile. Replace the placeholder `.work-image` element with an `img` using the same class once the image is ready.

## Hosting: GitHub Pages

The repository's GitHub Pages deployment is configured to publish the root of the `main` branch. The expected public address is:

https://disrup404.github.io/Chronodisrup-page/

The first deployment after a change can take several minutes. Check the repository's **Actions** tab for the `pages build and deployment` run, then visit **Settings → Pages** to confirm the published address. GitHub's setup guide: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## Contact

The contact page opens an email draft addressed to `chronodisrup@gmail.com`. This static site does not collect or store form submissions on a server.

## Local preview

Run a local static server from the repository root:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Project status

This portfolio is a directory of public source repositories and concepts, not a claim that every listed project is commercially released or hosted as a live service. Refer to each repository's README and releases for current build instructions and limitations.
