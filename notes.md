# Korea Insider Note — internal notes (not published to the site)

_Last updated: 2026-12-29 KST._

## Status at launch (2026-12-29)
- Repo: `eomyulsan-cmyk/korea-insider-note` (public), local `/workspace/korea-insider-note/`.
- Branches pushed: `main` and `gh-pages` (identical commit). GitHub Pages: source `gh-pages`, path `/`.
- Live: https://eomyulsan-cmyk.github.io/korea-insider-note/
- Guide 01: https://eomyulsan-cmyk.github.io/korea-insider-note/posts/google-maps-not-working-korea.html (published 2026-12-29).
- Completely separate from `bam10talk` and `eomyulsan-cmyk.github.io` (camino). No files from those repos were touched.

## Affiliate placeholders — NOT yet linked (no fake URLs!)
| Partner | Account status | Tracking link? | Where it will go later |
|---|---|---|---|
| Trip.com Partner | **Approved** 2026-12-26 11:09 KST (noreplypartnership@trip.com) | **No** — link generator output not in workspace yet. Need to log in to the Trip.com affiliate portal and generate a tracked link. | Guide 02 (cards), 03 (airport transfer), 04 (rail), 06 (taxi), 11 (eSIM), 12 (hotel/KTX), 14 (hotel) |
| Amazon Associates | Approved (`caminonote-20`, camino brand) | Tag is camino-specific — **do not reuse on this brand without checking brand rules** | Guide 13/15 (travel gear) — only after a KIN-specific tracking ID is created |
| AliExpress | Approved | No link generated | Not planned for the pilot |
| Olive Young / LinkPrice / Naver Brand Connect | Pending / blocked | No | Guide 05 (tax refund) — later |
| eSIM resellers (Airalo, Nomad, etc.) | Not applied | No | Guide 11 — evaluate after pilot |

**Rule:** posts ship with **official links only** (App Store/Google Play app names, map.naver.com, map.kakao.com, official operator sites). No placeholder or unverified affiliate URL ever appears in the HTML. When a real tracked link is generated, add a clear disclosure line in the post's first screen and log it in the tracker.

## Placement plan when Trip.com link exists
- Guide 03 (Incheon Airport → Seoul): airport transfer card at the end of the transport comparison.
- Guide 11 (eSIM vs pocket Wi-Fi): eSIM option card.
- Guide 04 (KTX): rail pass card (KR Pass) only if the link is to that product.
- Rule: never next to medical/safety content (Guide 16), never disguised as an editorial pick.

## Substack
- New publication requested: **`koreainsidernote`** (display name: *Korea Insider Note*).
- **Never post Korea content to `caminonote.substack.com`** — that is the Santiago channel (Korean).
- Pilot mode: free only, no paid tier, **no subscriber email blast**. Guide 01 saved as a draft, ready for the main agent / user to review before publishing.
- Draft text: `substack-ep01-draft.md` (also uploaded/saved on Substack if the new publication could be created).
- See `handoffs` final report for the exact Substack state observed on 2026-12-29.

## Source facts for Guide 01 (checked 2026-12-29)
- Google Maps Korea: no walking/driving/cycling directions as of Dec 29, 2026. Error text: "Sorry, your search appears to be outside our current coverage area for walking." Transit directions work; walking legs are straight dotted lines.
- Timeline: 2007 & 2016 requests denied → Feb 2025 third request → **Feb 27, 2026** conditional export approval (1:5,000, conditions: coordinate removal, blurred military/security imagery, processed on domestic partner servers via Tmap Mobility) → **Nov 4, 2026** final compliance report → **Nov 13, 2026** government review body confirms conditions met → media (ETNews Dec 8, 2026) report target early 2027 / Q1 2027, some first half 2027. No official launch date from Google.
- NAVER Map English: Android `MY → gear → Language → English`; iPhone `Settings → Apps → NAVER Map → Language → English` (or MY → gear → Language). Four languages: Korean, English, Japanese, Simplified Chinese. Saving requires a Naver account; "Save" button stays grey until a list is ticked. Naver Map is **not** a usable offline map (regional download is inside car-navigation settings and only reduces data use).
- KakaoMap: Korean + English; menu paths vary by version → look for the word `언어`. Basic search/directions work without login; saving needs a Kakao account.
- Sources: Google Maps Platform coverage page; Korea Herald Feb 27, 2026 ("Korea clears exporting map data for Google, ends 19-year dispute"); Ministry of Land/Infrastructure statement Nov 13, 2026; NAVER help center 8275.

## Multilingual structure (set up 2026-12-29, not pushed yet)
- Canonical site now has 3 language editions: EN (`/`), ES (`/es/`), FR (`/fr/`) — home + Guide 01 each.
- Every page: top `EN | ES | FR` language switch (`.lang-switch`) + `<link rel="alternate" hreflang="en|es|fr|x-default">` (x-default = EN). `sitemap.xml` carries `xhtml:link` alternates for all 6 URLs.
- ES/FR guides keep the same structure: Hangul + romanization + meaning + copy button (button labels localised via `data-copied` / `data-copy-fail`; `app.js` falls back to English).
- Honest note in ES/FR: NAVER Map / KakaoMap interfaces are English (not Spanish/French) — ES/FR text says so explicitly.
- **BTS corner** (fixed block at the bottom of every guide, `.bts-corner`, BTS purple accent; checked 2026-12-29):
  - Yongsan, Seoul: HYBE HQ, 42 Hangang-daero. HYBE INSIGHT museum closed Jan 15, 2023 (official notice at hybeinsight.com); 1F opens only for Weverse-reserved pop-ups (2026 guides/reports); outside = quick photo stop.
  - Gangneung: BTS Bus Stop on Hyangho Beach, Jumunjin — road address 강원특별자치도 강릉시 주문진읍 주문북로 222-30 (Gangneung city / KTO listing, also 향호리 8-39 lot address); album jacket for 2017 *You Never Walk Alone*; rebuilt photo zone, free, 24 h; no real bus stops there.
  - Sources used: hybeinsight.com closure notice; Gangneung city disability-tourism listing / Korea Tourism Organization (visitkorea) listing; 2026 K-pop guide reports on HYBE 1F pop-ups (Weverse booking). No schedules, lineups or rumours are included.
- Card-news text decks (MimicCanvas, 8 cards, 1080×1080): `cards-ep01-en.md`, `cards-ep01-es.md`, `cards-ep01-fr.md`.
- Substack ES/FR drafts: `substack-ep01-es-draft.md`, `substack-ep01-fr-draft.md` — publications created 2026-12-29 (empty): https://koreainsidernotees.substack.com (Korea Insider Note Español) and https://koreainsidernotefr.substack.com (Korea Insider Note Français). Blogger ES/FR created too: https://koreainsidernotees.blogspot.com (blogId 4665302773569715238), https://koreainsidernotefr.blogspot.com (blogId 9013307631049362833). Medium: already logged in (@eomyulsan). WordPress.com: not logged in, account not confirmed, no sign-up done. See `distribution-platforms.md` for details.
- **Push is pending user confirmation** — live site still shows EN only.

## Style guardrails
- Canonical site in three languages: English (x-default), Spanish, French. Korean phrase always: **Hangul** + *romanization* + "meaning" in the page's language.
- Short sentences, scannable subheads, bold keywords at the front of list items.
- 3-line summary box at the top of every guide.
- Fact-check date pill in the byline; update `dateModified` if facts change.
- Do not claim first-hand experience we don't have; attribute facts to sources.
- No travel-agency selling, no "we booked this for you" language.
