# Handoff brief — Sencan's RoboBlog

Context for a fresh assistant picking up work on this project.

## What it is

A personal blog, live at **https://senc-weston.github.io**, built from scratch.
Purpose (user's words): track his own engineering work so he can draw on it when
compiling his bachelor's thesis, and let interested people follow along.

- **Owner:** Sencan Weston, mechanical engineering student at ETH Zürich.
  Bachelor's thesis on humanoid robot legs / tendon-based actuation. Mechanical
  lead on Fokusprojekt ORBIT.
- **Local path:** `~/Desktop/WORKSPACE/blog` (macOS)
- **Repo:** `github.com/senc-weston/senc-weston.github.io` — public, deploys via
  GitHub Actions on push to `main`

## Stack

- **Astro 7** static site, Markdown content collection
- **KaTeX** maths — `remark-math` + `rehype-katex`, wired through
  `markdown.processor: unified(...)` in `astro.config.mjs`. Astro 7's default
  Markdown processor (Sätteri) does **not** accept remark/rehype plugins, so
  `@astrojs/markdown-remark` is installed and `unified()` is passed explicitly.
  Do not "simplify" this back to top-level `remarkPlugins` — it breaks the build.
- **Shiki** dual-theme code highlighting (github-light / github-dark), with a
  CSS rule in `global.css` swapping to the dark palette under
  `html[data-theme='dark']`
- `@astrojs/rss` and `@astrojs/sitemap`

## File map

```
src/site.config.mjs        title, tagline, nav links, social links, site url
src/styles/theme.css       ALL design tokens — colours, fonts, sizes, backdrops
src/styles/global.css      the rules that consume those tokens
src/layouts/Base.astro     page shell; takes a `page` prop → <body data-page>
src/layouts/Post.astro     article page
src/components/            Header, Footer, PostList, FormattedDate
src/pages/index.astro      home / post list
src/pages/about.astro      About — passes page="about"
src/pages/blog/[...slug]   article routes
src/pages/tags/[tag]       tag pages
src/pages/rss.xml.js       feed
src/content/blog/*.md      posts
src/content.config.ts      frontmatter schema
public/images/             photos
draft content/             scratch, outside the collection — not published
```

## Design

Full-bleed background photo behind the whole site, content on a floating panel.
Header and footer are translucent dark bars. Light/dark toggle in the header;
dark mode follows the system by default.

Backdrops are per-page, driven by `<body data-page="...">` set from the `page`
prop on `Base.astro`:

- site-wide → `--backdrop-image` (`backdrop.jpg`, a mountain scene), dim 0.62, blur 2px
- About only → `--backdrop-image-about` (`backdrop-about.jpg`, flowers), dim 0.22, blur 0

To give another page its own backdrop: pass `page="x"` to `Base`, add
`--backdrop-image-x` in `theme.css`, and one `body[data-page='x']::before` rule
in `global.css`.

## Post format

```markdown
---
title: "Title in quotes"
date: 2026-09-20          # YYYY-MM-DD, unquoted
description: "One line, shown in the list and RSS"
tags: ["robotics"]
draft: false              # true = visible locally, never published
---
```

Filename = URL slug. Maths: `$inline$` and `$$display$$`. Images live in
`public/images/` and are referenced as `/images/name.jpg`.

Current posts: `background.md` (published). The two sample posts that shipped
with the scaffold have been deleted.

## Publishing workflow

```bash
npm run dev              # localhost:4321 — check before pushing
git add -A
git commit -m "..."
git push                 # live in ~1 minute
```

GitHub auth is a classic PAT with `repo` scope, stored in the macOS keychain.

## Traps hit during setup — worth knowing

1. **Stale dev server.** New files added to `src/content/blog/` do not always
   hot-reload. Restart `npm run dev`. Caused two "it's not working" reports.
2. **Browser cache on the live site.** Cost a long debugging detour: the user saw
   a completely unstyled page while the server was serving correct HTML. `/about`
   and `/about/` cache separately. **Always have him check a private window
   before investigating anything.**
3. **`device_bash` cannot build this project.** The shell on his machine is a
   Linux VM; `node_modules` are macOS-native, so `npm run build` there fails with
   "Cannot find native binding". This is not a broken project — do **not** run
   `npm i` to fix it, that would break his local dev server. Verify builds by
   cloning the repo into the cloud container instead.
4. **Repo name.** Must stay `senc-weston.github.io` so the site serves from the
   domain root. Any other name needs `base:` in the Astro config, which then
   breaks every hand-written link and image path.

## Open items

- `site.url` in `site.config.mjs` is still `https://example.com`. Should be
  `https://senc-weston.github.io` (or the custom domain). Affects RSS, sitemap
  and social preview cards only.
- `social` list has `{ label: 'Email', href: 'westons@ethz.ch' }` — missing the
  `mailto:` prefix, so the link is broken.
- Image weights: `ikarus.jpg` 6.3 MB, `fullbuild.jpg` 4.5 MB, `sencan.jpg` 4.2 MB,
  `backdrop.jpg` 2.75 MB. The backdrop loads on every page. Git keeps every
  version forever, so resize before committing, not after.
- Custom domain discussed, not bought. He'd need to pick apex vs subdomain;
  DNS steps are already written in the project README.
- `draft content/Actuator selection.md` is uncommitted work in progress.

## Newsletter — decided, not built

Goal: let people subscribe by email and get notified on each new post.
Conclusion after comparing Substack / Kit / Buttondown / MailerLite: **keep the
site as the canonical home, use a free Substack purely as the mailing list** —
unlimited subscribers, free, automatic sending; he writes two sentences plus a
link there per post. Next step is his: create the publication, then the subscribe
box gets embedded on the home page and under each post.

Reasons the blog itself stays off Substack: its LaTeX support is a block-insert
dialog, in beta since 2022, with inconsistent rendering — and this blog is
equation-dense; the Markdown-in-git archive is what he wants for thesis writing;
and code blocks and tables render poorly there.

## Working style

- Wants **extremely concise** answers. Flags verbosity.
- Answer only what was asked; don't solve the wider problem uninvited.
- Not a web developer — explain in plain terms, give exact paths and exact
  commands, never assume familiarity with git, CSS or the terminal.
- Prefers seeing rendered screenshots over descriptions when choosing between
  design options.
- Matrices in LaTeX `bmatrix`, never ASCII art. Always keep units on quantities.
- The folder `~/Desktop/WORKSPACE/blog` is connected to the session, so edit his
  files directly rather than handing him files to copy. He cannot push from the
  sandbox — he runs `git push` himself.
