# Splitkare Web

Marketing website for the Splitkare shared-expense app. Built with Astro and React.

The site includes:

- Home, Features, How it works, About, FAQ, Contact, Download
- Privacy and Terms
- A blog with 50 original guides on rent, trips, couples, UPI settlements, and recurring bills

## Local development

```bash
cd /Users/rohitmodi/Projects/splitkare_web
npm install
npm run dev
```

Open [http://localhost:4321](http://localhost:4321).

## Production build

```bash
npm run build
npm run preview
```

Astro writes the static site to `dist/`.

## Deploy to Vercel

This is a static Astro site, so Vercel can host it with zero extra adapter setup.

### Step 1: Create a Git repository

If this folder is not already in Git:

```bash
cd /Users/rohitmodi/Projects/splitkare_web
git init
git add .
git commit -m "Add Splitkare marketing website"
```

Create a GitHub repository, then push:

```bash
git remote add origin https://github.com/YOUR_USERNAME/splitkare_web.git
git branch -M main
git push -u origin main
```

### Step 2: Sign in to Vercel

1. Open [https://vercel.com](https://vercel.com).
2. Sign in with GitHub, GitLab, or Bitbucket.

### Step 3: Import the project

1. Click **Add New…** → **Project**.
2. Import the `splitkare_web` repository.
3. Vercel should detect **Astro** automatically.

Use these settings if Vercel asks:

| Setting | Value |
| --- | --- |
| Framework Preset | Astro |
| Root Directory | `splitkare_web` if the repo root is `splitwisern`, otherwise leave as `.` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |
| Node.js Version | 22.x or newer |

### Step 4: Deploy

1. Click **Deploy**.
2. Wait for the build to finish.
3. Open the generated URL, for example `https://splitkare-web.vercel.app`.

Every later push to `main` creates a new production deploy. Other branches get preview URLs.

### Step 5: Optional custom domain

1. Open the Vercel project.
2. Go to **Settings** → **Domains**.
3. Add your domain, such as `splitkare.app`.
4. Update DNS with the records Vercel shows.
5. After the domain works, update `site` in `astro.config.mjs` and the sitemap URL in `public/robots.txt`.

### Alternative: deploy with the Vercel CLI

```bash
npm install -g vercel
cd /Users/rohitmodi/Projects/splitkare_web
vercel
```

Accept the detected Astro settings. For production:

```bash
vercel --prod
```

## Project structure

```text
src/pages/          Site routes
src/components/     React UI: header, blog search, FAQ, contact form
src/content/blog/   50 markdown guides
src/layouts/        Shared page layout
public/images/      Splitkare logo and app icon
```

## Notes

- The contact form is client-side and opens an email draft. Connect a form service later if you want inbox delivery without mailto.
- Store download buttons currently point to the contact page until App Store and Play Store links are ready.
