# Korea Insider Note

**Honest, practical 3-minute guides to traveling Korea like a local.**

An English-language guide site for foreign visitors to Korea. New guides every Monday, Wednesday and Friday.

- Live site: https://eomyulsan-cmyk.github.io/korea-insider-note/
- First guide: https://eomyulsan-cmyk.github.io/korea-insider-note/posts/google-maps-not-working-korea.html

## Structure

```
index.html                  Home (featured guide, coming-up queue, about, newsletter note)
posts/{slug}.html           One guide per page (Article + FAQPage + BreadcrumbList JSON-LD)
style.css                   Editorial mobile-first stylesheet
app.js                      Copy-to-clipboard buttons (no dependencies)
favicon.svg                 Site mark
sitemap.xml, robots.txt     SEO
llms.txt                    Guide index for AI answer engines
content-queue.md            Publishing queue (15 upcoming guides) + pilot ops notes (internal)
notes.md                    Affiliate placeholders & fact-check notes (internal)
substack-ep01-draft.md      Substack draft for Guide 01 (internal)
content/                    Source markdown for each guide (internal)
```

## Deploy

Push the same commit to both `main` and `gh-pages`; GitHub Pages builds from `gh-pages` (legacy).

```bash
git push origin main
git push origin main:gh-pages
```

Then wait ~60 seconds and confirm HTTP 200 on the home page, the new post, `sitemap.xml` and `llms.txt`.

## Editorial rules

- 3-minute newsletter style: 3-line summary first, core explanation, step-by-step fix, copy-paste Korean (Hangul + romanization + meaning), mistakes + 4 FAQs, dated fact-check.
- Official links only. No unverified affiliate URLs.
- Independent, unaffiliated with any app, card issuer or transit operator.
