# bylilia

> A "coming soon" page for bylilia.me while the full site is being made.

## Brand Identity
- Personality: soft, romantic, a little vintage — like a handwritten note pinned to a postage stamp
- Inspiration: a "New Chapter / Coming Soon" stamp design (floral background, stamp, cream card), recolored all in pastel pink
- Colors:
  - Pastel pink background `#F9E1E6` (called "rose")
  - White flower drawings `#FFFFFF`
  - Pastel pink stamp frame `#F5CED8`
  - Cream card `#FBF8EF`
  - Soft charcoal writing `#2E2B29`
  - Deep berry accent for the link `#A8506B` (called "berry")
- Fonts: **Pinyon Script** (the curly "Coming Soon") and **Italiana** (the thin capital letters)

## Pages
- **Homepage** (`/`) - A single centered pink postage stamp on a pastel pink floral background. On a computer, the stamp tilts gently toward the mouse. It says "Coming Soon" and has one link: "say hello on linkedin" (goes to linkedin.com/in/bylilia, opens in a new tab). Nothing else is on the site for now.

## Components
- **FloralBackdrop** (`components/FloralBackdrop.tsx`) - The repeating line drawings of flowers, buds and leafy sprigs behind everything.
- **Stamp** (`components/Stamp.tsx`) - The pink postage stamp with wavy punched edges and a soft shadow.
- **TiltOnHover** (`components/TiltOnHover.tsx`) - Makes the stamp tilt toward the mouse. Phones don't tilt.

## Hosting
- Hosted on GitHub Pages from the GitHub project `liliabenny1602/liliabenny1602.github.io`, at **bylilia.me**.
- The domain lives in `public/CNAME` — don't delete it.
- Every upload to GitHub automatically rebuilds and republishes the site (takes about a minute). The instructions for this are in `.github/workflows/deploy.yml`.

## Recent Changes
- 2026-10-14: Connected the project to GitHub.
- 2026-10-14: Replaced the starter page with the "Coming Soon" stamp page and LinkedIn link.
- 2026-10-14: Switched the colors to pastel pinks, removed the gold pin and star divider, and added the mouse tilt on the stamp.
- 2026-10-14: Set up automatic publishing to bylilia.me through GitHub Pages.

## How to Customize
- To change the colors: edit the color list at the top of `app/globals.css`.
- To change the words: edit `app/page.tsx` ("Coming", "Soon", "say hello on linkedin").
- To change the LinkedIn link: edit the `href` link in `app/page.tsx`.
