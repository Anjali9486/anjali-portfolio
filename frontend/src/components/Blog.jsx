import { useState, useEffect } from 'react';
import api from '../api';
import { FiCalendar, FiClock, FiArrowRight } from 'react-icons/fi';
import BlogModal from './BlogModal';

const FALLBACK_POSTS = [
  {
    _id: '1',
    title: 'How I Built an AI Task Manager with Claude API',
    excerpt: 'A deep dive into building a real-time AI-powered task manager using React, Node.js, WebSocket, and the Claude API for intelligent planning.',
    tags: ['React', 'Node.js', 'Claude API', 'WebSocket'],
    readTime: '8 min read',
    createdAt: '2026-05-10T00:00:00.000Z',
    content: `## Introduction

Building an AI task manager taught me how to combine real-time WebSocket communication with Claude's API to create genuinely useful AI features — not just a chatbot wrapper, but something that actively helps you plan your day.

## Architecture Overview

The stack I chose: **React** frontend, **Node.js + Express** backend, **PostgreSQL** for persistence, **WebSocket** for live updates, and the **Claude API** for AI-powered planning.

The key insight was keeping AI calls async and non-blocking. Users don't wait for Claude — tasks appear instantly, and AI suggestions arrive as a stream a moment later.

## Setting Up the Claude API

The core of the AI feature is a structured prompt that returns JSON:

- Send task list + user's available hours to Claude
- Ask it to prioritise, estimate time, and flag blockers
- Stream the response back over SSE so the UI updates live

## WebSocket for Real-Time Sync

Every task mutation (create, update, complete) broadcasts over a WebSocket room. If you have two tabs open, completing a task in one instantly updates the other.

- Room ID = user ID (from JWT)
- Server emits \`task:updated\` events
- Client merges the update into local state without a full re-fetch

## Key Learnings

- **Stream Claude responses over SSE** for a better UX — don't make users wait for the full response
- **Use structured prompts** with JSON schema to get consistent output from Claude
- **Debounce AI calls** — don't trigger Claude on every keystroke, wait for the user to stop typing
- **Fail gracefully** — if the Claude API is slow or errors, the app still works; AI is enhancement, not core functionality

## What I'd Do Differently

I'd use Claude's tool-use feature instead of JSON prompt engineering. Tool definitions are more reliable than asking the model to "respond only in JSON".`,
  },
  {
    _id: '2',
    title: 'Flutter vs React — My Experience as a Full Stack Developer',
    excerpt: 'After 1.8 years building both Flutter mobile apps and React dashboards at AVASOFT, here is what I learned about when to use each.',
    tags: ['Flutter', 'React', 'Mobile Development'],
    readTime: '6 min read',
    createdAt: '2026-04-20T00:00:00.000Z',
    content: `## Background

At AVASOFT I built the **WARD** and **ACIMA** Flutter apps alongside two enterprise React dashboards. Running both in parallel gave me a direct comparison most developers don't get — same domain, same team, different stacks.

## Where Flutter Won

- **Pixel-perfect custom UI** — Flutter's widget tree gives you exact control. No CSS specificity wars, no browser quirks.
- **Single codebase for iOS + Android** — One PR, two platforms. Our QA cycle was genuinely half the time of a native team.
- **Performance on low-end Android** — Flutter compiles to ARM, not a JS bridge. Smooth 60fps on ₹8,000 phones.
- **Offline-first** — Hive + SQLite integration is first-class. React needs more glue code for the same result.

## Where React Won

- **Ecosystem size** — npm has a package for everything. pub.dev is good but smaller.
- **Hiring** — Finding React developers is easy. Senior Flutter developers are expensive and rare.
- **Data-heavy dashboards** — AG Grid, Recharts, React Table are battle-tested for complex tabular data. Flutter's equivalent libraries aren't there yet.
- **Browser DevTools** — Chrome DevTools is still unmatched for debugging complex state and network issues.

## The Honest Verdict

**Use Flutter when:** you need a polished, native-feel mobile app, your team is small, and you want one codebase.

**Use React when:** you're building data-heavy web dashboards, you need a large hiring pool, or you're already in a JavaScript monorepo.

## What Surprised Me

Flutter's **hot reload** is genuinely faster than Vite's HMR for UI iteration. But React's **ecosystem maturity** saved us weeks on the dashboard — we didn't have to build our own data grid, date picker, or chart library.`,
  },
  {
    _id: '3',
    title: 'WebSocket vs SSE — When to Use What',
    excerpt: 'A practical comparison of WebSocket and Server-Sent Events (SSE) with real examples from enterprise dashboard projects.',
    tags: ['WebSocket', 'SSE', 'Real-Time', 'Node.js'],
    readTime: '5 min read',
    createdAt: '2026-03-15T00:00:00.000Z',
    content: `## The Core Difference

**WebSocket** is a full-duplex protocol — both client and server can send messages at any time over a single persistent TCP connection.

**SSE (Server-Sent Events)** is one-directional — the server pushes events to the client over a long-lived HTTP connection. The client can only send data via normal HTTP requests.

## When to Use WebSocket

Use WebSocket when you need **bidirectional, low-latency communication**:

- Chat applications (messages flowing both ways)
- Collaborative editing (Google Docs-style cursors)
- Multiplayer games (position updates every frame)
- Live trading terminals (order placement + price feeds)

The overhead of a persistent TCP connection is worth it when the client sends data frequently.

## When to Use SSE

Use SSE when the **server is the talker** and the client mostly listens:

- Live dashboards (sensor data, metrics, logs)
- Notification feeds (new order arrived, build finished)
- Progress bars for long-running jobs
- Stock tickers and sports scores

SSE is HTTP — it works through proxies, load balancers, and CDNs without special configuration. WebSocket often needs extra infrastructure setup.

## Real Example From AVASOFT

For the enterprise dashboards at AVASOFT, I chose **SSE**. The server pushed sensor readings every 2 seconds. The client never needed to send data back — it just displayed what arrived.

SSE gave us:

- Zero infrastructure change (worked through our existing Nginx config)
- Automatic reconnection built into the browser's EventSource API
- Less code than a WebSocket server

## Performance Reality

SSE has **lower overhead per connection** than WebSocket for pure server→client workloads. WebSocket's bidirectional handshake and framing adds unnecessary complexity when you don't need it.

But WebSocket has **better latency** for rapid bidirectional bursts — the persistent connection eliminates the HTTP request round-trip for each client message.

## TL;DR

- Client talks back frequently → **WebSocket**
- Server talks, client listens → **SSE**`,
  },
];

