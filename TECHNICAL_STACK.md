# Personal Videoke - Technical Stack Documentation

## Table of Contents
1. [Technology Overview](#technology-overview)
2. [Core Framework & Runtime](#core-framework--runtime)
3. [Dependencies Deep Dive](#dependencies-deep-dive)
4. [Development Dependencies](#development-dependencies)
5. [Project Architecture](#project-architecture)
6. [Data Flow](#data-flow)
7. [Component Integration](#component-integration)
8. [API Integration](#api-integration)
9. [Build & Deployment](#build--deployment)
10. [Type System](#type-system)

---

## Technology Overview

**Personal Videoke** is built as a modern, type-safe React application using the Next.js framework. The interface runs in the browser, and a small set of server-side API routes handles YouTube search and the favorites spreadsheet. There is no database.

### Tech Stack Summary

| Category | Technology | Version | Purpose |
|----------|-----------|---------|---------|
| Framework | Next.js | 14.2.35 | React framework with routing & API routes |
| UI Library | React | 18.3.1 | Component-based UI |
| Language | TypeScript | 5.8.3 | Type safety & IDE support |
| Styling | Tailwind CSS | 3.4.19 | Utility-first CSS framework |
| Video Player | react-youtube | 10.1.0 | YouTube player integration |
| Favorites file | xlsx | 0.18.5 | Reads and writes the favorites spreadsheet |
| CSV parsing | papaparse | 5.5.3 | File-upload parser (not connected to the interface) |
| Animations | react-spring | 10.0.3 | Installed but not used |
| Voice search | Web Speech API | Browser built-in | Speech to text |
| API | YouTube Data API v3 | - | Video search functionality |

---

## Core Framework & Runtime

### Next.js 14.2.35

**What it is:**
- React-based framework by Vercel
- Full-stack framework with both frontend and backend capabilities
- App Router architecture (latest paradigm)

**How it's used in this app:**
```
Features utilized:
✓ App Router (app/ directory structure)
✓ Server Components (though app runs client-side)
✓ Fast Refresh (instant feedback during development)
✓ Automatic code splitting
✓ Built-in CSS support
✓ Environment variables (.env.local)
✓ API Routes (YouTube search and favorites)
✓ Security headers (next.config.js)
✓ Development server with HMR

Features NOT used:
✗ Server-side data fetching (the page uses 'use client')
✗ Image optimization
```

**File structure:**
```
app/
├── api/
│   ├── favorites/route.ts       # GET: read favorites
│   ├── favorites/add/route.ts   # POST: save a song to favorites
│   └── youtube/search/route.ts  # GET: search YouTube
├── layout.tsx                   # Root layout (HTML, fonts, YouTube player script)
└── page.tsx                     # Main application page (entry point)
```

**Configuration:**
- `next.config.js` - Allowed image hosts and security headers, including the Content Security Policy (CSP)
- The CSP must not include `upgrade-insecure-requests`. The app is served over `http://` on the local network, and Safari would then try to load the app's own files over `https://` and fail
- `app/layout.tsx` loads the YouTube player script over `https://`. On `http://` pages the player library asks for it over `http://`, which the CSP blocks
- Development: `npm run dev` starts server on port 3000
- Production: `npm run build` creates optimized bundle

---

### React 18.3.1

**What it is:**
- Library for building user interfaces
- Component-based architecture
- Virtual DOM for efficient updates

**How it's used in this app:**

**Core React Features:**
```typescript
// Hooks used throughout the app:
- useState      // Component state management
- useEffect     // Side effects (API calls, event listeners)
- useCallback   // Memoized callbacks to prevent re-renders
- useRef        // DOM references and mutable values
- Custom hooks  // Abstracted logic (useQueue, useYouTubeSearch, useFavorites, useVoiceSearch)
```

**Component Pattern:**
```typescript
// Functional components with TypeScript
export const ComponentName: React.FC<Props> = ({ prop1, prop2 }) => {
  const [state, setState] = useState(initialValue);

  useEffect(() => {
    // Side effects
  }, [dependencies]);

  return <JSX />;
};
```

**react-dom 18.3.1:**
- Bridge between React and browser DOM
- Handles rendering React components to HTML

---

### TypeScript 5.8.3

**What it is:**
- Typed superset of JavaScript
- Compile-time type checking
- Enhanced IDE features

**How it's used in this app:**

**Configuration (tsconfig.json):**
```json
{
  "compilerOptions": {
    "target": "es5",              // Output JavaScript ES5
    "lib": ["dom", "esnext"],     // Type definitions
    "strict": true,               // Strict type checking
    "jsx": "preserve",            // Let Next.js handle JSX
    "moduleResolution": "bundler",// Modern resolution
    "paths": {
      "@/*": ["./src/*"]          // Path alias for imports
    }
  }
}
```

**Type Safety:**
```typescript
// Custom types defined in src/types/
interface YouTubeSong {
  id: string;
  title: string;
  channelTitle: string;
  thumbnail: string;
  duration?: string;
}

interface QueueItem extends YouTubeSong {
  queueId: string;        // Unique queue identifier
  queuePosition: number;  // Place in the queue
  addedBy: string;
  addedAt: Date;
}
```

**Benefits:**
- Catch errors at compile time
- IntelliSense autocomplete
- Refactoring safety
- Self-documenting code

---

## Dependencies Deep Dive

### Production Dependencies

#### 1. react-youtube (10.1.0)

**Purpose:** Embed and control YouTube videos

**How it works:**
```typescript
import YouTube from 'react-youtube';

<YouTube
  videoId={currentSong.id}
  opts={{
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 1,
      controls: 1
    }
  }}
  onEnd={onVideoEnd}
  onPlay={onVideoPlay}
/>
```

**Features used:**
- Video playback control
- Event handling (onEnd, onPlay)
- YouTube IFrame API wrapper

**Integration:**
- Used in `VideoPlayer.tsx`
- Auto-advances to next song on end

**Fullscreen:**
- The Fullscreen button uses the browser's Fullscreen API on the whole player, so Prev, Next and the title stay visible
- Where that is not supported, such as iPhone Safari, the player fills the page with CSS instead
- The `short` screen setting in `tailwind.config.js` (height up to 500px) gives phones held sideways a smaller title bar

---

#### 2. xlsx (0.18.5)

**Purpose:** Read and write the favorites spreadsheet

**Used in:**
- `app/api/favorites/route.ts` - reads the first sheet of every `.xlsx`, `.xls` and `.csv` file in `song_hits/`
- `app/api/favorites/add/route.ts` - adds songs to `song_hits/my_favorites.xlsx`
- `src/utils/favoritesParser.ts` - parses uploaded files (upload is not connected to the interface)

---

#### 3. papaparse (5.5.3)

**Purpose:** Parse uploaded CSV files in `src/utils/favoritesParser.ts`. The upload code exists, but the interface does not use it.

---

#### 4. react-spring (10.0.3)

Installed but not used. Animations use Tailwind CSS classes.

---

### Development Dependencies

#### 1. Tailwind CSS (3.4.19)

**Purpose:** Utility-first CSS framework

**How it works:**
```typescript
// Instead of writing CSS:
<div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-5">

// Translates to:
.element {
  background-color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(4px);
  border-radius: 1.5rem;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  padding: 1.25rem;
}
```

**Configuration (tailwind.config.js):**
```javascript
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    // also ./pages and ./components
  ],
  theme: {
    extend: {
      screens: {
        short: { raw: '(max-height: 500px)' },
      },
    },
  },
  plugins: [],
};
```

**Features used:**
```
Layout:      grid, flex, space-y, gap
Sizing:      w-full, h-screen, max-w-7xl
Colors:      bg-blue-500, text-white, from-emerald-400
Effects:     backdrop-blur, shadow-2xl, hover:scale-105
Responsive:  lg:col-span-8, md:grid-cols-2
Animations:  animate-pulse, transition-all
```

**Benefits:**
- No custom CSS files needed
- Consistent design system
- Responsive by default
- Small production bundle (purges unused styles)

---

#### 2. PostCSS (8.5.6) & Autoprefixer (10.4.21)

**Purpose:** CSS processing and vendor prefixing

**How it works:**
```
Tailwind CSS → PostCSS → Autoprefixer → Optimized CSS
```

**What it does:**
```css
/* You write: */
backdrop-filter: blur(10px);

/* It outputs: */
-webkit-backdrop-filter: blur(10px);
backdrop-filter: blur(10px);
```

**Integration:**
- Automatic in Next.js
- Configured in `postcss.config.js`
- Ensures browser compatibility

---

#### 3. ESLint (8.57.1) + eslint-config-next (14.2.15)

**Purpose:** Code quality and consistency

**What it checks:**
- React best practices
- Next.js specific rules
- Unused variables
- Missing dependencies in useEffect
- Accessibility issues

**Usage:**
```bash
npm run lint  # Check for issues
```

**Configuration:**
- `.eslintrc.json` extends Next.js config
- Catches common React mistakes
- Enforces consistent code style

---

#### 4. TypeScript Type Definitions

**@types/node (20.16.12)**
- Node.js API types
- Process, environment variables

**@types/react (18.3.12)**
- React API types
- JSX type definitions

**@types/react-dom (18.3.1)**
- ReactDOM types
- Event handlers

---

## Project Architecture

### Directory Structure

```
videoke-Christmas/
│
├── app/                          # Next.js App Router
│   ├── api/                     # API routes
│   │   ├── favorites/route.ts       # Read favorites
│   │   ├── favorites/add/route.ts   # Save a song to favorites
│   │   └── youtube/search/route.ts  # Search YouTube
│   ├── layout.tsx               # Root layout (HTML, fonts, YouTube script)
│   └── page.tsx                 # Main application page
│
├── src/
│   ├── components/              # React components
│   │   ├── SearchBar.tsx       # Search input, voice & search buttons
│   │   ├── FavoritesUploader.tsx      # Favorites box (reload, clear)
│   │   ├── FavoritesGroupSelector.tsx # Favorites groups
│   │   ├── SongResults.tsx     # Display search results
│   │   ├── QueueSidebar.tsx    # Queue management panel
│   │   ├── DraggableQueueItem.tsx  # Individual queue item
│   │   ├── VideoPlayer.tsx     # YouTube player & fullscreen
│   │   ├── CompactQueue.tsx    # Mobile queue view
│   │   ├── ScoreDisplay.tsx    # (Unused - scoring feature)
│   │   └── MicControls.tsx     # (Unused - mic feature)
│   │
│   ├── constants/index.ts       # Shared settings
│   │
│   ├── hooks/                   # Custom React hooks
│   │   ├── useQueue.ts         # Queue state, saved in local storage
│   │   ├── useFavorites.ts     # Favorites loading & groups
│   │   ├── useVoiceSearch.ts   # Speech to text
│   │   ├── useYouTubeSearch.ts # YouTube search & cache
│   │   ├── useDebounce.ts      # Debounce utility
│   │   ├── useMicrophone.ts    # (Unused - mic feature)
│   │   ├── useAudioAnalysis.ts # (Unused - audio feature)
│   │   └── usePerformanceScoring.ts  # (Unused)
│   │
│   ├── types/                   # TypeScript type definitions
│   │   ├── index.ts            # Main type exports
│   │   └── youtube.ts          # YouTube-specific types
│   │
│   ├── utils/                   # Utility functions
│   │   ├── errorHandling.ts    # User-friendly error messages
│   │   └── favoritesParser.ts  # Favorites parsing & grouping
│   │
│   └── index.css               # Global styles & Tailwind imports
│
├── song_hits/my_favorites.xlsx  # Favorites spreadsheet
│
├── .env.local                   # Environment variables (API key)
├── package.json                 # Dependencies & scripts
├── tsconfig.json               # TypeScript configuration
├── tailwind.config.js          # Tailwind configuration
├── next.config.js              # Next.js configuration
└── postcss.config.js           # PostCSS configuration
```

---

### Component Hierarchy

```
App (page.tsx)
│
├── FavoritesUploader
│   └── Song count + Reload + Clear
│
├── SearchBar
│   └── Input + Microphone + Search Button
│
├── FavoritesGroupSelector (while the queue is empty)
│   └── Group + "Add All to Queue" Button
│
├── SongResults (conditional)
│   └── Results[]
│       └── Song Card + "Add to Queue" Button
│
├── QueueSidebar (conditional)
│   ├── Header + Clear All
│   ├── Now Playing Section
│   │   ├── Current Song Info
│   │   └── Prev/Next Buttons
│   └── Full Queue Section
│       └── DraggableQueueItem[]
│           ├── Song Info
│           ├── Play Button
│           └── Remove Button
│
├── VideoPlayer (conditional)
│   ├── Fullscreen Button
│   ├── Now Playing Header
│   │   ├── Prev Button
│   │   ├── Song Title
│   │   └── Next Button
│   └── YouTube Component
│       └── Video Player
│
└── CompactQueue (small screens)
    └── Current Song + Prev/Next + Up Next
```

---

## Data Flow

### State Management Architecture

```
┌─────────────────────────────────────────────────┐
│                  app/page.tsx                    │
│              (Main Application)                  │
└─────────────────────────────────────────────────┘
                      │
        ┌─────────────┼─────────────┐
        │             │             │
        ▼             ▼             ▼
   ┌─────────┐  ┌──────────┐  ┌─────────┐
   │ Search  │  │  Queue   │  │  Video  │
   │  State  │  │  State   │  │  State  │
   └─────────┘  └──────────┘  └─────────┘
        │             │             │
        │             │             │
   useYouTube    useQueue      Current Song
    Search                      from Queue
```

### 1. Search Flow

```typescript
User Input
    ↓
SearchBar Component
    ↓
memoizedSearchSongs(query)
    ↓
Matching favorites shown immediately
    ↓
useYouTubeSearch Hook (5-minute cache)
    ↓
/api/youtube/search (server)
    ↓
YouTube Data API v3
    ↓
Keep only videos that can be embedded
    ↓
Update songs state
    ↓
SongResults Component renders
    ↓
User clicks "Add to Queue"
    ↓
addToQueue(song)
    ↓
YouTube songs also saved through /api/favorites/add
```

### 2. Queue Management Flow

```typescript
useQueue Hook manages:
├── queue: QueueItem[]           // All songs
├── currentSongIndex: number     // Which song is playing
├── currentSong: QueueItem | null
└── nextSongs: QueueItem[]       // Upcoming songs

Operations:
├── addToQueue(song)
│   └── Adds unique queueId + timestamp
├── removeFromQueue(queueId)
│   └── Filters out song, adjusts currentIndex
├── reorderQueue(fromIndex, toIndex)
│   └── Drag-and-drop reordering
├── playNext()
│   └── currentSongIndex++
├── playPrevious()
│   └── currentSongIndex--
├── playSong(queueId)
│   └── Jump to specific song
└── clearQueue()
    └── Empties the queue
```

The queue is saved in the browser's local storage, so it survives a refresh. Each device and browser has its own queue.

### 3. Video Playback Flow

```typescript
Queue has songs
    ↓
Auto-play first song (useEffect)
    ↓
VideoPlayer receives currentSong
    ↓
YouTube component loads video
    ↓
User watches/sings
    ↓
Video ends → onVideoEnd()
    ↓
playNext() called
    ↓
currentSongIndex increments
    ↓
New song loads automatically
```

### 4. Favorites Flow

```
Page opens → useFavorites → GET /api/favorites
    ↓
Server reads the files in song_hits/
    ↓
Songs grouped by the "Group" column
    ↓
"Add All to Queue" adds a whole group

YouTube song added → POST /api/favorites/add
    ↓
Input validated, duplicates skipped
    ↓
Row added to my_favorites.xlsx in the "To Organize" group
```

**Spreadsheet columns:** `Title of Song`, `Name of Artist`, `YouTube URL`, `Group`

**Limitations:**
- Excel and the app write to the same file, so close it in Excel before adding songs
- `next build` reads favorites once at build time, so a production build may not show new songs until it is rebuilt
- Hosts such as Vercel and Netlify do not keep changes to local files. Hosting the app online would need a database for favorites

---

## Component Integration

### How Components Work Together

#### 1. SearchBar → SongResults → Queue

```typescript
// SearchBar.tsx
export const SearchBar = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    onSearch(query);  // Triggers API call
  };

  return (
    <input onChange={(e) => setQuery(e.target.value)} />
    <button onClick={handleSearch}>Search</button>
  );
};

// app/page.tsx
const { songs, searchSongs } = useYouTubeSearch();

<SearchBar onSearch={memoizedSearchSongs} isLoading={isSearching} />
<SongResults
  favoriteSongs={favoriteResults}
  youtubeSongs={songs.slice(0, 3)}
  onSongSelect={handleSongSelect}  // Adds to queue, saves YouTube songs
/>
```

#### 2. Queue → VideoPlayer Synchronization

```typescript
// app/page.tsx
const { queue, currentSong, currentSongIndex, playNext } = useQueue();

// VideoPlayer receives current song
<VideoPlayer
  currentSong={currentSong}
  onVideoEnd={playNext}      // Auto-advance
  onNext={playNext}          // Manual skip
  onPrevious={playPrevious}
/>

// QueueSidebar shows same state
<QueueSidebar
  queue={queue}
  currentSongIndex={currentSongIndex}
  onPlaySong={playSong}      // Jump to song
/>
```

#### 3. Drag-and-Drop Queue Reordering

```typescript
// DraggableQueueItem.tsx
const handleDragStart = (e: DragEvent) => {
  e.dataTransfer.setData('text/plain', index.toString());
};

const handleDrop = (e: DragEvent) => {
  const fromIndex = parseInt(e.dataTransfer.getData('text/plain'));
  const toIndex = index;
  onDrop(fromIndex, toIndex);  // Callback to parent
};

// QueueSidebar.tsx
const handleDrop = (fromIndex, toIndex) => {
  onReorderQueue(fromIndex, toIndex);  // Updates queue state
};
```

---

## API Integration

### YouTube Data API v3

**Endpoints Used:**
```
https://www.googleapis.com/youtube/v3/search   # Find videos
https://www.googleapis.com/youtube/v3/videos   # Check they can be embedded
```

The browser never calls YouTube's API directly. It calls `/api/youtube/search`, which adds the API key on the server.

**Server route (app/api/youtube/search/route.ts), simplified:**

```typescript
const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY || '';

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get('q');
  // Rejects empty queries and queries over 200 characters

  const response = await fetch(
    `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video` +
    `&videoEmbeddable=true&q=${encodeURIComponent(`${query} karaoke`)}` +
    `&maxResults=10&key=${YOUTUBE_API_KEY}`
  );
  // Keeps up to 5 videos that can be embedded
  return NextResponse.json({ songs, total: songs.length });
}
```

**Browser side (useYouTubeSearch.ts), simplified:**

```typescript
const response = await fetch(`/api/youtube/search?q=${encodeURIComponent(query)}`);
const data = await response.json();
setSongs(data.songs);  // The page shows the first 3
```

Results are cached in memory for 5 minutes, for up to 50 searches.

**Error Handling (errorHandling.ts):**

```typescript
export const createUserFriendlyError = (error: unknown): string => {
  if (error instanceof Error) {
    // Access denied (key problem or quota used up)
    if (error.message.includes('403')) {
      return 'YouTube API access denied. Please check your API key configuration.';
    }

    // API quota exceeded
    if (error.message.includes('quotaExceeded')) {
      return 'YouTube API quota exceeded. Please try again later.';
    }

    // Invalid API key
    if (error.message.includes('keyInvalid')) {
      return 'Invalid YouTube API key. Please check your configuration.';
    }

    // Network error
    if (error.message.includes('NetworkError')) {
      return 'Network error. Please check your internet connection.';
    }

    return error.message;
  }
  return 'An unexpected error occurred.';
};
```

**API Response Structure:**

```json
{
  "items": [
    {
      "id": {
        "videoId": "dQw4w9WgXcQ"
      },
      "snippet": {
        "title": "Song Title - Karaoke Version",
        "channelTitle": "Channel Name",
        "thumbnails": {
          "medium": {
            "url": "https://..."
          }
        }
      }
    }
  ]
}
```

---

## Build & Deployment

### Development Mode

```bash
npm run dev
```

**What happens:**
1. Next.js starts development server
2. TypeScript compilation in watch mode
3. Hot Module Replacement (HMR) enabled
4. Fast Refresh for instant updates
5. Server runs on http://localhost:3000
6. Reads environment from `.env.local`

Use `npm run dev:mobile` to allow other devices on the same WiFi to open the app.

**Development Features:**
- Source maps for debugging
- Detailed error messages
- React DevTools support
- Unoptimized builds (faster compilation)

---

### Production Build

```bash
npm run build
```

**Build Process:**
1. TypeScript type checking
2. Component compilation
3. Tailwind CSS purging (removes unused styles)
4. JavaScript minification
5. Code splitting
6. Asset optimization
7. Creates `.next/` folder with optimized build

**Output:**
```
.next/
├── static/
│   ├── chunks/         # JavaScript bundles
│   ├── css/            # Optimized CSS
│   └── media/          # Images, fonts
├── server/             # Server-side code
└── cache/              # Build cache
```

---

### Production Server

```bash
npm run build
npm start
```

**What happens:**
- Serves optimized production build
- Runs on port 3000
- No HMR or Fast Refresh
- Compressed assets
- Optimal performance

---

## Type System

### Core Types (src/types/index.ts)

```typescript
// Base YouTube song structure
export interface YouTubeSong {
  id: string;              // YouTube video ID
  title: string;           // Video title
  channelTitle: string;    // Channel name
  thumbnail: string;       // Thumbnail image URL
  duration?: string;
}

// Queue-specific extension
export interface QueueItem extends YouTubeSong {
  queueId: string;         // Unique identifier for queue
  queuePosition: number;   // Place in the queue
  addedBy: string;
  addedAt: Date;           // When it was added
}

// Favorite loaded from the spreadsheet
export interface FavoriteSong extends YouTubeSong {
  artist: string;
  group: string;
  sourceUrl: string;
  isFavorite: true;
}
```

### Component Props Types

```typescript
// SearchBar
interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

// SongResults
interface SongResultsProps {
  favoriteSongs?: FavoriteSong[];
  youtubeSongs?: YouTubeSong[];
  songs?: YouTubeSong[];
  onSongSelect: (song: YouTubeSong) => void;
  isLoading: boolean;
  error: string;
  onClearResults?: () => void;
}

// VideoPlayer
interface VideoPlayerProps {
  currentSong: YouTubeSong | null;
  onVideoEnd?: () => void;
  onVideoPlay?: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
  currentSongIndex?: number;
  queueLength?: number;
}

// QueueSidebar
interface QueueSidebarProps {
  queue: QueueItem[];
  currentSongIndex: number;
  onPlaySong: (queueId: string) => void;
  onRemoveFromQueue: (queueId: string) => void;
  onReorderQueue: (fromIndex: number, toIndex: number) => void;
  onClearQueue: () => void;
  onNext: () => void;
  onPrevious: () => void;
}
```

### Hook Return Types

```typescript
// useYouTubeSearch
interface UseYouTubeSearchReturn {
  songs: YouTubeSong[];
  isLoading: boolean;
  error: string;
  searchSongs: (query: string) => Promise<void>;
}

// useQueue
interface UseQueueReturn {
  queue: QueueItem[];
  currentSong: QueueItem | null;
  currentSongIndex: number;
  nextSongs: QueueItem[];
  addToQueue: (song: YouTubeSong) => void;
  removeFromQueue: (queueId: string) => void;
  reorderQueue: (fromIndex: number, toIndex: number) => void;
  playNext: () => void;
  playPrevious: () => void;
  playSong: (queueId: string) => void;
  clearQueue: () => void;
}
```

---

## Performance Optimizations

### 1. React Memoization

```typescript
// Prevent unnecessary re-renders
const memoizedSearchSongs = useCallback((query: string) => {
  setSearchQuery(query);
  setFavoriteResults(searchFavorites(query));
  searchSongs(query);
}, [searchSongs, searchFavorites]);

// Pass memoized version to child
<SearchBar onSearch={memoizedSearchSongs} />
```

### 2. Conditional Rendering

```typescript
// Only render components when needed
{queue.length > 0 && <QueueSidebar />}
{searchQuery && <SongResults />}
{currentSong && <VideoPlayer />}
```

### 3. Code Splitting

Next.js automatically splits JavaScript into separate bundles.

### 4. CSS Purging

Tailwind includes only the classes the app uses.

### 5. Search Cache and Delayed Saving

- Repeated searches within 5 minutes use the cached results
- Search waits 300ms after typing stops
- The queue is saved to local storage at most every 500ms

---

## Environment Configuration

### Environment Variables (.env.local)

```bash
# YouTube API Configuration
YOUTUBE_API_KEY=your_api_key_here
```

**Access in code (server only):**
```typescript
const apiKey = process.env.YOUTUBE_API_KEY;
```

**Security:**
- `.env.local` is in `.gitignore`
- Never commit API keys to git
- Do not add a `NEXT_PUBLIC_` prefix, because those variables are exposed to the browser

---

## Integration Summary

### How Everything Works Together

```
User opens app in browser
    ↓
Next.js serves the page
    ↓
React hydrates the page
    ↓
TypeScript-compiled JavaScript loads
    ↓
Tailwind CSS applies styles
    ↓
Components mount
    ↓
Hooks initialize state
    ↓
User interacts with SearchBar
    ↓
useYouTubeSearch calls /api/youtube/search
    ↓
Results display in SongResults
    ↓
User adds song to queue
    ↓
useQueue updates state
    ↓
VideoPlayer receives current song
    ↓
react-youtube loads video
    ↓
User watches/sings
    ↓
Video ends → playNext()
    ↓
Cycle continues
```

---

## Technology Decisions & Rationale

### Why Next.js?
- **Fast Refresh:** Instant feedback during development
- **Built-in TypeScript:** Zero configuration
- **App Router:** Modern, file-based routing
- **API routes:** Keep the YouTube key on the server and access the favorites file

### Why React?
- **Component reusability:** SearchBar, QueueSidebar, etc.
- **State management:** Hooks for clean state logic
- **Large ecosystem:** Easy to find solutions
- **Performance:** Virtual DOM for efficient updates

### Why TypeScript?
- **Catch bugs early:** Type errors at compile time
- **Better IDE support:** Autocomplete, refactoring
- **Self-documenting:** Types serve as documentation
- **Refactoring confidence:** Safe to change code

### Why Tailwind CSS?
- **Fast development:** No context switching to CSS files
- **Consistent design:** Utility classes enforce consistency
- **Small bundle:** Purges unused styles in production
- **Responsive:** Mobile-first utilities built-in

### Why react-youtube?
- **Official wrapper:** Uses YouTube IFrame API
- **Event handling:** Easy to hook into video lifecycle
- **Reliable:** Well-maintained library
- **Type support:** TypeScript definitions included

---

## Browser Compatibility

### Supported Browsers

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Fully supported |
| Edge | 90+ | ✅ Fully supported |
| Firefox | 88+ | ✅ Fully supported |
| Safari | 14+ | ✅ Supported (use `http://` addresses) |
| Mobile Safari | 14+ | ✅ Supported |
| Chrome Mobile | 90+ | ✅ Supported |

### Required Features

- ES6 JavaScript
- Fetch API
- CSS Grid & Flexbox
- HTML5 Video
- Local Storage
- Web Speech API (voice search only; needs `localhost` or `https://`)
- Fullscreen API (optional; the app has a fallback)
- Drag and Drop API

---

## Future Extensibility

### Current Architecture Supports:

**✅ Easy to add:**
- More search filters
- Playlist saving
- Volume controls
- Playback speed
- Loop functionality
- History tracking

**✅ Moderate effort:**
- User accounts (auth)
- Hosting online, with a database for favorites
- Collaborative queues
- Song recommendations

**✅ Not used, but code exists:**
- Favorites file upload (`uploadFavoritesFile` in useFavorites.ts)
- Microphone controls (MicControls.tsx)
- Microphone input (useMicrophone.ts)
- Audio analysis (useAudioAnalysis.ts)
- Performance scoring (usePerformanceScoring.ts)
- Score display (ScoreDisplay.tsx)

---

## Dependencies License Summary

| Package | License | Commercial Use |
|---------|---------|----------------|
| Next.js | MIT | ✅ Yes |
| React | MIT | ✅ Yes |
| TypeScript | Apache 2.0 | ✅ Yes |
| Tailwind CSS | MIT | ✅ Yes |
| react-youtube | MIT | ✅ Yes |
| xlsx | Apache 2.0 | ✅ Yes |
| papaparse | MIT | ✅ Yes |
| react-spring | MIT | ✅ Yes |

**All dependencies use permissive licenses suitable for personal and commercial use.**

---

## Summary

Personal Videoke leverages a modern, well-integrated stack:

1. **Next.js** provides the foundation and development experience
2. **React** handles the component architecture and state
3. **TypeScript** ensures type safety and code quality
4. **Tailwind CSS** creates a beautiful, responsive UI
5. **react-youtube** integrates YouTube video playback
6. **YouTube API** provides the content search, through a server-side route
7. **Custom hooks** abstract complex logic
8. **Component composition** creates a maintainable codebase

Each technology serves a specific purpose and integrates seamlessly with the others to create a fast, reliable, and enjoyable karaoke experience.

---

**Last Updated:** December 2026
**Version:** 0.1.0 (`master` branch)
