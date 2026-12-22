---
name: sync-cv
description: Sync an updated CV/résumé PDF into the portfolio site. Use when the user has a new CV and wants the PDF and the site's text updated to match.
argument-hint: <path to new CV PDF>
---

# Sync CV

New CV: `$ARGUMENTS`

Run from the repo root. The published CV is `portfolio-site/src/files/Bigya-Maharjan-Software-Developer.pdf`; keep that filename, every résumé link uses it.

If no path was given and `git status` shows the published PDF changed, the user already replaced it: use that file as the new CV. Otherwise ask for the path.

## 1. Compare

Extract both versions in Git Bash, then read them. If `pdftotext` is missing, read the PDFs directly.

```bash
old="$(mktemp -d)/old.pdf"
git show HEAD:portfolio-site/src/files/Bigya-Maharjan-Software-Developer.pdf > "$old"
pdftotext -layout -enc UTF-8 "<new CV>" -
pdftotext -layout -enc UTF-8 "$old" -
```

If the new PDF yields no text (a scan) or is not this person's CV, stop and say so.

Compare the new CV with the old one and with the site:

| CV content | Where it lives (under `portfolio-site/src/`) |
|---|---|
| Name, title, location, email, phone, bio | `app/data/profile.data.ts` |
| Jobs, education | `app/data/experience.data.ts` |
| Skills | `app/data/tech-stack.data.ts` |
| Projects | `app/data/projects.data.ts` |
| Journey section | `timeline` in `app/home-page.ts`: dates are typed by hand and entries are picked by index (`experience[0]`), so adding or reordering a job needs an edit here |
| Player card numbers and employer | `playerStats`, `cardFacts` in `app/home-page.ts` |
| Search engine details | `index.html` (meta tags, JSON-LD) and `app/app.routes.ts` |

## 2. Report and wait for approval

Show a short table: what changed in the CV, what the site says now, the proposed site text. Change nothing yet.

- The site deliberately holds things the CV does not: store links, trade-offs, bio wording. Never propose removing something only because the CV lacks it. Do flag anything the new CV dropped that the old one had, and ask.
- Use only facts from the CV or the user. Never invent metrics, dates or trade-offs; ask when something is missing.
- List private details new to this CV (home address, date of birth, references) as a warning: the PDF is public.

End by asking for approval, then stop.

## 3. Apply what was approved

1. Copy the new PDF over the published one.
2. Edit the files. Match the existing wording style: plain first person or neutral, never "the résumé says".
3. Run `npm run build` in `portfolio-site`. Fix any failure your edits caused.
4. Confirm the PDF in `portfolio-site/dist/portfolio-site/browser/files/` is identical to the new CV (`cmp`).

## 4. Finish

Report what changed and anything left for the user. Do not commit or push unless asked; a push to `main` deploys the site.
