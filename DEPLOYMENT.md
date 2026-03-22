# Deploying DataSnacks on Railway

This guide walks you through deploying the DataSnacks app (React + Vite) to
Railway from scratch. No prior deployment experience required.

---

## Table of Contents

1. [Prerequisites](#1-prerequisites)
2. [Clone the repo and install dependencies](#2-clone-the-repo-and-install-dependencies)
3. [Run locally](#3-run-locally)
4. [Push to GitHub](#4-push-to-github)
5. [Deploy on Railway](#5-deploy-on-railway)
6. [Environment variables](#6-environment-variables)
7. [Redeploy after making changes](#7-redeploy-after-making-changes)
8. [Gotchas and common issues](#8-gotchas-and-common-issues)

---

## 1. Prerequisites

Make sure you have all of these before starting.

### Node.js — version 18 or higher

Check your version:
```bash
node --version
```
If it prints `v18.x.x` or higher you are good. If not, download Node from
[nodejs.org](https://nodejs.org) and install the LTS release.

### npm — comes with Node

```bash
npm --version
```
Any version 8+ works. No separate install needed.

### Git

```bash
git --version
```
If not installed, download from [git-scm.com](https://git-scm.com).

### A GitHub account

You need a GitHub account to host the code. Railway pulls from GitHub
automatically. Sign up at [github.com](https://github.com) if you don't have
one.

### A Railway account

Sign up at [railway.app](https://railway.app). You can log in with your
GitHub account — this makes connecting repos much easier. The free Hobby plan
is enough to run this app.

---

## 2. Clone the repo and install dependencies

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/numpy-pandas-game.git

# Enter the project directory
cd numpy-pandas-game

# Install dependencies
npm install
```

`npm install` reads `package.json` and downloads everything into `node_modules/`.
This folder is not committed to git (it's in `.gitignore`) so you must run this
step every time you clone fresh.

> **Windows users:** If you see an error about `@rollup/rollup-win32-x64-msvc`
> during install, run this once to add the native binary:
> ```bash
> npm install @rollup/rollup-win32-x64-msvc
> ```
> This is a Windows-only package. It is listed as `optionalDependencies` in
> `package.json` so Railway (which runs Linux) will skip it automatically.

---

## 3. Run locally

Start the development server:
```bash
npm run dev
```

Open your browser at `http://localhost:5173`. The page hot-reloads every time
you save a file — no manual refresh needed.

To test the exact production build locally before deploying:
```bash
npm run build      # compiles everything into dist/
npm run preview    # serves the dist/ folder at http://localhost:4173
```

If `npm run preview` works correctly, Railway will work too — it runs the same
build and serve process.

---

## 4. Push to GitHub

If you cloned someone else's repo, create your own copy first:

```bash
# Remove the original remote
git remote remove origin

# Create a new repo on github.com (do this in the browser), then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

If this is a brand new project you created yourself:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

After pushing, check your GitHub repo in the browser and confirm you can see
`src/`, `index.html`, `package.json`, `railway.json`, etc. You should **not**
see `node_modules/` or `dist/` — those are gitignored on purpose.

---

## 5. Deploy on Railway

### Step 1 — Create a new project

1. Go to [railway.app](https://railway.app) and log in.
2. Click **New Project**.
3. Select **Deploy from GitHub repo**.
4. Authorize Railway to access your GitHub account if prompted.
5. Find and select your repository from the list.

### Step 2 — Let Railway detect the config

Railway will find `railway.json` in the root and automatically use:

| Setting | Value |
|---|---|
| Builder | Nixpacks |
| Build command | `npm run build` |
| Start command | `npm run serve` |

You do not need to type these in manually.

### Step 3 — Generate a public domain

1. In your Railway project, click on the service card.
2. Go to the **Settings** tab.
3. Under **Networking**, click **Generate Domain**.
4. Railway gives you a free `.up.railway.app` URL.

Your app is now live. Click the URL to verify it loads.

The first deploy takes about 2–3 minutes. Subsequent deploys are faster
because Railway caches the `node_modules` layer.

---

## 6. Environment variables

**This app has no required environment variables.** Everything runs in the
browser using local state and `localStorage` — there is no backend, no
database, and no API keys.

Railway automatically injects one variable at runtime:

| Variable | Set by | Purpose |
|---|---|---|
| `PORT` | Railway (automatic) | The port `npm run serve` binds to |

The `serve` script in `package.json` already reads this:
```
vite preview --host 0.0.0.0 --port $PORT
```

You do not need to configure `PORT` yourself.

If you ever add a backend or API keys in the future, add them in Railway under
**Service → Variables** and access them with `import.meta.env.VITE_YOUR_KEY`
in the frontend code. Never commit `.env` files to git.

---

## 7. Redeploy after making changes

Railway redeploys automatically every time you push to the `main` branch on
GitHub. The workflow is:

```bash
# Make your changes to the code
git add .
git commit -m "Describe what you changed"
git push
```

That's it. Railway detects the push, runs `npm run build`, and swaps in the
new version with zero downtime. You can watch the build logs live inside the
Railway dashboard under **Deployments**.

To trigger a redeploy without any code changes (e.g. to pick up a dependency
update):

1. Go to your service in the Railway dashboard.
2. Click **Deployments**.
3. Click **Redeploy** on the latest successful deployment.

---

## 8. Gotchas and common issues

### "Application failed to respond" after deploy

The most common cause is the start command binding to `localhost` instead of
`0.0.0.0`. Railway's reverse proxy can't reach a server that only listens on
localhost. The `serve` script already handles this:
```
vite preview --host 0.0.0.0 --port $PORT
```
If you edit the start command manually in the dashboard, make sure it matches
this exactly.

### Build succeeds but the page is blank

This usually means the `dist/` folder was accidentally committed to git. When
Railway clones your repo it would use the stale pre-built files instead of
running a fresh build. Fix:
```bash
git rm -r --cached dist/
git commit -m "Remove dist from tracking"
git push
```
`dist/` is already in `.gitignore` so it won't be re-added after this.

### `@rollup/rollup-win32-x64-msvc` error on Railway

This package is a Windows-only native binary and will always fail to install
on Railway's Linux builder. It is intentionally listed under
`optionalDependencies` in `package.json`, which tells npm to skip it if it
can't be installed. If you see this error it means the package was moved back
to `dependencies` — move it back to `optionalDependencies`.

### Port mismatch — app loads but shows wrong content

`vite preview` defaults to port 4173. Railway assigns a random port via
`$PORT`. If `$PORT` is not passed to the serve command the app binds to 4173
while Railway expects traffic on a different port, causing a connection error.
The `npm run serve` script uses `--port $PORT` to prevent this.

### "Not Found" on page refresh (React Router)

This app uses no client-side router so this does not apply here. If you add
React Router in the future, Railway will return 404 on any route that isn't
`/` because it serves static files. Fix by adding a `vite.config.js` redirect
rule or switching to a proper static file server like `serve` with a fallback.

### Slow first load

Railway's free plan spins down idle services after inactivity. The first
request after a sleep period takes 5–10 seconds to wake up. This is expected
on the free tier. Upgrading to a paid plan disables sleep.

### Build cache is stale after adding a new dependency

If you add a package with `npm install some-package` and push, Railway will
pick it up automatically — it re-runs `npm install` on every build. You do not
need to clear any cache manually.
