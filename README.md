# Coaching academy website starter

A starter template for a coaching academy website, built with React, Vite, and a small Node server. The server receives enquiry / contact / career forms and can send notifications to Telegram or WhatsApp, depending on the configured provider.

> **Template/demo only:** This is not a finished or verified website for a real academy. Names, addresses, contact details, fees, staff, policies, and images are sample content. Replace and verify them before presenting or selling the site as an actual academy's website.

> `legacy-static/` is the first, plain HTML version of the site. It is only a backup and is not needed to run the site.

## Run it on your computer

You need [Node.js](https://nodejs.org) 18 or newer.

```
npm install
npm run dev
```

Open <http://localhost:3000/northfield-academy/>. Changes you make in `src/` show up straight away.

## Put it online

```
npm run build     # creates the dist/ folder
npm start         # serves dist/ and the forms on the port in .env (default 3000)
```

The forms need the Node server, so host it somewhere that runs Node (Render, Railway, a VPS...). Pure static hosts such as Netlify or GitHub Pages will show the site but **the forms will not send**.

## Settings (`.env`)

Copy `.env.example` to `.env` and fill it in. Never share or upload `.env`: it holds your bot token.

| Setting | What it does |
|---|---|
| `NOTIFY_PROVIDER` | `telegram` (recommended). Empty = forms are only saved to `enquiries.jsonl`. |
| `TELEGRAM_TOKEN`, `TELEGRAM_CHAT_ID` | See "Telegram" below. |
| `SITE_URL` | Your live address, e.g. `https://www.yourschool.com`. If set, `npm run build` also writes `dist/sitemap.xml`. |
| `PORT` | Port for `npm start`. |

### Telegram (where enquiries arrive)

1. In Telegram, open **@BotFather**, send `/newbot` and follow the steps. It gives you a **token**.
2. Open your new bot and send it any message (for example "hi").
3. Open `https://api.telegram.org/bot<TOKEN>/getUpdates` in a browser and copy the number after `"chat":{"id":`.
4. Put both values in `.env` and restart the server.

Every submitted form is also saved in `enquiries.jsonl`, so nothing is lost if notification delivery is unavailable. This file contains personal details: keep it private and empty it before handing the project over.

## Before the site goes live: checklist

- [ ] Replace all sample text in `src/data/content.js` (name, address, phones, email, fees, news, blog posts, job list) and in `src/pages/` (director, faculty, policy wording).
- [ ] Replace the drawings in `public/images/` with real photos and the real logo (`logo.svg`). Keep the file names, or update the paths in `src/data/content.js`.
- [ ] In `src/data/content.js`: replace the sample `address` and `mapQuery` (the Google Map shows whatever address is written in `mapQuery`; leave it empty to hide the map) and the sample `social` links (an icon is hidden when its link is empty).
- [ ] Set `sampleContent: false` in `src/data/content.js` to remove the "sample content" notes.
- [ ] Read `src/pages/Privacy.jsx` and adjust it to your local rules.
- [ ] Fill in `.env`, set `SITE_URL`, run `npm run build`.

## Where things are

| Path | What it is |
|---|---|
| `src/data/content.js` | All site text, menu, lists and form definitions |
| `src/pages/` | One file per page |
| `src/components/` | Header, footer, slider, forms, popups |
| `src/styles/style.css` | All styling. The look (indigo + amber, rounded cards) is in the block "Theme v2" at the end; the colours are plain hex values you can search and replace. |
| `server/enquiry.js` | Form checking and Telegram/WhatsApp notifications |
| `server/site.js` | Site address (`BASE_PATH`) and list of pages (`ROUTES`) |

**Change the address `/northfield-academy/`:** edit `BASE_PATH` in `server/site.js`. Use `'/'` to serve the site from the domain root.

**Add a page:** create `src/pages/MyPage.jsx`, add a `<Route>` in `src/App.jsx`, add its address to `ROUTES` in `server/site.js`, and add a description for it in `PAGES` in `src/data/content.js`.

## Forms

Phone numbers must be 10-digit Indian mobile numbers (starting with 6, 7, 8 or 9; `+91`, `91` or `0` in front is accepted). The rule lives in `src/utils/validate.js` (browser) and `server/enquiry.js` (server): change both together.


