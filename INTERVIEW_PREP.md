# Portfolio Website — Complete Interview Preparation Guide

---

## 1. PROJECT OVERVIEW

**Project Name:** Full Stack Developer Portfolio with Blog  
**Type:** Full Stack Web Application  
**Built by:** Anjali K.S.  
**Purpose:** Personal portfolio to showcase projects, experience, skills, and technical writing — deployed as a live URL for resume, LinkedIn, and Naukri profiles.

**Live Stack:**
- Frontend → React + Vite + Tailwind CSS v4
- Backend → Node.js + Express.js
- Database → MongoDB + Mongoose
- Deployment → Vercel (frontend) + Render (backend) + MongoDB Atlas

---

## 2. COMPLETE TECH STACK

### Frontend
| Technology | Version | Why chosen |
|---|---|---|
| React | 18 | Component-based UI, fast re-renders with Virtual DOM |
| Vite | 8 | Faster than CRA — HMR in <100ms, ESBuild bundler |
| Tailwind CSS | v4 | Utility-first, no CSS context switching, smaller bundle |
| react-icons | latest | Icon library (Feather icons used throughout) |
| axios | latest | HTTP client with interceptor support and cleaner API than fetch |
| react-router-dom | v6 | Client-side routing (SPA navigation) |

### Backend
| Technology | Version | Why chosen |
|---|---|---|
| Node.js | 23 | Non-blocking I/O, same language as frontend, huge ecosystem |
| Express.js | 5 | Minimal, unopinionated web framework for REST APIs |
| Mongoose | 9 | ODM for MongoDB — schema validation, middleware, type casting |
| express-validator | 7 | Input sanitisation and validation on API routes |
| cors | 2 | Configurable Cross-Origin Resource Sharing middleware |
| dotenv | 17 | Loads environment variables from .env file |

### Database
| Technology | Why chosen |
|---|---|
| MongoDB | Schema-flexible — blog posts and contact forms have different shapes. JSON-native storage fits JS stack perfectly |
| MongoDB Atlas | Free 512MB cloud cluster — no server to manage |

---

## 3. PROJECT FOLDER STRUCTURE

```
Potfolio/
├── frontend/                    ← React + Vite app
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx       ← Sticky nav + dark/light toggle
│   │   │   ├── Hero.jsx         ← Landing section with CTA
│   │   │   ├── About.jsx        ← Bio + stats cards
│   │   │   ├── Skills.jsx       ← Tech stack grouped cards
│   │   │   ├── Projects.jsx     ← Project showcase cards
│   │   │   ├── Experience.jsx   ← Timeline of jobs
│   │   │   ├── Certifications.jsx ← Certs + achievements
│   │   │   ├── Blog.jsx         ← Blog cards + modal trigger
│   │   │   ├── BlogModal.jsx    ← Animated article reader popup
│   │   │   ├── Contact.jsx      ← Contact info + form
│   │   │   └── Footer.jsx       ← Footer with social links
│   │   ├── ThemeContext.jsx     ← Dark/light state + View Transition logic
│   │   ├── api.js               ← Axios instance with base URL from env
│   │   ├── App.jsx              ← Root component composing all sections
│   │   ├── main.jsx             ← ReactDOM entry, wraps app in ThemeProvider
│   │   └── index.css            ← Tailwind import + CSS variables + animations
│   ├── vite.config.js           ← Vite config with Tailwind plugin + API proxy
│   └── .env.example             ← VITE_API_URL template
│
├── backend/                     ← Node.js + Express API
│   ├── src/
│   │   ├── models/
│   │   │   ├── Post.js          ← Mongoose schema for blog posts
│   │   │   └── Contact.js       ← Mongoose schema for contact messages
│   │   ├── routes/
│   │   │   ├── posts.js         ← GET /api/posts, GET /api/posts/:slug, POST
│   │   │   └── contact.js       ← POST /api/contact
│   │   └── app.js               ← Express app, CORS, MongoDB connect, listen
│   ├── seed.js                  ← Script to seed 3 blog posts into MongoDB
│   ├── .env                     ← MONGO_URI, PORT, CLIENT_URL
│   └── package.json
│
└── .gitignore                   ← node_modules, dist, .env excluded
```

---

## 4. FRONTEND — DEEP DIVE

