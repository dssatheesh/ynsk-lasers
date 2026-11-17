# YNSK Laser Tech — Website

Static, dependency-free site for YNSK Laser Tech, Peenya, Bengaluru. Its content, photos and
logo come from the YNSK brochure. It uses a colourful theme built on the logo's navy
(#223778) and gold (#DE8C02).

```
index.html            content + structured data
css/styles.css        colour tokens (top of file) + layouts
js/main.js            SITE config (address, phones, emails, map), menu, gallery, slider, quote form
assets/ynsk-logo.svg        full-colour logo (vector, traced from the brochure)
assets/ynsk-logo-white.svg  white version for dark backgrounds
assets/favicon.svg          logo emblem
assets/img/                 brochure photos, WebP + JPEG
```

Run locally: `npx serve .` and open the printed URL.

## Before going live: please confirm
1. **Cutting thickness table** (`#cutting` in index.html). The brochure's spec table is
   misaligned, so values were mapped in printed order (30 kW: MS 80, SS 60, Al 40, Brass 30;
   6 kW: MS 20, SS 14, Al 10, Brass 6, Cu 2). Check these against the machine data.
2. **Domain**: the brochure prints `www.ynsklasertech.in`, but the site is configured for
   `www.ynsklasertech.com`, the Cloudflare zone.
3. **Quote form** goes to `ynsklasertech@gmail.com` through FormSubmit. Activate it once from
   the live domain.
4. **Testimonials** are the same customer quotes used on the SIXPRO site. Replace them with
   YNSK customers' quotes if available.

## Deploy
Pushing to `main` deploys to Cloudflare Pages through GitHub Actions. See [DEPLOY.md](DEPLOY.md).
