# lilia benny

> i design, run and grow your brand's online world ♡ — websites, design systems, paid ads and organic content, on retainer.

## Brand Identity
- Personality: soft, romantic and a little whimsical, like a scrapbook made in a daisy meadow. Lowercase writing, gentle and honest.
- Inspiration: a pink fairy-winged oval frame on a blurry daisy meadow, and a scrapbook-style portfolio (cards, paper clips, tape and silver stars on cream paper inside an olive-green border).
- Symbols: only the little symbols from the copy (౨ৎ ୨ৎ ᭪༊ ⟡ ʚ ♡ ʚ♡ɞ). Never emojis.
- Colors:
  - Olive green border around the whole site `#8C9A5B` (moss)
  - Soft off-white page `#F8F5EE` (parchment) and cream cards `#FBF8EF` (paper)
  - Pink cards `#ECC1CD` (petal), deeper pink folder `#D59AAB` (blush)
  - Pale blue cards `#CDDBE7` (sky), sage green cards `#B7C294` (sage), butter yellow `#F4EBBD` (butter)
  - Fairy wing pinks `#F3C3D3` / `#DF8EAB`
  - Soft charcoal writing `#2E2B29` (ink), deep berry for buttons and links `#A8506B` (berry)
- Fonts:
  - **Pinyon Script** (cursive): the "Lilia Benny" name, the page names above each page's headline ("Services", "About", "Contact"), "Coming Soon" and the step numbers. Every word in cursive starts with a capital letter.
  - **Cormorant Garamond**: the big lowercase headlines
  - **Work Sans**: normal reading text and the menu
  - **Courier Prime**: typewriter text (form fields, "good for" notes)
  - Small Noto fonts load only the decorative symbols so they look right on every device.

## Pages
- **Home** (`/`) - A pink folder holding the fairy-winged oval frame, the main headline card with "book a call", a taped meadow photo and a little four-leaf clover, and a taped meadow photo. Then "what i can take off your plate" (three taped notes), "how we work together" (three steps on lined notebook paper), "hi, i'm lilia" (a meadow photo plus a blue card), and a pink postage stamp asking "have a brand world that needs some care?".
- **Services** (`/services`) - Five service cards in pink, blue, cream, sage and butter, each with a "good for" label, plus "not sure what you need?" with a "book a call" button.
- **Work** (`/work`) - **Locked for now.** A pink postage stamp with a padlock, "Coming Soon" and a password box. Nothing is behind the lock: any password just shows "Coming Soon ♡". The finished project folders are saved in `components/WorkProjects.tsx` for when you're ready.
- **About** (`/about`) - "About" in cursive, an intro card, the fairy-winged frame and three "what working with me feels like" notes.
- **Contact** (`/contact`) - A typewriter-style form: name, email, brand and website, what you need help with (tap-to-pick bubbles), what you'd love to change, and "send it over".

- **Style guide** (`/style-guide`) - Hidden page, not in the menu and hidden from Google. Password: **1602**. Shows the logo, colors, fonts, symbols, illustrations, cards and buttons, each with a "download png" button (clear background, high resolution). The lock keeps casual visitors out but isn't a real safe, so don't put secrets there. To change the password, edit `PASSWORD` in `components/StyleGuide.tsx`.

## Components
- **Menu bar** (`components/Nav.tsx`) - home, services, work on the left; "Lilia Benny" in script in the middle; about, contact on the right. On phones it becomes a "menu" button.
- **Footer** (`components/Footer.tsx`) - "lilia benny ౨ৎ freelancer", links to every page plus LinkedIn and your email, and a huge outlined "Lilia Benny" signature.
- **Decorations** (`components/Decor.tsx`) - Fairy wings, oval mirror frame, silver sparkle stars, paper clips, tape, daisies, swirly flourish and the instant photo.
- **Cards, buttons and headings** (`components/Paper.tsx`)
- **Contact form** (`components/ContactForm.tsx`), **Work lock** (`components/WorkLock.tsx`)
- **Stamp** and **TiltOnHover** - The pink postage stamp and the gentle mouse tilt.

## Settings (in `lib/site.ts`)
- `email` — sweetiramisuparfait@gmail.com (shown in the footer and used by the form).
- `formEndpoint` — empty for now. Add a form service link (for example a free Formspree form) so notes land straight in your inbox. Until then, "send it over" opens the visitor's email app with their note addressed to you.
- `bookingUrl` — empty for now. Add a Calendly or Cal.com link; until then "book a call" goes to the contact page.

## Hosting
- The "not secure" warning: GitHub is still issuing the security certificate for bylilia.me. Once it's ready, turn on "Enforce HTTPS" in the GitHub project under Settings → Pages.
- Hosted on GitHub Pages from `liliabenny1602/liliabenny1602.github.io`, at **bylilia.me**.
- The domain lives in `public/CNAME` — don't delete it.
- Every upload to GitHub automatically rebuilds and republishes the site (about a minute).

## Recent Changes
- 2026-10-14: Connected the project to GitHub, made the "Coming Soon" stamp page, set up publishing to bylilia.me.
- 2026-12-03: Replaced the coming-soon page with the full five-page site in a scrapbook-meets-fairy-meadow style, using the website copy. Not uploaded yet — bylilia.me still shows "Coming Soon" until you publish.
- 2026-12-03: Removed the extra little labels (folder tab, typewriter index card, card numbers, photo caption). Page names above headlines are now in cursive. Cursive words are capitalized ("Lilia Benny"). Locked the Work page behind a "Coming Soon" padlock. Added your email.
- 2026-12-03: Removed the line under the homepage headline and squared off the rounded corners (page edge, pink folder, buttons, form bubbles).
- 2026-12-03: Removed the "part marketer, part designer, part linkedin fairy" headline and the "why linkedin fairy?" card from the About page.
- 2026-12-03: Made the homepage headline smaller, like a note. Headlines and lines of text are now one color and one style throughout (no pink words or italic words mixed in).
- 2026-12-03: Added the password-locked style guide at /style-guide with downloadable PNGs of every brand element.
- 2026-12-03: Swapped the plain green square on the homepage for a four-leaf clover, and made the page background whiter.
- 2026-12-03: Menu and footer links are now lowercase ("home", "about"...).
- 2026-12-03: Shortened the footer line to "lilia benny ౨ৎ freelancer".

## How to Customize
- To change colors: edit the color list at the top of `app/globals.css`.
- To change your email, booking link or form service: edit `lib/site.ts`.
- To open the Work page: in `app/work/page.tsx`, swap the lock for the project folders saved in `components/WorkProjects.tsx`, and fill in the [bracket] placeholders.
- To use a real photo instead of the meadow: put it in `public/` and pass `src="/photo.jpg"` to `WingedFrame` or `Polaroid`.
- To change words: each page's text is in its own file in `app/` (for example `app/services/page.tsx`).
