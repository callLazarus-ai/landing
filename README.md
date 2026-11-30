# Lazarus.ai landing page

Static marketing site for Lazarus.ai. Plain HTML, CSS and JavaScript: no framework, no build step, no server code.

## Files

```
index.html             The page: markup, styles, and the small script that runs the animations and dashboard demo
vercel.json            Vercel settings (clean URLs, caching for /assets)
favicon.svg            Browser tab icon (horizon seal)
favicon-32.png         Fallback tab icon
apple-touch-icon.png   Home screen icon for iPhone and iPad
og-image.jpg           Preview image shown when the link is shared
assets/img/            Background textures (WebP)
assets/fonts/          Instrument Sans, Inter and Caveat (self-hosted, so no Google Fonts request)
```

## Run it locally

Open `index.html` in a browser, or serve the folder:

```
npx serve .
```

## Deploy on Vercel

1. In Vercel, choose **Add New → Project** and import this GitHub repository.
2. Framework preset: **Other**. Leave the build command and output directory empty.
3. Deploy. Every push to `main` redeploys automatically.
4. To use your own domain, add it under the project's **Domains** settings and point your DNS records where Vercel tells you.

After the domain is live, change the two `og:image` / `twitter:image` tags in `index.html` from `/og-image.jpg` to the full URL (for example `https://yourdomain.com/og-image.jpg`). Some sites that show link previews require a full URL.

## Before going public

The design is finished. The content and legal items below still need to be done before the URL is shared publicly.

**Placeholders to fill in** (search `index.html` for the brackets):
- `[Founder name]`
- `[PHONE]` (two places)
- `[MAILING ADDRESS]`
- `[Partner firm name]` (dashboard demo)
- `[State-specific disclosures pending compliance review.]` (footer)

**Buttons that need somewhere to go:**
- "Respond to your letter" needs a response form or page
- "Become a partner firm" and "Request a sample case" need a form or email link
- "Firm portal" needs the portal URL
- Footer links: Privacy, Careers, Press

**Legal review (per the business blueprint):**
- Compliance counsel to approve the consumer-facing language and attorney advertising and solicitation rules for each state
- Ethics counsel to approve the fee figures shown (20% attorney, 8% Lazarus, 28% total) and the $75,000 example
- Verify the NYC Bar Association figures in the "Due process, priced at zero" section ($3 to $6 per service; 15 violations from 2006 to 2008)
- Publish a privacy policy before collecting any personal information

## Editing notes

- All copy is in the `<template id="lz-template">` block in `index.html`. Edit the text directly.
- Values in double braces, like `{{accent}}`, are filled in by the script at the bottom of the page. Leave those as they are.
- The accent color (#27E6C6) is set in the script's `renderVals()` function as `accent`.
- Dashboard numbers are sample data and are labeled as such on the page.
