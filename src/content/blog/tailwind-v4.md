---
title: Using Tailwind CSS v4 with Astro
description: How to leverage the new Vite-native Tailwind v4 plugin in your Astro project.
pubDate: 2026-04-28
tags: [tailwind, styling]
---

## What changed in Tailwind v4

Tailwind CSS v4 drops the PostCSS plugin approach in favour of a **Vite-first plugin**. Configuration moves from `tailwind.config.js` into your CSS file using `@theme`.

## Setup

Install and register in `astro.config.mjs`:

```js
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  vite: { plugins: [tailwindcss()] },
});
```

Then add to your stylesheet:

```css
@import "tailwindcss";
```

That's it — no config file needed for basic use.

## Custom Tokens

Override design tokens directly in CSS:

```css
@import "tailwindcss";

@theme {
  --color-brand: oklch(55% 0.25 264);
  --font-sans: 'Inter', sans-serif;
}
```

You can then use `text-brand`, `font-sans`, etc. in your markup.
