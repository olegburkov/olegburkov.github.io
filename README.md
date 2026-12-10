# olegburkov.github.io

Website of Oleg Burkov, marketing consultant and startup advisor.
Plain HTML and CSS. GitHub Pages (Jekyll) adds the shared menu and footer to every page when it publishes. All fonts are self-hosted (no Google Fonts).

## Folder structure

| Path | What it is |
|---|---|
| `index.html` | Home page |
| `about.html` | About page |
| `case-studies.html` | All case studies |
| `legal.html` | Privacy policy, cookies and terms of use, in English and Polish |
| `cases/netherlands.html`, `cases/poland.html`, `cases/central-asia.html` | Case study pages |
| `assets/site.css` | All website styles (the type rules are at the top) |
| `assets/fonts/` | Website fonts: Spectral and Instrument Sans, plus `fonts.css` and the licences |
| `assets/case/` | Case study slides: styles, photos and their own fonts (Newsreader, Inter) |
| `assets/consent/` | Cookie banner (CookieConsent v3, MIT licence) and the Google Analytics loader in `consent.js` |
| `assets/logos/` | Logos for the Deep dives tiles on the About page |
| `_includes/header.html` | Top menu, shared by every page (English and Polish) |
| `_includes/footer.html` | Footer, shared by every page, with the business details |
| `_config.yml` | GitHub Pages settings. Leave as it is |
| `pl/` | Polish versions of the pages |

## Change the menu or the footer

The menu and the footer live in two files. Edit them once, and every page changes.

- **Menu:** `_includes/header.html`. The menu words in English and Polish are at the top of the file. The links are in the `<nav>` block.
- **Footer:** `_includes/footer.html`. The **Business details** block at the top has the company name, address, NIP, REGON and year. The footer words in both languages come right after it.

To edit on GitHub: open the file, click the pencil icon, change the text between the quotes, and click **Commit changes**. The site updates in 1 to 2 minutes.

Rules:
- Every page starts with a short settings block between two `---` lines (language, active menu item, paths). Do not delete it.
- Pages show `{% include header.html %}` and `{% include footer.html %}` where the menu and footer go. Do not delete these lines.
- There must be **no** `.nojekyll` file in the repository. If there is one, GitHub publishes the pages without the menu and footer.

## How the fonts work

Every page has these three lines in `<head>` (pages in `cases/` start the paths with `../`):

```html
<link rel="preload" href="assets/fonts/instrument-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/spectral-latin-300-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/fonts/fonts.css">
```

- `fonts.css` tells the browser where each font file is.
- The two `preload` lines load the most used fonts first, so the text appears faster.
- Do not rename or move the font files, or the browser will fall back to Georgia and the system font.

Fonts included: Spectral Light and Regular, with italics, and Instrument Sans (one variable file for weights 400 to 700).
Both cover Latin and Latin Extended, which includes Polish letters (ą, ę, ł, ż…). They do not include Cyrillic.
All fonts use the SIL Open Font License 1.1: free for commercial use, and the licence files must stay next to the fonts.

## Update the live site

1. Open https://github.com/olegburkov/olegburkov.github.io
2. Click **Add file > Upload files**.
3. Drag in all files and folders from this package, including the `assets` and `cases` folders. If you upload from Finder or Explorer, drag the folders themselves, not only their contents.
4. Write a short message, for example "Self-host fonts", and click **Commit changes**.
5. Wait 1 to 2 minutes, then open https://olegburkov.github.io/ and refresh with Cmd+Shift+R (Mac) or Ctrl+F5 (Windows).

## Check that the fonts are self-hosted

1. Open the site in Chrome and press F12 (or right-click > Inspect).
2. Open the **Network** tab, type `font` in the filter box, and refresh the page.
3. Every font file should come from `olegburkov.github.io`. Nothing should come from `fonts.googleapis.com` or `fonts.gstatic.com`.

## Add a new case study

Copy one of the files in `cases/`, change the content (keep the settings block at the top, and change `alt` to the Polish page's path, or to `"#"` if there is none yet), then add a card to `case-studies.html` and to the carousel on `index.html`. In the carousel, each card sits between `<!-- CASE: name -->` and `<!-- /CASE -->`, so you can move whole blocks to change the order.

## Google Analytics, Leadfeeder and the cookie banner

**Analytics.** `assets/consent/consent.js` loads the Google Tag Manager container `GTM-MQT6Q9N6` (line `const TAG_ID = ...`).
The container holds the Google Analytics tag (G-YFM2GEV78P) and Leadfeeder. Do not add the G- ID or any Google snippet to the pages.

**How it works.**
- On the first visit, the banner asks for consent. Accept and Reject have the same weight, as Polish and EU rules expect.
- Before the visitor clicks Accept, the page sends nothing to Google and sets no analytics cookies.
- After Accept, `consent.js` loads the Google tag (`gtag.js`). Leadfeeder is a destination inside the same Google tag, so it loads with it.
- If the visitor later turns analytics off in "Cookie settings", the `_ga` and `_lf...` cookies are deleted and the page reloads.
- The choice is saved in the `cc_cookie` cookie for 182 days. Then the banner asks again.
- The banner shows in Polish if the browser language is Polish, otherwise in English.
- The banner does not show to bots and automated browsers (search engine crawlers). This is normal.

**When you change something.** If you add a new tool, a new cookie or change the banner texts, increase
`const REVISION = 1;` to 2 and update `legal.html`. Every visitor will be asked again.

**Settings in Google Analytics (Admin).**
- Data retention: 2 months (Admin > Data collection and modification > Data retention).
- Google Signals: off. Granular location and device data: off.
- Accept the data processing terms (Admin > Account settings).

**Leadfeeder (Dealfront).** Keep it connected through the Google tag only. Do not add the separate Leadfeeder tracker script,
and do not turn on Dealfront's own consent tool: the banner on this site already controls it.

**Enquiry form (AidaForm).** Add a short note under the form: "I use your data to answer your enquiry. Details:
https://olegburkov.github.io/legal.html". No consent checkbox is needed for this.

## Check that consent works

1. Open the site in a private (incognito) window, press F12, open the **Network** tab and type `google` in the filter.
2. Before you click anything, there should be no requests.
3. Click Reject and refresh: still no requests. In **Application > Cookies** you should see only `cc_cookie`.
4. Click "Cookie settings" in the footer, turn Analytics on and save: you should now see `gtag/js?id=G-...` and, after a moment, `_ga` cookies.

## Polish version

The Polish site lives in the `pl/` folder and has the same structure as the English one:
`pl/index.html`, `pl/about.html`, `pl/case-studies.html` and `pl/cases/*.html`.
The EN/PL switch in the menu links each page to its translation. The legal page (`legal.html`) is shared: it already has both languages.

If you change text on an English page, remember to change the Polish page too.
The cookie banner follows the language of the page.
