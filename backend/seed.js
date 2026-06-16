const mongoose = require('mongoose');
require('dotenv').config();

const Post = require('./src/models/Post');

const posts = [
  {
    title: 'How I Built an AI Task Manager with Claude API',
    slug: 'ai-task-manager-claude-api',
    excerpt:
      'A deep dive into building a real-time AI-powered task manager using React, Node.js, WebSocket, and the Claude API for intelligent planning.',
    content: `## Introduction\n\nBuilding an AI task manager taught me how to combine real-time WebSocket communication with Claude's API to create genuinely useful AI features.\n\n## Architecture\n\nThe stack: React frontend, Node.js + Express backend, PostgreSQL for persistence, WebSocket for live updates, and Claude API for AI planning.\n\n## Key Learnings\n\n- Stream Claude responses over SSE for a better UX\n- Use structured prompts to get consistent JSON output from Claude\n- Debounce AI calls to avoid burning through API tokens`,
    tags: ['React', 'Node.js', 'Claude API', 'WebSocket'],
    readTime: '8 min read',
  },
  {
    title: 'Flutter vs React — My Experience as a Full Stack Developer',
    slug: 'flutter-vs-react-full-stack',
    excerpt:
      'After 1.8 years building both Flutter mobile apps and React dashboards at AVASOFT, here is what I learned about when to use each.',
    content: `## Background\n\nAt AVASOFT I built the WARD and ACIMA Flutter apps alongside React enterprise dashboards. Here's my honest take.\n\n## Flutter Strengths\n\n- Single codebase for iOS + Android\n- Pixel-perfect custom UI\n- Great for offline-first apps\n\n## React Strengths\n\n- Massive ecosystem\n- Better for data-heavy dashboards\n- Easier to hire for\n\n## Verdict\n\nUse Flutter when you need a polished native-feel mobile app. Use React when you need flexibility and speed of development.`,
    tags: ['Flutter', 'React', 'Mobile Development'],
    readTime: '6 min read',
  },
  {
    title: 'WebSocket vs SSE — When to Use What',
    slug: 'websocket-vs-sse',
    excerpt:
      'A practical comparison of WebSocket and Server-Sent Events (SSE) with real examples from enterprise dashboard projects.',
    content: `## The Difference\n\n**WebSocket** is full-duplex — both client and server can send messages any time.\n\n**SSE** is one-way — server pushes to client over a long-lived HTTP connection.\n\n## When to Use WebSocket\n\n- Chat applications\n- Collaborative editing\n- Multiplayer games\n\n## When to Use SSE\n\n- Live dashboards (read-only)\n- Log streaming\n- Notification feeds\n\n## Real Example\n\nFor the AVASOFT dashboards, SSE was the right call — the server pushed sensor data to the client every 2 seconds. No need for full-duplex.`,
    tags: ['WebSocket', 'SSE', 'Real-Time', 'Node.js'],
    readTime: '5 min read',
  },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Post.deleteMany({});
  await Post.insertMany(posts);
  console.log('Seeded', posts.length, 'posts');
  await mongoose.disconnect();
}

seed().catch(console.error);
