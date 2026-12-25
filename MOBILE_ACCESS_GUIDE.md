# Mobile Access Guide - iPad & iPhone

## Quick Answer

✅ **YES!** The app works great on iPad, iPhone, and all mobile devices.

The app runs on your computer, and phones and tablets open it over your WiFi. Layouts adjust to the screen size.

---

## How to Access on iPad/iPhone

### Requirements

1. **Same WiFi Network**: Your computer and iPad must be on the same WiFi
2. **Computer must be running the dev server**
3. **Firewall**: May need to allow connections (see troubleshooting)

---

## Step-by-Step Guide

### Step 1: Start the Server for Mobile Access

**On your computer**, stop the current server and run:

```bash
npm run dev:mobile
```

This starts the server on all network interfaces (not just localhost).

**You should see output like:**
```
▲ Next.js 14.2.35
- Local:        http://localhost:3000
- Network:      http://0.0.0.0:3000
```

---

### Step 2: Find Your Computer's IP Address

The terminal may show `0.0.0.0` instead of your real address. Find it like this:

**On Mac:**
```bash
ipconfig getifaddr en0
```

**On Windows:**
```bash
ipconfig
```

Look for something like:
- `192.168.1.100` (home network)
- `10.0.0.50` (office network)
- Starts with `192.168.x.x` or `10.x.x.x`

---

### Step 3: Access from iPad/iPhone

1. **Open Safari** (or Chrome) on your iPad
2. **Type in the address bar:**
   ```
   http://192.168.1.100:3000
   ```
   Replace `192.168.1.100` with YOUR computer's IP address. Use `http://`, not `https://`.

3. **Press Go**

4. **The app should load!** 🎉

---

## Mobile-Specific Features

### iPad Layout (Tablet)

**Landscape Mode:**
- Similar to desktop: 2-column layout
- Favorites, search and queue on left
- Video player on right
- Full keyboard for search

**Portrait Mode:**
- Stacked vertical layout
- Favorites and search at top
- Queue below search
- Video player at bottom
- Compact queue controls

### iPhone Layout (Phone)

**Optimized for smaller screens:**
- Full-width components
- Compact queue at bottom, in addition to the full queue
- Touch-friendly buttons
- Larger tap targets
- Swipe-friendly cards

### Touch Gestures

✅ **Supported:**
- Tap to add songs to queue
- Tap to play songs
- Tap to remove songs
- Standard YouTube player gestures

⚠️ **Limited:**
- Drag-to-reorder queue works but may be finicky on touch
- Tap a song to jump to it instead of dragging
- Voice search may not work, because browsers usually block the microphone on `http://` addresses. Use it on the computer at `http://localhost:3000`

---

## iPad-Specific Tips

### 1. Add to Home Screen (Standalone App Experience)

Make it feel like a native app:

1. **In Safari**, tap the **Share** button (square with arrow)
2. Tap **"Add to Home Screen"**
3. Name it "Videoke" or "Karaoke"
4. Tap **Add**

Now you have an app icon on your iPad home screen!

### 2. Fullscreen Video

- Tap the orange **⛶ Fullscreen** button to fill the screen with the player, including Prev and Next
- If the browser doesn't support this, the player fills the web page instead
- Tap **⏏️ Exit** to go back

### 3. Rotate to Landscape

- Best experience in **landscape mode**
- Video is larger
- Queue visible alongside video

### 4. Keep Screen On

iPad may sleep during songs. To prevent:
- **Settings → Display & Brightness → Auto-Lock → Never** (while using app)
- Or tap screen occasionally

---

## iPhone-Specific Tips

### 1. Use Landscape for Video

- Rotate to landscape when playing
- Video is much larger
- Better lyrics visibility
- You may need to tap play on the first song

### Fullscreen

- Tap the orange **⛶ Fullscreen** button
- On iPhone, the player fills the web page, so Safari's address bar may stay visible
- When held sideways, the title bar is smaller and the **⏏️ Exit** button is at the top

### 2. Queue Access

- Queue appears at bottom in compact mode
- Shows current song + next few songs
- The full queue is above the video; scroll up to see it

### 3. Search Results

