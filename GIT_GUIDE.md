# Git Version Control Guide

## Current Setup

- **GitHub repository:** https://github.com/argeoalecha/magic-mic (public)
- **`master`:** current version, and the default branch on GitHub
- **`baseline-v1`:** tag for the original version from December 2025
- **`improvement`:** older development branch, no longer updated

## How to rollback if something breaks:

Commit your changes first, including `song_hits/my_favorites.xlsx`.

### To look at the original version:
```bash
git checkout baseline-v1
npm ci
```

This version has no favorites, voice search or fullscreen. It also reads the API key from the old name, `NEXT_PUBLIC_YOUTUBE_API_KEY`, so search will not work with the current `.env.local`.

### To see all your tags:
```bash
git tag -l
```

### To return to the current version:
```bash
git checkout master
npm ci
```

### Before making improvements, create a new branch (recommended):
```bash
git checkout -b my-improvements
```
Then you can experiment freely and switch back to master if needed.

## Common Git Workflows

### Making Changes Safely

1. **Create a feature branch:**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes and commit:**
   ```bash
   git status
   git add <files you changed>
   git commit -m "Description of your changes"
   ```

3. **If something breaks, go back to the current version:**
   ```bash
   git checkout master
   ```

4. **When it works, bring it into `master` and push:**
   ```bash
   git checkout master
   git merge feature/your-feature-name
   git push origin master
   ```

### Saving Your Work

**Commit your changes:**
```bash
git status
git add <files you changed>
git commit -m "Your commit message"
git push origin master
```

**Save your favorites:**
```bash
git add song_hits/my_favorites.xlsx
git commit -m "Update favorites"
git push origin master
```

Close the spreadsheet in Excel first, so that everything is saved and Excel's temporary `~$my_favorites.xlsx` file is gone.

**Create a new tag for a stable version:**
```bash
git tag -a v1.1 -m "Description of this version"
```

### Viewing History

**See all commits:**
```bash
git log --oneline
```

**See what changed:**
```bash
git diff
```

**See status:**
```bash
git status
```

## Important Notes

- The repository is public: never commit `.env.local` or API keys
- The `baseline-v1` tag marks the original simple videoke app
- Always commit your work before trying major changes
- Use branches for experimental features
- Add files by name instead of using `git add .`, so temporary files are not included
