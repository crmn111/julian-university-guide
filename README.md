# Julian's University Guide

A public, static website of English-taught business bachelor's options for autumn 2027 entry. It is updated every Monday alongside the weekly email.

Live site: https://crmn111.github.io/julian-university-guide/

Repository: https://github.com/crmn111/julian-university-guide

This folder, `/workspace/julian-website-src/`, is the editable source. It is also what GitHub Pages serves (there is no separate `dist` or `build` folder). Edit the HTML here, then push to `main`.

The site is public. Keep personal data off it: first name only, no home address, no grades or test scores, no email addresses, and no form-admin or spreadsheet links.

## Site structure

- `index.html` — homepage (hero, where things stand, strongest options, upcoming deadlines, what's new teaser)
- `universities/index.html` — shortlist overview
- `universities/*.html` — one page per school. Since 14 Dec 2026 the shortlist is John Cabot, AUR, Richmond, Hotelschool The Hague, BUas, HMSM Maastricht, Regent's, Kozminski, Oxford Brookes (conditional), Babson (reach), plus Webster Leiden and NHL Stenden to look into. PJATK (Warsaw, English-taught Graphic Design and Multimedia Art) was added locally on 14 Dec 2026. Pages for dropped schools (IE, Esade, ESCP, AUP, Universidad Europea, LUISS, H-FARM, Bocconi, Northeastern, Bentley, VU) are kept with a “Dropped” note.
- `deadlines.html` — live deadlines with status pills
- `open-days.html` — open days and online info sessions, as a month-grid calendar view (agenda list on mobile) plus the list view, with `open-days.ics` and per-event files in `open-days/`. Data: `js/open-days-data.js`; calendar: `js/open-days-calendar.js`
- `requirements.html` — eligibility, programme fit, tests and cost, IB subjects, diploma rules, open questions, and sources
- `whats-new.html` — weekly changelog
- `questionnaire.html` — interactive direction questionnaire (built locally 14 Dec 2026, not yet published). Six steps, results profile, and a link to the earlier Google steering form https://forms.gle/XMPBoKjf5RDQf6hw9
- `js/schools-data.js` — structured shortlist data used to re-rank the shortlist from saved questionnaire results
- `js/career.js` — questionnaire, scoring, results view, localStorage, and shortlist re-ranking on `index.html` and `universities/index.html`
- `previews/` — local test screenshots (not needed on the live site)
- `css/styles.css`, `js/nav.js`, `favicon.svg`, `404.html`

## Weekly update procedure

Do this in the same Monday run as the email, after the week's research snapshot is written.

1. Work in `/workspace/julian-website-src/` (this folder is also the git working copy once the repo is cloned here).

2. Add a new weekly entry at the **top** of the timeline in `whats-new.html`. Use the heading `Week of [date]`, list only facts that changed, and keep cautious wording (“may qualify to apply”). Copy a short teaser of the same entry into the “What's new this week” card on `index.html`.

3. Update open days: check each shortlist school's official events page and update `/workspace/opendays-research/events.json` (the single source of truth), then run `python3 /workspace/opendays-research/build_site.py`. It regenerates `js/open-days-data.js` (calendar view), the list table, month cards and "No date published yet" list in `open-days.html`, `open-days.ics` and the per-event files. Validate with a parser such as python `icalendar`.

4. Update deadlines:
   - Edit the main table and the “next eight weeks” list in `deadlines.html`.
   - Refresh the homepage upcoming-deadlines cards and the hero stat for the next date.
   - If a school's own deadline changed, update that school's page under `universities/` and the tests/cost table on `requirements.html`.

5. Update universities and requirements as needed:
   - New or changed programmes: shortlist cards on `universities/index.html` and `index.html`, plus a new or edited school page.
   - Eligibility, IB, or diploma-rule changes: `requirements.html` and the affected school page.
   - Change “last update” / “as of” dates in the relevant heroes and intro paragraphs (homepage hero, deadlines kicker, requirements intro).

6. Standing content rules (do not relax these):
   - Present tech/AI as optional only, not as an assumed goal.
   - Mention Málaga neutrally.
   - Use cautious wording such as “may qualify to apply”; never imply admission.
   - Contact no schools and invent no facts.
   - Keep last names, emails, grades, addresses, and form-admin links off the public site.
   - Leave the footer exactly as `Powered by Grok Bot.` (with the full stop). No GConf branding.

7. Check locally, then publish:

```bash
cd /workspace/julian-website-src
# optional: open index.html in a browser, or
python3 -m http.server 8080 --bind 127.0.0.1
# then visit http://127.0.0.1:8080/

git add -A
git status
git commit -m "Weekly update: [week date], [short summary of changes]"
git push origin main
```

8. After a minute or two, curl the live URL and the pages you changed:

```bash
curl -sI https://crmn111.github.io/julian-university-guide/
```

GitHub Pages serves the `main` branch from the repository root. No build step is required.

9. Put the live site URL in the weekly email as a clear button or link (in addition to the questionnaire link). Do not replace the questionnaire button.

## Direction questionnaire and school data file

The interactive questionnaire on `questionnaire.html` saves results only in the visitor's browser (localStorage key `julianDirectionResults.v1`). When results exist, `index.html` (top matches) and `universities/index.html` show a re-ranked list with a "Matched to your answers" badge and a "why this matches" line. Without saved results, the curated default order is shown.

Ranking: 58% direction fit (the school's direction weights compared with the answer profile) + 16% country preference + 10% city size + 8% people-facing vs behind-the-scenes + 8% applied vs academic + a small tier prior. The reach option gets a small extra penalty so it does not jump ahead of realistic fits. Schools are never hidden; entry-fit flags (GPA statement, Foundation route, likely SAT/AP blocker, portfolio) stay visible, and Babson stays labelled "Reach".

"Send my results" opens a pre-filled email (mailto) to Julian's address with Dirk in CC. Julian sends it himself; nothing is sent automatically.

Each Monday, keep `js/schools-data.js` in sync with the site:

1. For every school added, dropped or moved to another tier, add, remove or edit its entry in `js/schools-data.js`. Keep `defaultOrder` equal to the curated order on `universities/index.html`, and `tier / tierLabel` equal to the card pill.
2. Update `programmes, meta, blurb, city, country, countryKey and citySize` from the school page. Use only facts already on the site or in that week's report.
3. Review `directions weights` (0–3 for business, entrepreneurship, design, hospitality), `peopleFacing and applied` (0–1) when programmes change. These are editorial fit judgements.
4. Update `entryFlags` when entry requirements change.
5. Serve locally and check that the default order still matches `universities/index.html`, then complete the questionnaire once and confirm the matched list shows every current shortlist school.

## Design

Colours match the weekly email: indigo `#4f46e5`, teal `#0d9488`, amber `#d97706`, gray `#6b7280`, indigo-to-teal gradient header, cards with a 4px coloured left edge, table headers `#eef2ff`.