### 4.1 Vite over Create React App
- Vite uses **native ES modules** in dev — no bundling step, instant server start
- HMR (Hot Module Replacement) updates in ~10ms vs CRA's ~2 seconds
- Uses **ESBuild** for transpilation (Go-based, 100x faster than Babel)
- Production build uses **Rollup** for optimal tree-shaking

### 4.2 Tailwind CSS v4 — Key Differences from v3
- Config file replaced by **CSS-first configuration** using `@theme {}` in index.css
- Dark mode configured with `@variant dark (&:where(.dark, .dark *))` — class-based strategy
- New canonical class names: `bg-linear-to-r` (not `bg-gradient-to-r`), `shrink-0` (not `flex-shrink-0`)
- Custom theme tokens defined in `@theme {}` block resolve to CSS custom properties automatically

### 4.3 Component Architecture
Every section is a **self-contained component** with:
- Its own data (hardcoded constants at the top — no prop drilling for static data)
- Local state only when needed (Blog: `selected` post state; Contact: `form` + `status` state)
- No global state library needed — ThemeContext is the only shared state

### 4.4 Dark / Light Theme Implementation

**Strategy:** Class-based dark mode — the `dark` class is toggled on `<html>` element.

**ThemeContext.jsx does three things:**
1. Reads initial preference from `localStorage`, falls back to `prefers-color-scheme`
2. Syncs the `dark` class on `<html>` via `useEffect` whenever state changes
3. Persists to `localStorage` so preference survives page refresh

**CSS Variables approach:**
```css
:root {
  /* Light theme defaults */
  --bg: #f8fafc;
  --bg-card: #ffffff;
  --border: #e2e8f0;
}
.dark {
  /* Dark theme overrides */
  --bg: #0a0a0f;
  --bg-card: #13131a;
  --border: #2a2a3a;
}
```
Components use Tailwind classes with `dark:` prefix:
`bg-white dark:bg-[#13131a]` — light uses white, dark uses deep dark card.

### 4.5 View Transitions API — Theme Animation

When the sun/moon button is clicked, a **circle expands from the exact click coordinates** revealing the new theme.

**How it works (step by step):**
1. Capture `e.clientX` and `e.clientY` from the click event
2. Calculate `maxRadius` — distance from click point to the farthest corner of the viewport using `Math.hypot()`
3. Call `document.startViewTransition(() => setDark(!dark))` — this takes a screenshot of the current state, applies the change, then animates between them
4. In `transition.ready`, animate `::view-transition-new(root)` with `clip-path` from `circle(0px at x y)` to `circle(maxRadius at x y)`
5. The new theme is always on `z-index: 9999` so it "grows" on top

**Why `::view-transition-new(root)` always (not old)?**
- Always animating the NEW state expanding means the effect is identical in both directions — a circle of the incoming theme grows over the page
- Using `::view-transition-old` for one direction gave an asymmetric "shrinking" effect instead of "growing"

**Browser support:** Chrome 111+, Edge 111+. Safari uses instant fallback (no crash).

```js
// Fallback for Safari
if (!document.startViewTransition) {
  setDark((d) => !d);
  return;
}
```

### 4.6 Blog Modal — Animation System

**Open animation:** `cubic-bezier(0.34, 1.56, 0.64, 1)` — this is a spring curve. The `1.56` overshoot value makes the modal scale slightly past 1 then settle, creating a natural bounce feel.

**Close animation:** Simple `ease-in` — faster exit feels more responsive.

**Two-phase state:** `phase: 'enter' | 'exit'`
- On open: render modal with `modal-enter` class immediately
- On close: switch to `modal-exit`, wait 220ms (animation duration), THEN call `onClose()` to unmount — this prevents the modal from disappearing before the animation finishes

**Body scroll lock:** `document.body.style.overflow = 'hidden'` on mount, restored in cleanup — prevents background scrolling while modal is open.

**Three ways to close:** ESC key (event listener), backdrop click (check `e.target === overlayRef.current`), close button / footer button.

**Mini markdown renderer:** Custom `renderContent()` function parses the article content string line-by-line:
- Lines starting with `##` → `<h2>`
- Lines starting with `- ` → `<li>` with `▸` bullet
- `**text**` → `<strong>` via regex replace
- Empty lines → spacer `<div>`

### 4.7 Navbar Behaviour
- Starts transparent with `py-5` padding
- On scroll > 40px: adds `bg-white/90 dark:bg-[#0a0a0f]/90` + `backdrop-blur-md` + border — creates frosted glass effect
- Mobile: hamburger menu toggled with `open` state, renders below navbar as full-width dropdown
- Scroll-to-section: uses `document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })` — native smooth scroll, no library

