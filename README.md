# eShopping for nopCommerce: documentation

Public documentation for eShopping, the nopCommerce 5.00 theme by PapaThemes, served by GitHub Pages at
<https://nop-eshopping.papathemes.com>.

It is a plain Jekyll site. GitHub Pages builds it from the root of the `main` branch; no Actions workflow is needed.

## Edit content

- Pages are Markdown files in the repository root (`getting-started.md`, `home-page.md`, …). Each begins with `title`, `permalink` and `lead`.
- The menu is `_data/nav.yml`, the live demo stores on `/live-demos/` are `_data/demos.yml`.
- Layout and styles: `_layouts/default.html`, `assets/css/`.
- Words in bold are labels, written exactly as the admin shows them.
- British spelling. The site loads nothing from another host.

## Pictures

JPEG files in `assets/images/`, 200 KB each at most. After one is added or replaced:

```
node scripts/image-sizes.mjs
```

## Build and check

```
gem install jekyll -v 3.10.0
gem install kramdown-parser-gfm webrick
jekyll build
node scripts/check-links.mjs
```
