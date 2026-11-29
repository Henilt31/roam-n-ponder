<div align="center">

# Roam-n-Ponder

**A little digital garden for code, campus life, experiments, and the ideas that follow you home.**

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149eca?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06b6d4?logo=tailwindcss)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Motion-Framer-ff69b4?logo=framer)](https://www.framer.com/motion/)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FHenilt31%2Froam-n-ponder)

</div>

Roam-n-Ponder is a personal blog and digital garden built with Next.js. Browse short notes on software, algorithms, AI experiments, student life, and the occasional late-night thought. Each post has its own shareable URL and a focused, readable detail page.

## Highlights

- **Five distinct themes:** Light, Dark, Cyberpunk, Groovy, and Cosmic, each with its own animated background treatment.
- **A browsable post feed:** Filter articles by category and scan a concise summary before opening a post.
- **Direct article links:** Every post has a stable `/posts/<slug>` route that can be shared or bookmarked.
- **Share confirmation:** Copy a post link from its card and get a clear bottom-right confirmation.
- **Custom cursor animation:** A lightweight cursor trail and hover feedback on devices that support pointer hover.
- **About page:** A short introduction with profile and social links.
- **Motion-conscious behavior:** Background effects respect the operating system’s reduced-motion preference.
- **Custom identity:** A Roam-n-Ponder SVG favicon and responsive glass-style cards.

## Getting started

### Requirements

- Node.js 20 or newer
- npm

### Run locally

```bash
git clone https://github.com/Henilt31/roam-n-ponder.git
cd roam-n-ponder
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. If port 3000 is already in use, Next.js will select another available port and print it in the terminal.

### Production build

```bash
npm run build
npm start
```

## Posts and categories

Post content is organized by topic in `lib/posts/`. Every entry contains a title, category, publication date, estimated reading time, short feed excerpt, and three titled detail sections. The slug is generated from the title in [`lib/data.ts`](lib/data.ts), so changing a title also changes its URL.

The category colors and labels are maintained in `lib/data.ts`. The feed and dynamic article route are in `components/Feed.tsx` and `app/posts/[slug]/page.tsx`.

## Themes and motion

Choose a theme from the menu in the header. The selection is saved in local storage. Background artwork is defined in `lib/bg.json` and rendered by `components/Bg.tsx`; theme tokens and motion rules are in `app/globals.css`. The cursor animation is initialized from `lib/cursor.js` by `components/Cursor.tsx`.

## Tech stack

- Next.js 15 App Router and React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- Radix UI Dropdown Menu
- Lucide icons
- Inter and Source Serif 4 variable fonts

## Project layout

```text
app/                 Routes, global styles, layout, and SVG favicon
app/about/           About page
app/posts/[slug]/    Dynamic article detail pages
components/          Feed, header, theme provider, backgrounds, cursor
lib/posts/           Topic-grouped post content
lib/data.ts          Post types, categories, colors, and slug generation
lib/bg.json          Animated background artwork
lib/cursor.js        Pointer trail behavior
```

## Deployment

The project can be deployed to Vercel by importing this repository and keeping the default Next.js build settings. The deploy button above opens Vercel’s import flow.

## Topics

`nextjs` · `react` · `typescript` · `tailwindcss` · `framer-motion` · `personal-blog` · `digital-garden` · `animated-backgrounds`

## License

No open-source license is included yet. Until a license is added, standard copyright applies to this repository.