### 4.8 Hero Section Details
- `animate-pulse` on the green availability dot — CSS animation, no JS
- `animate-bounce` on the scroll hint arrow — CSS animation
- Background glow: `absolute` div with `blur-3xl` — Tailwind's `blur` utility uses CSS `filter: blur()`, creates a soft radial gradient-like glow without an actual gradient element
- Gradient text: `bg-linear-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent` — background is clipped to text shape, text itself is transparent so background shows through

---

## 5. BACKEND — DEEP DIVE

### 5.1 Express.js Setup (app.js)

```
Request → CORS middleware → express.json() → Router → Controller → MongoDB → Response
```

**CORS configuration:** Dynamic origin check — allows localhost:5173 in dev and the Vercel URL in production. Uses a function-form `origin` option to check `origin.startsWith()` so preview deployments (Vercel creates unique URLs per commit) also work.

### 5.2 MongoDB Schemas

**Post schema:**
```
title      String  required  — article headline
slug       String  required, unique — URL-safe identifier (e.g. "websocket-vs-sse")
excerpt    String  required  — 1-2 sentence summary shown on cards
content    String  required  — full article in simple markdown
tags       [String]          — array of tag strings
readTime   String            — e.g. "8 min read"
published  Boolean default:true — unpublished posts excluded from GET
timestamps: true              — createdAt and updatedAt added automatically
```

**Contact schema:**
```
name       String  required, trimmed
email      String  required, lowercase normalised
message    String  required
timestamps: true   — know exactly when message was sent
```

### 5.3 API Routes

| Method | Route | What it does |
|---|---|---|
| GET | `/api/posts` | Returns all published posts, excludes `content` field (saves bandwidth on listing) |
| GET | `/api/posts/:slug` | Returns single post WITH content (for full article read) |
| POST | `/api/posts` | Creates a new post (admin use — no auth middleware yet) |
| POST | `/api/contact` | Validates and saves contact form submission |
| GET | `/api/health` | Health check endpoint — returns `{ status: 'ok' }` |

### 5.4 Validation with express-validator
Every POST route validates input before touching the database:
- `body('email').isEmail().normalizeEmail()` — checks format and lowercases
- `body('message').isLength({ min: 10 })` — prevents empty/spam messages
- `validationResult(req)` — collects all errors, returns 400 with error array if any fail
- Database is never called if validation fails — protects against malformed data

### 5.5 Error Handling
- Duplicate slug (unique index violation) returns `409 Conflict` — not a generic 500
- MongoDB connection failure calls `process.exit(1)` — intentional crash so the process manager restarts with the correct config rather than serving requests with no DB

### 5.6 Seed Script (seed.js)
- Standalone script run once: `node seed.js`
- Connects to MongoDB, clears existing posts with `deleteMany({})`, inserts 3 sample articles
- Disconnects after — doesn't keep connection alive
- Used for local dev and initial production data population

---

## 6. DEPLOYMENT ARCHITECTURE

```
Browser
  │
  ├─→ Vercel CDN (frontend - React build)
  │     └─→ HTTPS, global edge network, auto SSL
  │
  └─→ Render (backend - Node.js)
        └─→ MongoDB Atlas (cloud database)
              └─→ Free M0 cluster, 512MB
```

**Why Vercel for frontend?**
- Deploys from GitHub push automatically
- Built-in CDN — serves static files from the edge closest to the user
- Free SSL certificate
- Preview deployments on every PR

**Why Render for backend?**
- Free tier supports Node.js web services
- Auto-deploys from GitHub
- Managed SSL
- Note: Free tier sleeps after 15 mins of inactivity — first request after sleep takes ~30 seconds (cold start). Paid tier ($7/month) removes this.

**Why MongoDB Atlas?**
- Free M0 cluster (512MB) — enough for a portfolio blog
- No server management — fully managed
- Built-in backups, monitoring dashboard
- Global cluster option for low-latency reads

**Environment Variables strategy:**
- `.env` files never committed to Git (in `.gitignore`)
- `.env.example` committed as a template
- `VITE_` prefix required for Vite to expose env vars to the browser bundle (security — non-prefixed vars stay server-side only)
- Backend reads `process.env.MONGO_URI` at runtime via `dotenv`

---

## 7. KEY TECHNICAL DECISIONS — "WHY DID YOU CHOOSE X?"

