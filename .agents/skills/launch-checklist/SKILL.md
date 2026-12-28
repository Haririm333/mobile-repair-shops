---
name: launch-checklist
description: Audit and finish a website before a demo, client handover or deployment, covering 404 page, CTAs, meta tags, SEO files, mobile, forms, legal pages, analytics, speed and accessibility. Use when asked to review, finish, publish, deploy or "make it real", even for a single item.
---

# Launch checklist

First ask or infer the level: **demo** (concept site) or **client** (real business). Inspect the code, mark each item Pass, Fail or Not needed with a reason, fix, then verify again.

| # | Item | Level | How to do and check it (Next.js) |
|---|---|---|---|
| 1 | Custom 404 | Client | `app/not-found.tsx` with a link home; open a wrong URL |
| 2 | CTA above the fold | All | Main button visible at 360 px without scrolling |
| 3 | Title per page | All | `metadata.title`, unique per page |
| 4 | Description per page | Client | `metadata.description`, unique and accurate |
| 5 | Open Graph image | All | `app/opengraph-image.png`, 1200 x 630; set `metadataBase` |
| 6 | Favicon set | All | `app/favicon.ico`, `icon.png`, `apple-icon.png` |
| 7 | robots.txt | Client | `app/robots.ts`; demos should be `noindex` instead |
| 8 | Sitemap | Client | `app/sitemap.ts` with real URLs |
| 9 | Alt text | All | Describe meaningful images; `alt=""` for decorative ones |
| 10 | Mobile layout | All | Check 360, 768 and 1280 px; no sideways scroll |
| 11 | Sticky mobile CTA | If useful | Must not cover content; respect safe areas |
| 12 | Loading states | All | `loading.tsx`, model posters, disabled button while sending |
| 13 | Form errors | If forms | Message beside the field, linked with `aria-describedby`; keep input |
| 14 | Thank-you state | If forms | Show only after a successful send |
| 15 | Privacy policy | Client | Based on data actually collected; client approves |
| 16 | Terms | Client | Client supplies or approves |
| 17 | Cookie banner | If needed | Depends on cookies and visitor location; block optional scripts until consent |
| 18 | Analytics | Client | Client's own account; verify one event arrives |
| 19 | Real contact details | Client | Supplied by client; demos use marked placeholders |
| 20 | Page speed | All | Lighthouse on production build; first load roughly under 5 MB |

## Also check
- `npm run build` passes and the console is clean.
- Keyboard use, visible focus, readable contrast and reduced motion.
- Fallback when WebGL fails.
- Fonts, images and models are licensed for commercial use.

## Rules
- Never invent reviews, client names, addresses or legal claims.
- Ask before deploying publicly or connecting accounts.
- End with a short report: passed, fixed, still needed from the client.
