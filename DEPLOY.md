# Deploying YNSK Lasers

Plain HTML/CSS/JS with no server code. `build.sh` copies the public files into `dist/`, and
`dist/` is the only folder that gets deployed (so README, DEPLOY and `.github/` never go
public).

```
GitHub (ynsk-lasers, branch main)
   │  git push
   ▼
GitHub Actions  ── bash build.sh ──►  dist/  ── wrangler pages deploy ──►  Cloudflare Pages
                                                                          (ynsklasertech.pages.dev
                                                                           → www.ynsklasertech.com)
```

## One-time setup

### 1. GitHub repository
1. Go to <https://github.com/new>.
2. Repository name `ynsk-lasers`. GitHub doesn't allow spaces, so "YNSK Lasers" goes in the
   description. Choose Private or Public.
3. **Do not** add a README, .gitignore or licence. The repo must be empty.
4. Push this folder:
   ```powershell
   cd C:\SIXPRO-LASERS\ynsk-laser-tech
   git remote add origin https://github.com/sixpro-lasers/ynsk-lasers.git
   git push -u origin main
   ```

### 2. Cloudflare Pages project
Use the YNSK project you already created in Cloudflare and note its **exact name**.
If it doesn't exist yet: **Workers & Pages → Create → Pages tab → Upload assets**, name it
`ynsklasertech` (Pages names cannot contain dots), upload the `dist/` folder once, and set the production branch to **`main`**.

> The project must be a **Direct Upload** project. If it was created with
> "Connect to Git", see *Alternative* below instead. The two methods can't be mixed
> on one project.

Check the production branch: **project → Settings → Builds & deployments → Production
branch** must say `main`. If it doesn't, deploys land as previews and the live site
never changes.

### 3. API token + account ID
1. Cloudflare dashboard → profile icon → **My Profile → API Tokens → Create Token →
   Create Custom Token**.
   - Permissions: **Account · Cloudflare Pages · Edit**
   - Account resources: the account that holds YNSK
   - Create the token and copy it (you only see it once).
2. Account ID: **Workers & Pages** overview, right-hand sidebar → **Account ID**.

### 4. Give them to GitHub
Repo → **Settings → Secrets and variables → Actions**:

| Tab | Name | Value |
|---|---|---|
| Secrets | `CLOUDFLARE_API_TOKEN` | the token from step 3 |
| Secrets | `CLOUDFLARE_ACCOUNT_ID` | the account ID |
| Variables | `CF_PAGES_PROJECT` | your Pages project name (only needed if it isn't `ynsklasertech`) |

Then **Actions → Deploy to Cloudflare Pages → Run workflow** (or push any commit). A green
run means the site is live at `https://<project>.pages.dev`.

### 5. Custom domain
Pages project → **Custom domains → Set up a custom domain** → `www.ynsklasertech.com`, then
`ynsklasertech.com`. If the domain's DNS is in the same Cloudflare account, the CNAME and the
certificate are created for you. Then add a Redirect Rule that sends `ynsklasertech.com` to
`https://www.ynsklasertech.com` (301), as was done for SIXPRO.

If the domain isn't on Cloudflare, add at your registrar:
`CNAME www → <project>.pages.dev`.

### 6. Activate the quote form
From the live domain, submit the RFQ form once, then click **Activate Form** in the
FormSubmit email that arrives at `SITE.rfqEmail` (see `js/main.js`).

## Everyday updates
Edit, commit and `git push`. Actions rebuilds and deploys in about a minute.

Manual deploy without GitHub (needs `npx wrangler login` once):
```powershell
.\build.ps1
npx.cmd wrangler pages deploy dist --project-name=ynsklasertech --branch=main
```

## Alternative: Cloudflare's own Git integration
If the YNSK Pages project was created with **Connect to Git**, delete
`.github/workflows/deploy.yml` and set, in the Pages project → Settings → Builds:

| Setting | Value |
|---|---|
| Production branch | `main` |
| Build command | `bash build.sh` |
| Build output directory | `dist` |

Cloudflare then builds on every push itself, and no API token is needed.
