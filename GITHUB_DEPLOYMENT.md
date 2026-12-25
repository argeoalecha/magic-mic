# GitHub Guide

How to keep the Personal Videoke repository on GitHub up to date.

**Repository:** https://github.com/argeoalecha/magic-mic

- **Visibility:** public. Anyone can see everything in it, including the favorites spreadsheet
- **Default branch:** `master`
- **What it holds:** the source code. GitHub does not run the app

---

## What Is in the Repository

| Included | Purpose |
|---|---|
| `app/`, `src/` | Source code |
| `song_hits/my_favorites.xlsx` | Favorites spreadsheet |
| `package.json`, `package-lock.json` | Dependencies |
| `next.config.js`, `tailwind.config.js`, `tsconfig.json`, `postcss.config.js`, `.eslintrc.json` | Configuration |
| `.env.example` | API key template, with a placeholder only |
| `*.md`, `LICENSE` | Documentation and license |

These are left out by `.gitignore`:

| Left out | Reason |
|---|---|
| `.env.local` | Contains your API key. Never commit it |
| `node_modules/`, `.next/` | Created by `npm ci` and the app |
| `.DS_Store`, log files, `*.pem` | System files, logs and private keys |
| `SESSION_CHECKPOINT.md` | Working notes |

---

## Pushing Your Changes

1. **Check what changed:**
   ```bash
   git status
   ```

2. **Check that the app still builds:**
   ```bash
   npm run type-check
   npm run lint
   npm run build
   ```
   Stop the running app first, because the build uses the same `.next` folder. You can skip this step if you only changed favorites or documentation.

3. **Commit the files you changed, and push:**
   ```bash
   git add <files you changed>
   git commit -m "Description of changes"
   git push origin master
   ```

Add files by name instead of using `git add .`, so temporary files are not included.

### Pushing Favorites

Close the spreadsheet in Excel first, then:

```bash
git add song_hits/my_favorites.xlsx
git commit -m "Update favorites"
git push origin master
```

See `GIT_GUIDE.md` for branches and going back to earlier versions.

---

## Setting Up on Another Computer

1. **Clone and install** (needs Node.js 18.17 or higher):
   ```bash
   git clone https://github.com/argeoalecha/magic-mic.git
   cd magic-mic
   npm ci
   ```

2. **Add your YouTube API key:**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` and set `YOUTUBE_API_KEY`. Do not add a `NEXT_PUBLIC_` prefix.

3. **Start the app:**
   ```bash
   npm run dev
   ```

---

## Security Checks

```bash
# Should print: .env.local
git check-ignore .env.local

# Should print nothing
git log --all --full-history --oneline -- .env.local
```

Also check that `.env.example` only has placeholder text.

### If You Accidentally Commit an API Key

1. **Replace the key immediately.** In Google Cloud Console, delete the old key and create a new one. Assume a key that was pushed to a public repository has been seen, even if you remove it.
2. **Update `.env.local`** with the new key and restart the app.
3. **Remove the key from the files** and commit the change. The old key stays in the Git history, but it no longer works.

---

## Hosting the App Online

The app is not hosted online. It runs on your own computer, and other devices on the same WiFi can open it (see `MOBILE_ACCESS_GUIDE.md`).

Hosts such as Vercel and Netlify do not keep changes to local files, so the app would first need:

- A database for favorites, in place of the Excel file
- Limits on who can use it, because anyone with the address could use up your YouTube quota
- `YOUTUBE_API_KEY` set in the host's environment settings