- Shows matching favorites, plus up to 3 YouTube songs (same as desktop)
- Tap "Clear All" to hide results

---

## Troubleshooting Mobile Access

### Problem: "Can't connect" or "Page won't load"

**Solution 1: Check Same Network**
- Computer and iPad on same WiFi?
- Not on guest WiFi?
- Computer not using VPN?

**Solution 2: Check Firewall**

**On Mac:**
```
System Settings → Network → Firewall
→ Options
→ Ensure Node/Next.js is allowed
```

**On Windows:**
```
Control Panel → Windows Defender Firewall
→ Allow an app
→ Find Node.js, allow both Private and Public
```

**Solution 3: Try Different Port**

If port 3000 is blocked, specify a different port:
```bash
npm run dev:mobile -- -p 3001
```

Then access: `http://192.168.1.100:3001`

---

### Problem: Page opens but buttons don't work, or favorites never load

- Refresh the page
- Check that the address starts with `http://`
- If you have an older version of the app, update it. Versions before 25 December 2026 did not work properly in Safari over WiFi
- Stop the app, start it again, then refresh

---

### Problem: IP address keeps changing

**Solution: Set Static IP on Your Computer**

**On Mac:**
```
System Settings → Network → Wi-Fi → Details
→ TCP/IP → Configure IPv4 → Manually
→ Set IP: 192.168.1.100 (or any available)
```

**On Windows:**
```
Control Panel → Network and Sharing Center
→ Change adapter settings → WiFi → Properties
→ IPv4 → Use the following IP address
```

---

### Problem: Video won't play on iPad

**Possible Causes:**
1. YouTube embedding restrictions
2. Network bandwidth
3. iOS restrictions

**Solutions:**
- Try a different search result
- Check WiFi signal strength
- Update iOS to latest version
- Try Safari instead of Chrome (or vice versa)

---

### Problem: Search is slow on mobile

**Normal behavior:**
- YouTube API calls take 1-3 seconds
- Same speed as desktop
- Loading indicator shows during search

**If very slow:**
- Check WiFi speed
- Close other apps using bandwidth
- Restart iPad

---

## Network Configuration Examples

### Example 1: Home WiFi

```
Computer: 192.168.1.100 (Mac running dev server)
iPad:     192.168.1.105 (on same network)
Router:   192.168.1.1

Access on iPad: http://192.168.1.100:3000
```

### Example 2: Office Network

```
Computer: 10.0.0.25 (Windows laptop)
iPhone:   10.0.0.78 (company WiFi)
Router:   10.0.0.1

Access on iPhone: http://10.0.0.25:3000
```

### Example 3: Hotspot from Phone

1. **iPhone**: Settings → Personal Hotspot → Turn On
2. **Computer**: Connect to iPhone's hotspot
3. **Computer becomes**: `172.20.10.2` (example)
4. **Run**: `npm run dev:mobile`
5. **iPad connects to same hotspot**
6. **iPad accesses**: `http://172.20.10.2:3000`

---

## Performance on Mobile Devices

### iPad Pro / iPad Air (Recent)

✅ **Excellent Performance**
- Smooth scrolling
- Fast video loading
- No lag in UI
- Multiple tabs possible

### iPad (Base Model)

✅ **Good Performance**
- Smooth for normal use
- Video playback excellent
- May slow with 20+ songs in queue

### iPhone 12+

✅ **Great Performance**
- Responsive UI
- Smooth video
- Good for quick song additions

### iPhone 11 and older

⚠️ **Acceptable Performance**
- Video works fine
- UI may have minor lag
- Keep queue under 15 songs

---

## Mobile Browser Compatibility

| Browser | iOS | Status |
|---------|-----|--------|
| Safari | 14+ | ✅ Best choice |
| Chrome | 14+ | ✅ Works well |
| Firefox | 14+ | ✅ Good |
| Edge | 14+ | ✅ Good |

**Recommendation: Use Safari** (best iOS integration)

---

## Mobile Data Usage

Using cellular data instead of WiFi:

**Typical Usage:**
- YouTube API search: ~10KB per search
- Video streaming: ~5-15MB per song (480p-720p)
- UI/App: ~500KB initial load

