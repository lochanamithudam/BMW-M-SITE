# BMW M | Multi-Tab Showcase (Demo)

A multi-tab website inspired by bmw-m.com's structure — **Home, Models,
Magazine, M Motorsport, Heritage**, and a **Book a Test Drive** form —
built with plain HTML + CSS + JavaScript (no frameworks, no build step).

**Clicking "Home" in the nav (or the logo) always takes you back to the
Home tab**, which shows the hero, a "More New M Models" strip, quick stats,
and links into the other sections — matching what you asked for.

> This is a learning/portfolio project, not affiliated with or endorsed by
> BMW AG. All car photos are real BMW photographs sourced from **Wikimedia
> Commons** under CC BY-SA / CC BY licenses (free to use, not stock
> "placeholder" images) — see credits at the bottom of the page.

## Files

```
bmw-m-site/
├── index.html   ← all 6 tabs (Home, Models, Magazine, M Motorsport, Heritage, Inquire)
├── style.css    ← styling (dark, M-stripe design system)
├── script.js    ← car data, tab routing, filters, timeline, form
└── README.md    ← this file
```

## How it works (so you can explain/extend it)

- It's a **single HTML page**. Every tab is a `<section class="tab-panel">`.
- `script.js` shows/hides panels based on which nav link you click — no
  page reloads, so it feels instant.
- Clicking **Home** always shows `#tab-home` with the hero + "More New M
  Models" + stats. This is handled by `showTab('home')` in `script.js`.
- The URL updates too (e.g. `yoursite.html#models`), so you can bookmark
  or refresh into a specific tab.

## How to run it in VS Code

1. **Open the folder**: `File > Open Folder...` → select `bmw-m-site`.
2. **Install "Live Server"** extension (Extensions panel → search "Live
   Server" by Ritwick Dey → Install). One-time setup.
3. **Right-click `index.html`** → **"Open with Live Server"**. Your
   browser opens and auto-refreshes whenever you save a change.

You can also just double-click `index.html` to open it directly — everything
works except auto-reload on save.

## Customizing it

- **Add/edit cars**: open `script.js`, edit the `cars` array — name,
  series, power, 0–100, top speed, description, image.
- **Swap a photo**: replace the `img: wiki("File_Name.jpg")` line with any
  other Wikimedia Commons filename, or your own local image
  (`img: "images/my-car.jpg"`).
- **Add a nav tab**: add a new `<section class="tab-panel" data-tab="x" hidden>`
  in `index.html`, add a matching `<a data-tab="x">` in the nav, and add
  `"x"` to the `validTabs` array in `script.js`.
- **Colors**: edit the CSS variables at the top of `style.css` (`--blue`,
  `--violet`, `--red`, `--void`, etc).

## What's demo-only

The "Book a Test Drive" form doesn't send data anywhere — it just shows a
confirmation message. To make it real you'd connect it to a backend or a
form service like Formspree.