### Why React over Vue or plain HTML?
React's component model maps perfectly to a portfolio — each section (Hero, About, Skills) is a reusable, independent unit. The Virtual DOM batches DOM updates efficiently. The ecosystem (react-icons, react-router-dom) is the largest in frontend. For a portfolio that may grow (adding blog post pages, admin panel), React scales better than plain HTML.

### Why MongoDB over PostgreSQL?
Blog posts don't have a fixed schema — some might have cover images, some have code blocks, some have reading levels. MongoDB's flexible document model accommodates this without ALTER TABLE migrations. For a simple portfolio, relational joins aren't needed, so the extra structure of PostgreSQL adds complexity without benefit.

### Why Tailwind CSS over plain CSS or styled-components?
- **Plain CSS:** Component CSS files create naming conflicts and specificity wars at scale
- **styled-components:** Runtime CSS-in-JS adds ~15KB to bundle and has performance overhead
- **Tailwind:** Utility classes are co-located with JSX (easier to read and modify), generates only used classes in production (PurgeCSS built-in), dark mode via `dark:` prefix is first-class

### Why Vite over Create React App?
CRA uses Webpack which bundles everything before serving. Vite serves ES modules directly to the browser in dev — no bundling step means instant server start and near-instant HMR. For a portfolio with multiple components, Vite's speed advantage is immediately felt.