export default function Blog() {
  const [posts, setPosts] = useState(FALLBACK_POSTS);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    api.get('/api/posts')
      .then((res) => { if (res.data?.length) setPosts(res.data); })
      .catch(() => {});
  }, []);

  const fmt = (d) =>
    new Date(d).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });

  return (
    <section id="blog" className="py-20">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-12">
          <span className="inline-block bg-violet-100 dark:bg-violet-500/15 text-violet-600 dark:text-violet-400 border border-violet-200 dark:border-violet-500/30 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-4">
            Writing
          </span>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-[#e2e2f0] mb-3">Blog</h2>
          <p className="text-slate-500 dark:text-[#8888aa] text-sm">Thoughts on engineering, AI, and things I've learned the hard way</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <article
              key={post._id}
              className="bg-white dark:bg-[#13131a] border border-slate-200 dark:border-[#2a2a3a] rounded-xl p-6 flex flex-col gap-4 hover:border-violet-400 dark:hover:border-violet-500/40 hover:bg-violet-50/30 dark:hover:bg-[#1a1a24] transition-all hover:-translate-y-0.5 shadow-sm dark:shadow-none cursor-pointer"
              onClick={() => setSelected(post)}
            >
              <div className="flex flex-wrap gap-1.5">
                {post.tags.map((t) => (
                  <span key={t} className="bg-violet-100 dark:bg-violet-500/10 text-violet-700 dark:text-violet-400 border border-violet-200 dark:border-violet-500/20 px-2.5 py-0.5 rounded text-xs font-semibold">
                    {t}
                  </span>
                ))}
              </div>

              <h3 className="font-bold text-slate-900 dark:text-[#e2e2f0] text-base leading-snug">{post.title}</h3>

              <p className="text-slate-500 dark:text-[#8888aa] text-sm leading-relaxed flex-1">{post.excerpt}</p>

              <div className="flex gap-4 text-slate-400 dark:text-[#555570] text-xs">
                <span className="flex items-center gap-1.5"><FiCalendar size={12} />{fmt(post.createdAt)}</span>
                <span className="flex items-center gap-1.5"><FiClock size={12} />{post.readTime}</span>
              </div>

              <span className="flex items-center gap-1.5 text-violet-600 dark:text-violet-400 text-sm font-semibold group-hover:gap-3 transition-all w-fit">
                Read article <FiArrowRight size={14} />
              </span>
            </article>
          ))}
        </div>
      </div>

      {selected && (
        <BlogModal post={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
