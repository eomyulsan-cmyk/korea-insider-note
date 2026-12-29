# Korea Insider Note

**Honest, practical 3-minute guides to traveling Korea like a local.**

An English-language guide site for foreign visitors to Korea (Spanish and French editions share the same pages under `/es/` and `/fr/`). New guides every Monday, Wednesday and Friday.

- Live site: https://eomyulsan-cmyk.github.io/korea-insider-note/
- Spanish: https://eomyulsan-cmyk.github.io/korea-insider-note/es/
- French: https://eomyulsan-cmyk.github.io/korea-insider-note/fr/
- First guide: https://eomyulsan-cmyk.github.io/korea-insider-note/posts/google-maps-not-working-korea.html

## Structure

```
index.html                  Home EN (featured guide, coming-up queue, about, newsletter note)
posts/{slug}.html           One guide per page EN (Article + FAQPage + BreadcrumbList JSON-LD)
es/index.html               Home ES
 es/posts/{slug}.html        Guide ES (same structure, copy buttons localised)
fr/index.html               Home FR
fr/posts/{slug}.html        Guide FR
style.css                   Editorial mobile-first stylesheet (incl. .lang-switch, .bts-corner)
app.js                      Copy-to-clipboard buttons (data-copied / data-copy-fail labels per language)
favicon.svg                 Site mark
sitemap.xml, robots.txt     SEO (sitemap has xhtml:link hreflang en/es/fr/x-default)
llms.txt                    Guide index for AI answer engines (3 language editions)
content-queue.md            Publishing queue (15 upcoming guides) + pilot ops notes (internal)
notes.md                    Affiliate placeholders & fact-check notes (internal)
substack-ep01-draft.md      Substack draft EN for Guide 01 (internal)
substack-ep01-es-draft.md   Substack draft ES for Guide 01 (internal)
substack-ep01-fr-draft.md   Substack draft FR for Guide 01 (internal)
cards-ep01-en.md            미리캔버스 card-news text deck EN (8 cards, 1080×1080)
cards-ep01-es.md            Card-news text deck ES
cards-ep01-fr.md            Card-news text deck FR
distribution-platforms.md   Multilingual distribution plan (internal)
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
