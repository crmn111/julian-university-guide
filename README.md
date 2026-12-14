# Julian's University Guide

A public, static website of English-taught business bachelor's options for autumn 2027 entry. It is updated every Monday alongside the weekly email.

Live site: https://crmn111.github.io/julian-university-guide/

Repository: https://github.com/crmn111/julian-university-guide

This folder, `/workspace/julian-website-src/`, is the editable source. It is also what GitHub Pages serves (there is no separate `dist` or `build` folder). Edit the HTML here, then push to `main`.

The site is public. Keep personal data off it: first name only, no home address, no grades or test scores, no email addresses, and no form-admin or spreadsheet links.

## Site structure

- `index.html` — homepage (hero, where things stand, strongest options, upcoming deadlines, what's new teaser)
- `universities/index.html` — shortlist overview
- `universities/*.html` — one page per school. Since 14 Dec 2026 the shortlist is John Cabot, AUR, Richmond, Hotelschool The Hague, BUas, HMSM Maastricht, Regent's, Kozminski, Oxford Brookes (conditional), Babson (reach), plus Webster Leiden and NHL Stenden to look into. Pages for dropped schools (IE, Esade, ESCP, AUP, Universidad Europea, LUISS, H-FARM, Bocconi, Northeastern, Bentley, VU) are kept with a “Dropped” note.
- `deadlines.html` — live deadlines with status pills
- `requirements.html` — eligibility, programme fit, tests and cost, IB subjects, diploma rules, open questions, and sources
- `whats-new.html` — weekly changelog
- `questionnaire.html` — explains the form and links to https://forms.gle/XMPBoKjf5RDQf6hw9
- `css/styles.css`, `js/nav.js`, `favicon.svg`, `404.html`

## Weekly update procedure

Do this in the same Monday run as the email, after the week's research snapshot is written.

1. Work in `/workspace/julian-website-src/` (this folder is also the git working copy once the repo is cloned here).

2. Add a new weekly entry at the **top** of the timeline in `whats-new.html`. Use the heading `Week of [date]`, list only facts that changed, and keep cautious wording (“may qualify to apply”). Copy a short teaser of the same entry into the “What's new this week” card on `index.html`.

3. Update deadlines:
   - Edit the main table and the “next eight weeks” list in `deadlines.html`.
   - Refresh the homepage upcoming-deadlines cards and the hero stat for the next date.
   - If a school's own deadline changed, update that school's page under `universities/` and the tests/cost table on `requirements.html`.

4. Update universities and requirements as needed:
   - New or changed programmes: shortlist cards on `universities/index.html` and `index.html`, plus a new or edited school page.
   - Eligibility, IB, or diploma-rule changes: `requirements.html` and the affected school page.
   - Change “last update” / “as of” dates in the relevant heroes and intro paragraphs (homepage hero, deadlines kicker, requirements intro).

5. Standing content rules (do not relax these):
   - Present tech/AI as optional only, not as an assumed goal.
   - Mention Málaga neutrally.
   - Use cautious wording such as “may qualify to apply”; never imply admission.
   - Contact no schools and invent no facts.
   - Keep last names, emails, grades, addresses, and form-admin links off the public site.
   - Leave the footer exactly as `Powered by Grok Bot.` (with the full stop). No GConf branding.

6. Check locally, then publish:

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

7. After a minute or two, curl the live URL and the pages you changed:

```bash
curl -sI https://crmn111.github.io/julian-university-guide/
```

GitHub Pages serves the `main` branch from the repository root. No build step is required.

8. Put the live site URL in the weekly email as a clear button or link (in addition to the questionnaire link). Do not replace the questionnaire button.

## Design

Colours match the weekly email: indigo `#4f46e5`, teal `#0d9488`, amber `#d97706`, gray `#6b7280`, indigo-to-teal gradient header, cards with a 4px coloured left edge, table headers `#eef2ff`.
