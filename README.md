# Travis Cao — personal website

Personal website for Travis Cao (Shengyang Cao), Product Adoption Lead
and Team Lead at Epic. The site hosts a short bio, a research page
(`hoo`), and archived teaching materials from UW–Madison courses
(2019–2023).

## Building locally

Requires Ruby 3.4 (the GitHub Actions workflow builds with Ruby 3.4;
Ruby 3.1 is end-of-life and no longer supported — see D1).

```sh
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000/.

## Deployment

The site is built and deployed by GitHub Actions
(`.github/workflows/jekyll.yml`): on every push to `master` (and on pull
requests, build-only), Jekyll 4.x builds the site from source and deploys
the `_site/` output to GitHub Pages. This is **not** the built-in Pages
build (which uses Jekyll 3.x in safe mode) and the site is **not** served
from committed build output.

`_site/` and `vendor/` are generated files and are **not committed**
(they are in `.gitignore`). Do not commit a local build: a local
`jekyll serve` build bakes localhost (`0.0.0.0`, port 4000) URLs into
the output, which is how broken localhost links ended up on the live
site before. The workflow fails the build if a localhost URL appears
anywhere in `_site/`.

## Teaching materials

Teaching pages are archived per term (`archived: true` in front matter).
The per-course pages include a client-side password gate
(`_includes/teaching/encrypted-*.html`). That gate is a client-side gate
only — the PDFs under `downloads/teaching/` are public files served by
this public site. Decided 2026-12-09 (audit finding S10): the materials
stay public; the gates were left in place at Travis's request, and
nothing has been deleted or moved.

## Content Security Policy

The site sends a Content Security Policy via a `<meta>` tag in
`_layouts/default.html` (audit finding S9). GitHub Pages cannot set
response headers, so the meta tag is the only mechanism available;
`frame-ancestors` and reporting directives are not supported in a meta
CSP and are omitted. There is no other inline script, style, or event
handler on the site — the only inline code is in the seven encrypted
teaching includes, and each of their inline scripts/styles is
allowlisted in the CSP by its SHA-256 hash, so the password gates keep
working.

**Maintenance warning:** re-encrypting a teaching page changes its
decrypt-script hash, and the password form will then stop working (the
browser blocks the changed script). After any re-encryption, recompute
the SHA-256 hashes of the changed include and update the CSP meta tag
in `_layouts/default.html`.

## Open items

- **No CV is hosted in this repo (confirmed 2026-12-08); the home page
  bio + LinkedIn is the current CV surface** (audit finding C1).

Made by [Mediumish theme](https://github.com/wowthemesnet/mediumish-theme-jekyll/)