**For a 2-hour party (20 songs):**
- Searches: ~200KB
- Videos: ~100-300MB
- Total: ~300MB

**Recommendation:**
- ✅ Use WiFi when possible
- ⚠️ Cellular okay for short sessions
- ❌ Not recommended for long parties (data usage)

---

## Security Considerations

### Local Network Only

**This setup is safe because:**
- Server only accessible on your local WiFi
- Not exposed to the internet
- No external access possible

**Network Security:**
- Anyone on your WiFi can access the app
- Use password-protected WiFi
- Don't use on public WiFi (coffee shops, airports)

### Production Deployment (Future)

If you want to access from anywhere:
- Need a proper hosting service (Vercel, Netlify)
- Need authentication
- Need a database for favorites, because these hosts do not keep changes to local files
- Outside scope of this setup

---

## Quick Reference Card

| Task | Command/Action |
|------|---------------|
| Start for mobile | `npm run dev:mobile` |
| Find computer IP | `ipconfig getifaddr en0` (Mac) or `ipconfig` (Win) |
| Access from iPad | `http://YOUR_IP:3000` |
| Add to home screen | Safari Share → Add to Home Screen |
| Fullscreen video | Tap the orange ⛶ Fullscreen button |
| Check same network | Settings → WiFi → Check network name |
| Alternative port | `npm run dev:mobile -- -p 3001` |

---

## Best Practices for Mobile Sessions

### Before the Party

1. **Test connection** beforehand
2. **Add app to home screen** on iPad
3. **Set computer to not sleep**
4. **Connect to power** (both computer and iPad)
5. **Build initial queue** of popular songs

### During the Party

1. **Keep iPad plugged in**
2. **Disable auto-lock** on iPad
3. **Use landscape mode** for video
4. **Keep queue manageable** (<20 songs)
5. **Pre-search** next songs during current song

### Optimal Setup

```
Setup 1: Computer + iPad
- Computer: Hidden away, running server
- iPad: On stand, facing singers
- Use iPad for all controls

Setup 2: Computer connected to a TV or projector
- Computer: Runs the server, plays the video, and manages the queue
- iPad/iPhone: Browse songs or prepare a separate queue

Each device has its own queue. A phone or iPad cannot control
the queue on another device.
```

---

## Comparison: Desktop vs Mobile

| Feature | Desktop | iPad | iPhone |
|---------|---------|------|--------|
| Layout | 2-column | 2-col landscape, 1-col portrait | 1-column |
| Queue reorder | Drag-drop | Tap (recommended) | Tap only |
| Video size | Large | Large (landscape) | Medium |
| Keyboard | Full | Full | Small |
| Search speed | Fast | Fast | Fast |
| Portability | ❌ | ✅✅ | ✅✅✅ |
| Screen size | ✅✅ | ✅✅ | ⚠️ |
| Best for | Setup/Admin | Singing/Control | Quick adds |

---

## Frequently Asked Questions

### Can I use iPad only (no computer)?

❌ **No**, you need a computer to run the server. The iPad is a client that connects to the server running on your computer.

### Can I use it without internet?

⚠️ **Partial**:
- You need internet for searching songs (YouTube API)
- The queue can still be viewed and reordered while the app is open
- Video playback needs internet (streams from YouTube)

### Will it work on Android tablets?

✅ **Yes!** Same instructions apply:
- Use Chrome or Samsung Internet
- Access via computer's IP address
- Search, favorites and the queue work the same

### Can multiple iPads connect?

✅ **Yes!** Multiple devices can access simultaneously:
- Each device has its own queue, saved in that device's browser
- Queues do not sync between devices
- Favorites are shared: songs added on one device appear on the others after a refresh or **🔄 Reload**

### Does it work on iPad Mini?

✅ **Yes**, all iPads supported:
- iPad Mini: Works great
- iPad Air: Excellent
- iPad Pro: Perfect

---

## Summary

**Mobile access is fully supported and optimized!**

**To use on iPad:**
1. Run `npm run dev:mobile` on computer
2. Find your computer's IP address
3. Access `http://YOUR_IP:3000` on iPad
4. Enjoy karaoke! 🎤

---

**Happy Mobile Singing! 🎵📱**
