# Montbards brand

The shared brand for the Montbards websites: colour and type tokens, wordmarks, icons and the gold weave. `tokens.json` is the single source; `npm run build` generates the CSS.

## Use

Pin a version tag in each site's `package.json`:

    "@montbards/brand": "github:montbards/brand#v0.1.0"

Then import what the site needs:

    @import "@montbards/brand/tokens.css";       /* hex values */
    @import "@montbards/brand/tokens-hsl.css";   /* "H S% L%" triplets, for shadcn-style sites */

Assets are under `@montbards/brand/assets/` (wordmarks, favicon set, app icons, social avatar, gold weave).

Tokens are prefixed `--brand-`. A site maps its own names onto them, so a brand change is made here once, tagged, and adopted site by site.

## Change the brand

1. Edit `tokens.json` or replace an asset.
2. `npm run build`, commit, and tag a new version (`v0.2.0`).
3. Bump the tag in each site when you are ready.

## Not here

Fonts are loaded in each site from local Fontsource packages (Cormorant Garamond, Source Sans 3), never from Google's hosted stylesheet. Page photographs, layout and copy belong to each site.
