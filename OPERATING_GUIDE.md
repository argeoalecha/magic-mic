# Personal Videoke - Operating Guide

## Table of Contents
1. [Overview](#overview)
2. [Setup Instructions](#setup-instructions)
3. [Starting the Application](#starting-the-application)
4. [Using the App](#using-the-app)
5. [Features Guide](#features-guide)
6. [Troubleshooting](#troubleshooting)
7. [Version Control](#version-control)

---

## Overview

**Personal Videoke** is a simple karaoke application that lets you:
- Search for karaoke songs on YouTube
- Build a queue of songs to sing
- Play videos with easy navigation controls
- Keep your favorite songs in an Excel file and queue them by group
- Use it from an iPhone, iPad or other device on the same Wi-Fi
- Manage your queue with drag-and-drop reordering

This is a local-only application for personal use, designed for Christmas and family gatherings. It runs on your Mac and is not hosted online. It has no database: favorites are stored in `song_hits/my_favorites.xlsx`, and the queue is saved in your browser.

**Source code:** https://github.com/argeoalecha/magic-mic (`master` branch)

---

## Setup Instructions

### Prerequisites

Before running the app, ensure you have:
- **Node.js** (version 18.17 or higher)
- **npm** (comes with Node.js)
- **YouTube Data API v3 Key** (free from Google Cloud Console)

### Installation Steps

1. **Navigate to the project directory:**
   ```bash
   cd /Volumes/1TB_SSD/projects-mvp-ext/videoke-Christmas
   ```

2. **Install dependencies** (first time only, or if `node_modules` is missing):
   ```bash
   npm ci
   ```

3. **Configure YouTube API Key:**
   - Create a `.env.local` file in the project root
   - Add your YouTube API key:
     ```
     YOUTUBE_API_KEY=your_api_key_here
     ```
   - Do not add a `NEXT_PUBLIC_` prefix. That would expose the key to the browser, and the app no longer reads the old name.
   - Never commit `.env.local`. The GitHub repository is public.
   - **How to get a YouTube API key:**
     1. Go to [Google Cloud Console](https://console.cloud.google.com/)
     2. Create a new project or select existing one
     3. Enable "YouTube Data API v3"
     4. Create credentials (API Key)
     5. Copy the key to your `.env.local` file

---

## Starting the Application

1. **Start the app:**

   On this Mac only:
   ```bash
   npm run dev
   ```

   On this Mac and other devices on the same Wi-Fi:
   ```bash
   npm run dev:mobile
   ```

2. **Open in browser on this Mac:**
   - The app will start on `http://localhost:3000`
   - If port 3000 is busy, it will use another port, such as `http://localhost:3001`
   - Check the terminal output for the actual URL

3. **Open on an iPhone, iPad or other device:**
   - Start the app with `npm run dev:mobile`
   - Find your Mac's address:
     ```bash
     ipconfig getifaddr en0
     ```
   - On the device, open `http://<that address>:3000` (for example, `http://192.168.1.100:3000`)
   - Use `http://`, not `https://`
   - See `MOBILE_ACCESS_GUIDE.md` for more help

4. **Stop the app:** press `Ctrl+C` in the terminal.

5. **After updating the app:** stop it, start it again, then refresh any open browser tabs.

Use `npm run dev` or `npm run dev:mobile` for everyday use. A production build (`npm run build`, then `npm start`) may not show newly added favorites until it is rebuilt.

---

## Using the App

### Main Interface

The app has a **2-column layout**:

**Left Column:**
- Favorites box at the top
- Search bar, with the microphone and Search buttons below it
- Favorites groups (shown while the queue is empty)
- Search results (matching favorites, plus up to 3 YouTube songs)
- Queue sidebar (shows all queued songs)

**Right Column:**
- Video player with "Now Playing" controls
- Shows current song being played

### Basic Workflow

1. **Search for a song:**
   - Type a song name (e.g., "Jingle Bells")
   - Results appear when you pause after 3 or more characters, or click "Search" or press Enter
   - Or click the microphone and say the song name

2. **Add songs to queue:**
   - Click "➕ Add to Queue" on any search result
   - Song appears in the Queue sidebar on the left
   - Songs added from YouTube are also saved to your favorites
   - Or, while the queue is empty, click "Add All to Queue" on a favorites group

3. **Play songs:**
   - First song starts when you add songs to an empty queue
   - On iPhone, you may need to tap play on the first song
   - Click on any song in the queue to play it immediately
   - Use navigation buttons to skip songs

4. **Clear search:**
   - Click "Clear All" in the search results header
   - This hides search results but keeps your queue

---

## Features Guide

### 🔍 Search Features

**Search Bar (Top Left)**
- Enter a song name, with the artist if you know it
- The app adds "karaoke" to every YouTube search for you
- Example searches:
  - "Silent Night"
  - "All I Want for Christmas Mariah Carey"

**Voice Search**
- Click the blue microphone button and say the song name
- Allow microphone access when the browser asks
- Works best in Chrome on this Mac at `http://localhost:3000`
- May not work on phones and tablets, because browsers usually block the microphone on `http://` addresses

**Search Results**
- Matching songs from your favorites, plus up to **3 YouTube results**
- Displays: Song title, Channel name
- **Clear All button:** Removes search results from view

### ⭐ Favorites

**Where they are stored**
- `song_hits/my_favorites.xlsx`
- The app reads the first sheet of every `.xlsx`, `.xls` and `.csv` file in `song_hits`
- Columns:

| Title of Song | Name of Artist | YouTube URL | Group |
|---|---|---|---|
| Required | Optional | Required | Optional |

**Using favorites**
- Favorites load automatically when you open the app
- While the queue is empty, each group is listed with an **Add All to Queue** button
- Songs you add from YouTube search are saved automatically in the **To Organize** group; songs already in `my_favorites.xlsx` are skipped
- **🔄 Reload:** Reads the files again after you edit them
- **Clear:** Empties the list on screen only; your files are not changed. Click **🔄 Reload** to bring it back

**Editing the spreadsheet**
1. Close the file in Excel before adding songs in the app. The app writes to the same file, so one can overwrite the other's changes.
2. To sort songs, open the file and change the **Group** column.
3. Save and close the file, then click **🔄 Reload** in the app.

### 🎵 Queue Management

**Queue Sidebar**
- Shows all songs in your queue
- **Now Playing** section highlights current song
- **Full Queue** section shows all queued songs

**Queue Controls:**
- **📋 Drag to reorder:** Click and drag songs to rearrange
- **🗑️ Remove:** Click the remove button (X) on any song
- **Clear All:** Removes all songs from queue
- **⏮️ Prev / ⏭️ Next:** Navigate between songs

**Saved queue:**
- The queue is saved in your browser, so it is still there after a refresh
- Each device and browser has its own queue

**Auto-play:**
- First song in queue automatically plays
- After each song ends, next song plays automatically

### 🎬 Video Player

**Now Playing Header:**
- Shows current song title and channel
- **⏮️ Prev button:** Go to previous song (disabled if first song)
- **⏭️ Next button:** Go to next song (disabled if last song)

**Fullscreen Button:**
- **Orange button** in bottom-right corner (moves to the top in fullscreen on short screens, such as a phone held sideways)
- Click "⛶ Fullscreen" to enter fullscreen mode
- Shows entire player window (video + controls) in fullscreen
- Press ESC or click "⏏️ Exit" to exit fullscreen mode
- **On iPhone:** the player fills the web page instead, so Safari's address bar may stay visible. Tap "⏏️ Exit" to go back
- Different from YouTube's built-in fullscreen (which only shows video)

**Video Controls:**
- Standard YouTube player controls
- Play/Pause
- Volume control
- Progress bar for seeking

**Navigation:**
- Songs auto-advance when finished
- Use Prev/Next buttons to skip manually
- Click any song in queue to jump to it

### 🎨 Visual Design

**Color Scheme:**
- Teal/emerald background with animated gradients
- White/transparent cards with backdrop blur
- Orange-to-pink accent bars on cards
- Blue gradient buttons

**Responsive Design:**
- **Desktop:** 2-column layout (search/queue left, video right)
- **Mobile:** Stacked layout with an extra compact queue at the bottom

---

## Troubleshooting

### Common Issues

#### 1. "Port 3000 is in use"
**Solution:** The app will automatically use another port, such as 3001
- Check terminal for the actual URL
- Use the URL shown in the terminal output

#### 2. "SSL Error" or "Page won't load"
**Problem:** Using wrong URL format

**Solution:**
- Use `http://` NOT `https://`
- Correct: `http://localhost:3000`
- Wrong: `https://localhost:3000`
- If it still fails, stop the app, start it again, and refresh the page
- On a phone or tablet, check that you started the app with `npm run dev:mobile` and that both devices are on the same Wi-Fi

#### 3. "YouTube API access denied"
**Causes:**
- Invalid API key
- API key not configured
- YouTube API not enabled in Google Cloud

**Solution:**
1. Check `.env.local` file exists
2. Verify the key is correct and is named `YOUTUBE_API_KEY`
3. Ensure YouTube Data API v3 is enabled
4. Check API key restrictions in Google Cloud Console
5. Restart the app after changing `.env.local`

#### 4. "No search results" or "Search failed"
**Causes:**
- API quota exceeded
- Network connection issue
- Invalid search query

**Solution:**
- Try a different search term
- Add the artist name to your search
- Check internet connection
- If the quota is used up, wait for the daily reset (see [API Quota Management](#api-quota-management)). Songs in your favorites still work

#### 5. "Video won't play"
**Causes:**
- Video embedding disabled by uploader
- Network issues
- Regional restrictions

**Solution:**
- Try a different search result
- Check if video plays on YouTube.com
- Restart the app

#### 6. "Next.js compilation errors"
**Solution:** Clear cache and restart
```bash
rm -rf .next
npm run dev
```

#### 7. Favorites are not showing
**If the box says "No favorites loaded":**
- Click **🔄 Reload**
- If an error appears, check that `my_favorites.xlsx` is in the `song_hits` folder

**If the box stays on "Loading Favorites...":**
- The page was probably open while the app was starting or restarting
- Refresh the page (`Cmd+Shift+R`)

#### 8. "Cannot find module" or "next: command not found"
**Solution:** Install the dependencies, then start the app again
```bash
npm ci
npm run dev
```

### Browser Compatibility

**✅ Recommended:**
- Chrome (best for voice search)
- Microsoft Edge

**✅ Also supported:**
- Safari on Mac, iPhone and iPad

**If Safari won't load the page:**
- Check that the address starts with `http://`
- Try `http://127.0.0.1:3000` instead of localhost (on this Mac only)

---

## Version Control

This app uses Git for version management.

### Available Versions

**master** (branch)
- Current version, with all features and fixes
- Default branch on GitHub

**baseline-v1** (tagged)
- Original version from December 2025
- Does not have favorites, voice search or fullscreen

**improvement** (branch)
- Older development branch, no longer updated

### Switching Versions

Commit your changes first, including `song_hits/my_favorites.xlsx`.

**To look at the original version:**
```bash
git checkout baseline-v1
npm ci
npm run dev
```

The original version reads the API key from `NEXT_PUBLIC_YOUTUBE_API_KEY`, so search will not work there with the current `.env.local`.

**To return to the current version:**
```bash
git checkout master
npm ci
npm run dev
```

**To see all versions:**
```bash
git log --oneline --all --graph
```

**To see what branch you're on:**
```bash
git branch
```

### Creating Checkpoints

**Save current work:**
```bash
git status
git add song_hits/my_favorites.xlsx   # or the files you changed
git commit -m "Description of changes"
git push origin master
```

**Create a new feature branch:**
```bash
git checkout -b my-new-feature
```

For detailed git instructions, see `GIT_GUIDE.md`

---

## Advanced Features

### Keyboard Shortcuts

**Custom Fullscreen:**
- **ESC:** Exit fullscreen mode (not on iPhone; tap "⏏️ Exit")

**YouTube Player Shortcuts** (when video is focused):
- **Spacebar:** Play/Pause
- **Left Arrow:** Rewind 5 seconds
- **Right Arrow:** Forward 5 seconds
- **Up Arrow:** Volume up
- **Down Arrow:** Volume down
- **F:** YouTube's built-in fullscreen (video only)
- **M:** Mute

### Performance Tips

1. **Clear search results** when not needed (saves screen space)
2. **Keep queue under 20 songs** for best performance
3. **Close other browser tabs** for smoother video playback
4. **Refresh the page** (`Cmd+Shift+R`) if something looks out of date

### API Quota Management

YouTube API has daily quotas:
- **Free tier:** 10,000 units per day
- **Each search:** ~100 units
- **Approximately 100 searches per day** possible
- Pausing while you type can count as a search, so type the full title without long pauses
- Favorites do not use the quota

**If you hit the quota:**
- Wait until midnight Pacific Time for reset
- Sing from your favorites in the meantime
- Use more specific search terms to find songs faster

---

## Best Practices

### For Best Search Results:
1. Include artist name if known
2. Add "lyrics" for lyric videos
3. Try "instrumental" for backing tracks

### For Smooth Sessions:
1. Build your queue before starting
2. Test volume levels before singing
3. Keep queue organized (reorder as needed)
4. Clear completed songs periodically

### For Parties:
1. Pre-load popular songs in queue, or add a whole favorites group
2. Keep search results cleared for cleaner view
3. Use custom fullscreen mode (orange button) for better viewing
4. Have backup songs ready in queue

---

## Support & Feedback

This is a personal project for local use. For issues:

1. Check the [Troubleshooting](#troubleshooting) section
2. Review console errors in browser DevTools (F12)
3. Check terminal output for server errors
4. Restart the app with cache clear if needed

---

## Technical Details

**Built with:**
- Next.js 14.2.35
- React 18
- TypeScript
- Tailwind CSS
- YouTube Data API v3
- react-youtube library
- xlsx (reads and writes the favorites spreadsheet)

**Project Structure:**
```
videoke-Christmas/
├── app/                  # Next.js app router
│   ├── api/             # Favorites and YouTube search (server side)
│   ├── page.tsx         # Main application page
│   └── layout.tsx       # Root layout
├── src/
│   ├── components/      # React components
│   ├── hooks/           # Custom React hooks
│   ├── types/           # TypeScript types
│   └── utils/           # Utility functions
├── song_hits/            # Favorites spreadsheet
└── .env.local            # Environment variables (API key)
```

---

## Quick Reference Card

| Action | How To |
|--------|--------|
| Search for song | Type in search bar, click Search |
| Search by voice | Click the blue microphone button |
| Queue a favorites group | Click "Add All to Queue" (while the queue is empty) |
| Refresh favorites after editing | Click "🔄 Reload" |
| Add to queue | Click "➕ Add to Queue" |
| Play song | Click song in queue |
| Next song | Click "⏭️ Next" (video or queue) |
| Previous song | Click "⏮️ Prev" (video or queue) |
| Fullscreen mode | Click orange "⛶ Fullscreen" button |
| Exit fullscreen | Press ESC or click "⏏️ Exit" (on iPhone, tap "⏏️ Exit") |
| Remove song | Click X on song in queue |
| Reorder queue | Drag and drop songs |
| Clear queue | Click "Clear All" in queue |
| Clear search | Click "Clear All" in search results |
| Start app (this Mac) | `npm run dev` |
| Start app (Mac + phones) | `npm run dev:mobile` |
| Stop app | Press Ctrl+C in terminal |

---

**Enjoy your Personal Videoke experience! 🎤🎵**
