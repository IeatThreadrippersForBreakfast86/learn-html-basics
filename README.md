# Hello, HTML

A friendly, hands-on beginner course that teaches basic HTML in the browser. No setup, accounts, or dependencies.

## What you get

- **Six short lessons** that build from a page skeleton to a complete personal page.
- **A live code editor** that updates the preview as you type.
- **Instant checks** that tell you which goal you have met and mark lessons complete.
- **Starter code and solutions** for every exercise.
- **A printable-style cheat sheet** of the most useful tags.
- **Local progress saving** with `localStorage`, so your drafts survive a refresh.

## Lessons

1. **Meet the page skeleton** — `<!DOCTYPE html>`, `<html>`, `<head>`, `<title>`, and `<body>`.
2. **Headings and paragraphs** — `<h1>` to `<h6>` and `<p>`.
3. **Emphasis and lists** — `<strong>`, `<em>`, `<ul>`, `<ol>`, and `<li>`.
4. **Links and images** — `<a>`, `<img>`, `href`, `src`, and `alt`.
5. **Give the page structure** — `<header>`, `<nav>`, `<main>`, `<section>`, and `<footer>`.
6. **Build your first full page** — combine everything in a personal page.

## Run it locally

The site is static HTML, CSS, and JavaScript. From the project folder, run:

```bash
python3 -m http.server 3000
```

Then open `http://localhost:3000`.

Any static file server works. Opening `index.html` directly from disk also works, but a local server gives the most reliable preview behavior.

## Files

```text
.
├── index.html          # Page structure, hero, lesson shell, cheat sheet
├── styles.css          # Visual design and responsive layout
├── script.js           # Lesson content, live editor, checks, and progress
├── assets/
│   ├── favicon.svg     # Site icon
│   └── postcard.svg    # Mountain illustration used in the image lesson
└── README.md
```

## Notes for learners

- The preview adds a small default style sheet so your HTML is easy to read. Your code still supplies all the content and structure.
- Progress and drafts are stored only in your browser. Clearing site data resets the course.
- In the image lesson, `assets/postcard.svg` is a local file. You can swap in any image address in the final project.
- The sandboxed preview runs without scripts, so your HTML cannot change the tutorial page.

Built with plain HTML, CSS, and JavaScript.
