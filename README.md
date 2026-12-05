# Chronodisrup

Chronodisrup is an independent technology company focused on software engineering, digital products, cybersecurity and practical AI solutions.

**Live site:** https://chronodisrup.netlify.app/  
**Repository:** https://github.com/disrup404/Chronodisrup-page  
**Contact:** chronodisrup@gmail.com

## Website

This is a static, multi-page HTML/CSS/JavaScript website. It has no package manager, framework build, or server-side runtime requirement.

### Pages

- `/` — Home
- `/about.html` — Company
- `/services.html` — Services
- `/projects.html` — Projects
- `/team.html` — Team
- `/contact.html` — Contact
- `/privacy.html` — Privacy notice
- `/terms.html` — Website terms
- `/thanks.html` — Contact-form confirmation (not indexed)

### Project structure

```
.
├── index.html
├── about.html
├── services.html
├── projects.html
├── team.html
├── contact.html
├── privacy.html
├── terms.html
├── thanks.html
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   └── images/chronodisrup-logo.png
├── netlify.toml
├── robots.txt
└── sitemap.xml
```

Keep the lowercase `assets/css` and `assets/js` paths. Netlify's Linux build environment is case-sensitive. The older uppercase asset folders are not part of the current site.

## Deployment on Netlify

The repository is configured for a root-level static deployment in `netlify.toml`:

- **Repository:** `disrup404/Chronodisrup-page`
- **Production branch:** `main`
- **Base directory:** repository root (leave blank in the Netlify UI)
- **Build command:** none
- **Publish directory:** `.` (repository root)

With Git-based continuous deployment enabled, a new commit pushed to `main` should trigger a production deploy. In Netlify, verify that this exact repository is connected and that `main` is selected as the production branch. If the published site does not update after a successful GitHub push, check the Netlify Deploys page for the commit being built, confirm builds are active, and trigger a deploy after correcting the connection or settings.

Netlify build settings are managed under **Project configuration → Developer settings → Continuous deployment → Build settings**. The production branch is configured under **Project configuration → Developer settings → Continuous deployment → Branches and deploy contexts**.

## Contact form

The contact form uses Netlify Forms (`data-netlify="true"`) and redirects to `thanks.html`. Form submissions are captured only when the site is built and published by Netlify with form detection enabled. Confirm the form appears under the site's **Forms** area after deployment and test it with a real submission. The form does not send through a custom backend.

## Search indexing

- `robots.txt` permits crawling and points crawlers to `sitemap.xml`.
- `sitemap.xml` lists the public pages only.
- The thank-you page is marked `noindex`.
- Each public HTML page has a canonical URL and page-specific metadata.

After deployment, submit `https://chronodisrup.netlify.app/sitemap.xml` in Google Search Console and inspect the homepage and key service pages.

## Local preview

Open the repository in a local static server. For example, with Python installed:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Before announcing a launch

- Confirm founder names, roles and biographies on the Team page.
- Verify that every project description reflects work that can be publicly shown and accurately describes its status.
- Confirm the contact form appears in Netlify Forms and delivers submissions to the account.
- Review the privacy notice and terms for the company's actual practices and applicable legal requirements.
- Check all pages on mobile and desktop after the production deploy.
