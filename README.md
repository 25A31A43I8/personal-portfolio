# RAAVI SRI RAM NIKHIL | Personal Portfolio

A responsive project showcase built with React, TypeScript, and Vite. Browse project cards, filter by category, and open linked public source code. This repository contains only the portfolio website, not the projects it showcases.

## Run locally

With Node.js 22.12 or newer:

```sh
npm ci
npm run dev
```

Vite opens the React edition at `/react.html`. Use `npm run build` to type-check and build it and `npm run preview` to preview the build. For the HTML/CSS/JavaScript edition without installing packages, open `index.html` in your browser.

## Make your first edit

1. Open `src/main.tsx` and find the ZypoStore card by searching for `id="featured-title"`.
2. Change only the description inside its `<p>` tag. Run `npm run dev` to see the change locally.
3. Check that the project filters still work, then run `npm test` and `npm run build` before publishing. Mirror changes in `index.html` if you use the optional no-build edition.

GitHub Pages serves a built copy from `gh-pages`, so a source edit on `main` needs a fresh build to reach the public site.

## Verify

```sh
npm test
npm run build
```

The test covers category filtering, the visible project count, and the state announced by the filter controls in the no-build edition. For an interview demo, switch filters and open a public source link from a command-line project card.

## Scroll motion

`public/scroll-motion.js` uses IntersectionObserver to reveal the featured project, project cards, skills, and contact section as they enter the viewport. `public/scroll-motion.css` controls the depth and timing. It respects reduced motion and keeps content readable without the script.
