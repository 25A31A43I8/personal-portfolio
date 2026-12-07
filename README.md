# Personal Portfolio Website

A responsive project showcase built with React, TypeScript, and Vite. Browse project cards, filter by category, and open linked public source code. This repository contains only the portfolio website, not the projects it showcases.

## Run locally

With Node.js 22.12 or newer:

```sh
npm ci
npm run dev
```

Vite opens the React edition at `/react.html`. Use `npm run build` to type-check and build it and `npm run preview` to preview the build. For the HTML/CSS/JavaScript edition without installing packages, open `index.html` in your browser.

## Verify

```sh
npm test
npm run build
```

The test covers category filtering, the visible project count, and the state announced by the filter controls in the no-build edition. For an interview demo, switch filters and open a public source link from a command-line project card.