### Why not use Next.js?
Next.js adds server-side rendering and routing complexity that a portfolio doesn't need. A portfolio is mostly static content — Vite + React builds it as a fast SPA, deployed as static files on Vercel's CDN. SSR would add server costs and cold starts with no meaningful SEO benefit (Vercel's static hosting already gets fast Lighthouse scores).

---

## 8. FEATURES — MINUTE DETAILS

### Dark/Light Theme
- Toggle persists across page refresh via `localStorage`
- Detects OS preference on first visit via `window.matchMedia('(prefers-color-scheme: dark)')`
- Smooth CSS transition on `body`: `transition: background-color 0.3s ease, color 0.3s ease`
- View Transitions API creates circle reveal — 500ms, `ease-in-out`
- Falls back gracefully on Safari (instant switch, no JS error)

### Blog Modal
- Spring animation on open: `cubic-bezier(0.34, 1.56, 0.64, 1)` — standard spring easing
- Blurred backdrop: `backdrop-blur-sm` + `bg-black/40`
- Scroll locked on body while open
- Three dismiss methods: ESC, backdrop click, close button
- Custom markdown parser (no library) — handles `##`, `- `, `**bold**`
- Max height `85vh` with `overflow-y-auto` — long articles scroll inside the modal

### Contact Form
- Three states: `idle`, `sending`, `sent`, `error`
- Button label changes based on state (Send Message → Sending... → ✓ Message Sent!)
- Button disabled during `sending` and `sent` states — prevents duplicate submissions
- Input validation on both frontend (HTML `required`) and backend (express-validator)
- Submissions saved to MongoDB Contact collection — you can view them in Atlas dashboard

### Responsive Design
- All grids use `sm:` and `lg:` breakpoints — mobile-first
- Navbar collapses to hamburger on < 768px
- Hero text uses `clamp`-equivalent: `text-5xl md:text-6xl`
- Contact form stacks vertically on mobile: `grid md:grid-cols-2`

### Performance
- Production bundle: ~286KB JS (gzipped: ~90KB) — well within budget
- CSS bundle: ~40KB (gzipped: ~7KB) — Tailwind purges unused classes
- No unused dependencies — axios is the only runtime HTTP library
- Images: none currently (portfolio uses CSS/SVG visuals) — zero image load time

---

## 9. INTERVIEW QUESTIONS & ANSWERS

**Q: Walk me through the architecture of this project.**
A: It's a standard three-tier web application. The frontend is a React SPA built with Vite and styled with Tailwind CSS, deployed as static files on Vercel's CDN. The backend is a Node.js Express REST API running on Render, connected to a MongoDB Atlas cloud database. The frontend calls the backend API for blog posts and to submit contact form messages.

**Q: How does the dark mode work technically?**
A: I use a React Context called ThemeContext that manages a `dark` boolean. When toggled, it adds or removes the `dark` class on the HTML root element. All components use Tailwind's `dark:` prefix — for example `bg-white dark:bg-[#13131a]`. The preference is read from localStorage on first load, falling back to the OS `prefers-color-scheme` media query. This means the theme survives page refresh and respects the user's system setting on the first visit.

**Q: What is the View Transitions API and why did you use it?**
A: The View Transitions API is a browser-native animation API that lets you animate between two DOM states. I used it to create a circle-reveal animation when switching themes — a circle expands from the exact pixel where you clicked the toggle button, revealing the new theme underneath. It works by taking a screenshot of the current state, applying the DOM change, then animating between the two screenshots using CSS clip-path. I chose it over CSS transitions because it can animate across the entire page simultaneously — something impossible with per-element CSS transitions.

**Q: Why did you choose MongoDB for this project?**
A: Blog posts benefit from a flexible schema — different articles might have different fields in the future (cover images, reading level, series). MongoDB's document model handles this without schema migrations. The data relationships are simple (no complex joins needed), so the flexibility of a document database outweighs the consistency benefits of a relational database for this use case.

**Q: How do you handle CORS between Vercel and Render?**
A: The Express backend uses a dynamic CORS origin function. It checks if the incoming `origin` header starts with the allowed URL (either localhost for dev or the Vercel URL set via environment variable). Using `startsWith` instead of exact match is important because Vercel creates unique preview URLs for each deployment (like `portfolio-git-feature-branch.vercel.app`), and these need to be allowed without hardcoding every possible URL.

**Q: How does the blog modal animation work?**
A: I use a two-phase animation approach. The modal component tracks a `phase` state — either `enter` or `exit`. On mount it's in `enter` phase and plays a CSS keyframe animation that scales from 0.93 to 1 with an upward translate, using a spring cubic-bezier curve for the bounce feel. When close is triggered, I switch to `exit` phase and use `setTimeout` to delay the actual unmount by 220ms — matching the exit animation duration — so the modal doesn't disappear before the animation finishes.

**Q: What would you improve if you had more time?**
A: I'd add JWT authentication for an admin panel to write and publish blog posts through the UI instead of the seed script. I'd also add SEO meta tags using react-helmet (title, description, og:image per page). For the blog, I'd add a proper markdown parser like `marked` to support code blocks with syntax highlighting. And I'd replace Render's free tier with a persistent server to eliminate the cold start delay on the backend.

**Q: How did you handle environment variables across local dev and production?**
A: I use Vite's built-in environment variable system. Variables prefixed with `VITE_` are bundled into the frontend at build time. In development, the `vite.config.js` proxy forwards `/api/*` requests to `localhost:5000`, so no environment variable is needed locally. In production, `VITE_API_URL` is set in Vercel's dashboard to the Render backend URL, and my `api.js` axios instance uses this as its `baseURL`. The backend uses `dotenv` to read `MONGO_URI` and `CLIENT_URL` from environment variables set in Render's dashboard.

**Q: How many API endpoints does your backend have?**
A: Five endpoints. `GET /api/posts` returns all published blog posts (excluding full content to save bandwidth). `GET /api/posts/:slug` returns a single post with full content for the modal reader. `POST /api/posts` creates a new post. `POST /api/contact` validates and saves a contact form submission to MongoDB. And `GET /api/health` is a health check endpoint that returns `{ status: 'ok' }` — useful for monitoring and load balancer health probes.

---

## 10. NUMBERS TO REMEMBER

| Metric | Value |
|---|---|
| JS bundle (gzipped) | ~90KB |
| CSS bundle (gzipped) | ~7KB |
| Build time | ~130ms |
| Theme animation duration | 500ms |
| Modal open animation | 300ms (spring) |
| Modal close animation | 220ms |
| Number of React components | 11 |
| Number of API endpoints | 5 |
| MongoDB collections | 2 (posts, contacts) |
| Lines of code (approx) | ~1,200 (frontend) + ~200 (backend) |

---

## 11. TECHNOLOGIES YOU CAN CLAIM EXPERIENCE IN

After building this project you can confidently say:

- React (hooks: useState, useEffect, useContext, useRef)
- Tailwind CSS v4 with dark mode
- Vite build tooling
- Node.js + Express REST API design
- MongoDB + Mongoose (schemas, validation, indexing)
- View Transitions API (browser animation)
- CSS keyframe animations and spring curves
- Axios with environment-based configuration
- React Context API for global state
- Responsive design (mobile-first with Tailwind breakpoints)
- Environment variable management across dev and production
- GitHub → Vercel / Render CI/CD deployment pipeline
- MongoDB Atlas cloud database setup

---

*Document generated for Anjali K.S. — Portfolio project interview preparation*
