---
title: Getting Started with Astro
description: A quick tour of what makes Astro a great choice for content-driven websites.
pubDate: 2026-04-28
tags: [astro, tutorial]
---

## Welcome to Astro

Astro is an all-in-one web framework optimized for content-driven websites. It ships **zero JavaScript by default**, rendering your components to static HTML at build time.

## Key Concepts

### Islands Architecture

Astro uses the "islands" pattern — individual interactive components hydrated on the client, surrounded by static HTML. This keeps your pages fast and the interactive surface small.

### File-based Routing

Every `.astro`, `.md`, or `.mdx` file inside `src/pages/` becomes a route automatically. No router config needed.

### Content Collections

Type-safe Markdown with schema validation. Define your schema once in `src/content/config.ts` and Astro enforces it at build time.

## Next Steps

- Add a UI framework: `npx astro add react` (or Vue, Svelte, Solid…)
- Deploy to Vercel, Netlify, or Cloudflare Pages
- Explore [astro.build/integrations](https://astro.build/integrations)
