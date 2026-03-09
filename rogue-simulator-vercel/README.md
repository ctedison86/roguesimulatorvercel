# Rogue Combat Tutor – Vercel Package

This project is ready to deploy on Vercel.

## What this is

This simulator is a small React + Vite website.
Vercel will build it and give you a public web link you can share with friends.

## Important

When you upload this to GitHub, the **top level of the repo** should contain:

- `package.json`
- `vite.config.js`
- `index.html`
- `vercel.json`
- `src/`
- `public/`

Do **not** put all of these files inside another folder inside the repo.

## Easiest Vercel method

1. Create a free GitHub account if you do not have one.
2. Create a new GitHub repository.
3. Upload **all files from this folder** into the root of that repository.
4. Create a free Vercel account.
5. In Vercel, click **Add New… → Project**.
6. Import your GitHub repository.
7. Vercel should detect this as a **Vite** project automatically.
8. Use these settings if Vercel asks:

   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: leave default
   - Root Directory: leave blank unless your project is inside a subfolder
   - Node.js Version: `20`

9. Click **Deploy**.
10. After deployment, Vercel will give you a live URL like:

    `https://your-project-name.vercel.app`

Send that link to a friend and they can use the simulator in their browser.

## Why `vercel.json` is included

This project includes a rewrite rule so that if you ever add internal app routes later,
refreshing the page will still work for a single-page app deployment.

## Local testing (optional)

If someone helps you install Node.js on your computer, you can test locally:

```bash
npm install
npm run dev
```

For a production-style test:

```bash
npm install
npm run build
npm run preview
```

## If Vercel shows a build error

Check these first:

- `package.json` is at the top of the repo
- Root Directory is blank, unless your project lives inside a subfolder
- Node version is set to 20
- Build command is `npm run build`
- Output directory is `dist`
