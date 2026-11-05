# YNSK Laser Tech — Website

Static, dependency-free site for YNSK Laser Tech, the group behind SIXPRO Precision Lasers.
It is a sister site to `../sixpro-lasers`. The photographs are the same, but the design is
separate: a light "engineering drawing" theme, Space Grotesk + JetBrains Mono, and cobalt +
laser-red accents.

```
index.html      content + structured data
css/styles.css  design tokens (top of file) + layouts
js/main.js      SITE config, tabs, gallery filter/lightbox, slider, RFQ form, map
assets/img/     photography copied from sixpro-lasers (see CREDITS.md)
```

Run it: `npx serve .` (or `python -m http.server 8080`) and open http://localhost:3000.

## Before going live
1. **Contact details**: edit `SITE` at the top of `js/main.js`. It currently holds the
   SIXPRO manufacturing unit address and phone; enquiries go to ynsklasertech@gmail.com.
2. **RFQ delivery**: the form posts through FormSubmit to `SITE.rfqEmail`. Submit once from
   the live domain and click the activation email.
3. **Domain**: canonical/OG/sitemap URLs assume `https://www.ynsklasertech.com/`.
4. `_headers` (Cloudflare Pages security/cache headers) is copied from the SIXPRO site.

## Deploy
Pushing to `main` deploys to Cloudflare Pages through GitHub Actions. See [DEPLOY.md](DEPLOY.md) for the one-time setup.
