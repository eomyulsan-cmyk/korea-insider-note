# Korea Insider Note — internal notes (not published to the site)

_Last updated: 2027-01-01 KST._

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

## Guide 02 — PUBLISHED 2026-12-30 (KST) — EN/ES/FR

- **Slug**: `tmoney-climate-card-wowpass` — *T-money vs. Climate Card vs. WOWPASS: Which Card Actually Saves You Money?*
- **Local files**: `posts/tmoney-climate-card-wowpass.html` (EN) · `es/posts/tmoney-climate-card-wowpass.html` (ES) · `fr/posts/tmoney-climate-card-wowpass.html` (FR) · Substack drafts `substack-ep02-{en,es,fr}-draft.md` (user posts these; not published by us) · card decks `cards-ep02-{en,es,fr}.md`.
- **Card-news gallery**: `#card-news` now holds the 8 real images: `assets/card-news/tmoney-climate-card-wowpass/card-01.jpg … card-08.jpg` (1080×1080, 68–85 KB each, black #000000). Source: the 1080×1080 EN exports the user sent via chat on 2026-12-30 (`attachments/2026-12-30/1-69aad…jpg … 8-2e18…jpg`), used in 1→8 order. Cards are English-text only — ES/FR pages show the same images with localised alt text and a note "texto en inglés" / "texte en anglais". `style.css` got `.cn-card.cn-img` (image cards, no padding) + `.queue-list a` (earlier-guides link on home).
- **Compression + proofread (2026-12-30, user: "3. 오타 찾아서 검수하고 올리자. 뉴스레터는 내가 지금 올릴께.")**: article visible words EN 2,249 → 1,362 · ES 2,618 → 1,683 · FR 2,832 → 1,890. Kept: 3-line summary, 60-second picker table, T-money / Climate Card / WOWPASS sections, 3-way comparison table (6 key rows: cost, subway & bus, shops, cash-out, outside Seoul, Incheon Airport), 6 Korean chips + 6 copy-button phrases, 4 common mistakes, 4 FAQ (visible HTML + FAQPage JSON-LD kept in sync), BTS corner (checked 2026-12-30), sources. Cut: the "where to buy / top up" comparison rows (kept in each card's own section), signs line, sign-off sentence, MiriCanvas note, the unverified "Incheon CU refunds up to ₩30,000" sentence, "not sold to Korean nationals" (WOWPASS), "₩1,000,000 per top-up" (not in the verified-facts list).
- **Numeric fix — break-even**: the old draft compared the ₩13,000 Climate Card total (pass ₩10,000 + ₩3,000 card) with T-money fares only (9 × ₩1,550 = ₩13,950) and said "9 rides". Counting the ₩3,000 card on both sides (T-money also needs one) the true break-even is **7 rides** (T-money ₩3,000 + 7 × ₩1,550 = ₩13,850 > ₩13,000). Pages/FAQ now say 7 rides and still quote "nine T-money rides = ₩13,950 in fares alone" as the anchor. **Note:** the user's MiriCanvas card 06 image still reads "3 days = ₩13,000 with card = 9 subway rides" — text-only fix possible in MiriCanvas if wanted. Substack drafts corrected the same way (1-day row stays 4 rides, correct with both cards counted).
- **Other text fixes**: FR "bus de quartier" used for both branch and village bus → branch = "bus principal/secteur", village = "bus de quartier"; FR TLDR "De 1 jour à 5 000 ₩ à 7 jours à 20 000 ₩" → "1 jour 5 000 ₩ … 7 jours 20 000 ₩"; FR "Carte : 6 000 ₩ d'inscription, non remboursables" → "(frais d'inscription non remboursables ; 5 500 ₩ réservée)"; ES accents/¿¡ re-checked; EN lang-switch paths fixed (`../es/posts/…`, verified against Guide 01). Added `og:image` + Article `image` (card-01) on all 3 pages.
- **Verified 2026-12-30 before push**: JSON-LD `Article` + `FAQPage` (4 Q) + `BreadcrumbList` parse on all 3 pages; `canonical` == `og:url`; `hreflang` en/es/fr/x-default identical set on all 3 pages; all relative `src`/`href` resolve; `sitemap.xml` 9 URLs (3 homes lastmod 2026-12-30 + Guide 01 ×3 + Guide 02 ×3 with xhtml:link alternates), XML parses; `llms.txt` lists Guide 02 and the 2026-12-30 BTS corner fact; home pages EN/ES/FR feature Guide 02, list Guide 01 under "Earlier guides", queue shows 03–05.
- **Status**: `published` in `content-queue.md`. Pushed to `main` and `main:gh-pages`; live URLs: https://eomyulsan-cmyk.github.io/korea-insider-note/posts/tmoney-climate-card-wowpass.html (ES `/es/posts/…`, FR `/fr/posts/…`). **Substack/Blogger not touched** — the user posts the newsletter themselves from the `substack-ep02-*-draft.md` files.
- **ES/FR card-news images**: the 8 card images are the EN MiriCanvas export (user-provided). ES/FR card decks (`cards-ep02-es.md`, `cards-ep02-fr.md`) were not rendered this run; generate from MiriCanvas later if the user wants localised cards.
- **Facts verified 2026-12-30 (KST)**:
  - Fares (adult, transit card, Seoul): subway ₩1,550 first 10 km (+₩100/5 km), single-ride paper ticket ₩1,650 + ₩500 deposit; trunk/branch bus ₩1,500, circulation ₩1,400, village ₩1,200, red wide-area ₩3,000, night bus ₩2,500; 20% early-bird before 6:30 a.m.; free transfers 30 min (60 min 21:00–07:00).
  - T-money: card ₩3,000–5,000 (visitor Travel Card ₩4,000); buy at GS25/CU/7-Eleven/MINISTOP/Story Way/emart24/365PLUS, Incheon airport stores, T-money Town (Seoul Station Exit 10); cash top-up ₩1,000–90,000 per load, max ₩500,000; refund minus ₩500, card price never refunded; store ceilings GS25 <₩20,000, 7-Eleven ≤₩20,000, CU & emart24 ≤₩30,000; subway service centers ≤₩50,000; T-money Town above. T-money top-up is cash-only; new Lines 1–8 kiosks (Visa/Mastercard) sell Climate Card + single tickets only.
  - Climate Card short-term pass (Seoul city page updated 2026-12-15): 30-day pass ended 2026-10-01; short-term 1-day ₩5,000 / 2-day ₩8,000 / 3-day ₩10,000 / 5-day ₩15,000 / 7-day ₩20,000 + physical card ₩3,000; charge day = day 1 (04:00 first train → ~04:00 after last day); no advance loading; coverage Seoul subway + Seoul-licensed buses + alight Incheon T1/T2 (no boarding at airport stations, no AREX express); excludes Shinbundang, GTX, subway outside Seoul (Gimpo/Goyang/Gwacheon/Guri/Seongnam/Hanam/Namyangju etc.), wide-area/airport buses, Hangang Bus, Ttareungi; Android 12+ mobile card (Mobile T-money / Samsung Wallet), iPhone physical card; register on T-money Card & Pay via QR; refund = loaded − used − ₩500 only within the pass period; no Korean bank account → T-money HQ (T-money Town) cash refund. Since 2026-03-17, 440 new vending machines at 273 Lines 1–8 stations take foreign Visa/Mastercard for card + short-term passes, avg 3.7% service fee.
  - WOWPASS (official FAQ, checked 2026-12-30): first membership ₩6,000 non-refundable (₩5,500 pre-booked); two balances (WOWPASS chip for offline shops, T-money tap for transit); top-up at 400+ kiosks in 16 currencies (free) or in app (₩200,000/transaction, ₩1,000,000/month); airport kiosks T1/T2 CU take KRW cash only, no exchange/withdrawal; withdrawal ₩1,000 fee, max ₩100,000, not at CU kiosks; cash top-up limit ₩2,000,000/day; valid 6 years; not sold to Korean nationals; offline only. Exchange rate: third-party checks Nov–Dec 2026 put USD/EUR/JPY ~1.6% below mid-market.
  - AREX all-stop Seoul Station → T1 ₩4,750 / T2 ₩5,350 (airportrailroad.com).
  - BTS corner: 2026-03-21 "BTS THE COMEBACK LIVE | ARIRANG" at Gwanghwamun Square (first solo K-pop concert there; free tickets; Netflix livestream; HYBE estimate ~104,000; album ARIRANG released 2026-03-20). Sources: Weverse notice, Seoul city releases Mar 16 & 22 2026, Yonhap, BBC.
- **MiriCanvas (EN, free template)**: ChatGPT Free `@MiriCanvas` chat https://chatgpt.com/c/6b3469e1-865c-83ec-9ed9-c9f4103e5275 · template "Black and Gray Modern Content Creation Tips Instagram Post" (FREE, 5 pages → expanded to 8) · Design ID `6c41e437-ee1c-46f8-959a-9d8fa46324af` · editor https://www.miricanvas.com/v2/design2/6c41e437-ee1c-46f8-959a-9d8fa46324af · 1080×1080 (downloaded JPGs 2160×2160) · all 8 pages black #000000 with white + blue/magenta accents. JPG ZIP downloaded via the embedded editor (free export). Page 1 NOTE badge overlapped "T-money" → asked ChatGPT to move it next to "KOREA INSIDER" and moved "T-MONEY" badge; re-saved and re-downloaded.
  - Files: `downloads/korea-insider-ep02-en-cards-sheet.png` (2×4 contact sheet) and `downloads/korea-insider-ep02-en-cards/1.jpg … 8.jpg` (2160×2160) — superseded by the user's 1080×1080 exports in `attachments/2026-12-30/` (copied to `assets/card-news/tmoney-climate-card-wowpass/`).
  - Review notes: template stock photos remain (grayscale hands/people on cards 2–8); card 1 and card 8 use template-style big titles ("CASH" on card 8); page 5/7 titles "PASS" / "WOW PASS" / "T-money" badges.
  - **ES/FR cards**: not generated in MiriCanvas this run — text decks `cards-ep02-es.md`, `cards-ep02-fr.md` are ready for the same flow later.
- **Preview screenshots (pre-compression draft)**: `downloads/korea-insider-ep02-{en,es,fr}-preview-2026-12-30.png`, `-fullpage-`, `-cardnews-section-`, mobile `korea-insider-ep02-en-mobile-2026-12-30.png`. Live screenshot after publish: `downloads/korea-insider-ep02-en-live-2026-12-30.png`.
- **Status**: see the PUBLISHED block above (compressed, corrected, 8 cards, pushed 2026-12-30).

## Guide 03 — PUBLISHED 2027-01-01 (KST) — EN/ES/FR

- **Slug**: `incheon-airport-to-seoul-arex-vs-bus` — *Incheon Airport to Seoul: AREX vs. Airport Limousine Bus (Time, Cost, Luggage)* (ES: *Del aeropuerto de Incheon a Seúl: AREX vs. autobús limusina…* · FR: *De l'aéroport d'Incheon à Séoul : AREX ou bus limousine…*).
- **Local files**: `posts/incheon-airport-to-seoul-arex-vs-bus.html` (EN) · `es/posts/…` · `fr/posts/…` · Substack drafts `substack-ep03-{en,es,fr}-draft.md` (not published by us; user posts them) · card decks `cards-ep03-es.md`, `cards-ep03-fr.md` (EN text = the PNG cards).
- **Card-news gallery**: `#card-news` holds 8 PNG cards `assets/cards/ep03-en-card-01.png … ep03-en-card-08.png` (1080×1080, black `#000000`, white/gold/mint; English text, ES/FR pages reuse them with localised alt text).
- **Approval**: drafted 2027-01-01 by the 3-per-week scheduled run (`draft_ready`, local only); 율산님 pressed `발행 승인` the same day — *"Korea Insider Note 3편 EN·ES·FR과 카드뉴스 8장을 GitHub Pages에 바로 발행 승인합니다."* — so Guide 03 went live 5 days ahead of its Wed 2027-01-06 queue slot.
- **Publish-date alignment**: the draft's byline / `datePublished` / `article:published_time` read 2027-01-06 (queue slot); changed to 2027-01-01 (EN `January 1, 2027` · ES `1 de enero de 2027` · FR `1er janvier 2027`) in all 3 pages so the live date matches the actual publication day. Fact-check pill stays *Jan 1, 2027*.
- **Home/site update**: EN/ES/FR homes now feature Guide 03 (tag *Airport Transfers*), list Guides 02 and 01 under *Earlier guides* ("3 guides so far"), queue shows 04–06 (06 Kakao T added), footer adds Guide 03; Guide 02's *next-up* block in all 3 languages now links straight to the live Guide 03; `sitemap.xml` = 12 URLs (3 homes lastmod 2027-01-01 + Guides 01–03 ×3); `llms.txt` lists Guide 03 in EN/ES/FR and its BTS corner fact.
- **Facts (checked 2027-01-01)**: AREX Express ₩13,000 (T1 43 min · T2 51 min · last T1 22:48/T2 22:40) · all-stop ₩4,750 T1 / ₩5,350 T2 (59 min · last 23:38) · limousine 6001/6002/6015 ₩17,000 (2 bags free, extra ₩8,000) · night buses N6701 ₩18,000, N6000/N6002 ₩17,000, N6703 ₩18,000 (no Seoul bus 02:10–03:40) · BTS corner: Incheon Munhak Stadium — Jin solo encore 2025-10-31~11-01, ministry dome-arena candidate 2026-12-31.
- **Status**: `published` in `content-queue.md`; live URLs https://eomyulsan-cmyk.github.io/korea-insider-note/posts/incheon-airport-to-seoul-arex-vs-bus.html (ES `/es/posts/…`, FR `/fr/posts/…`), cards at `/assets/cards/ep03-en-card-01.png … 08.png`. Substack/Blogger untouched. Live screenshot: `downloads/korea-insider-ep03-live-2027-01-01.png`.

## Style guardrails
- Canonical site in three languages: English (x-default), Spanish, French. Korean phrase always: **Hangul** + *romanization* + "meaning" in the page's language.
- Short sentences, scannable subheads, bold keywords at the front of list items.
- 3-line summary box at the top of every guide.
- Fact-check date pill in the byline; update `dateModified` if facts change.
- Do not claim first-hand experience we don't have; attribute facts to sources.
- No travel-agency selling, no "we booked this for you" language.

## Shop banners — deployed 2027-01-02 (KST) — Hearth & Trail (EN/ES/FR)

- 율산님 지시: "한국여행 블로그에 우리 물건 팔수있는 배너를 넣을 수 있나?" → "둘다올려.위로 아래로 나눠서."
- **Top ribbon** `.ht-ribbon` (slim pine `#1B2A22` band, 8px vertical padding; sits right after `</header>`) → **Payhip** https://payhip.com/HearthTrail (5 winter products, live check: Faux Cashmere Tassel Shawl from US$24.99 · Bigfoot Embroidered Beanie from US$27.99 · Fake Translucent Fleece-Lined Tights (2-Pack) US$36.99 · Fleece Wearable Blanket Shawl from US$54.99 · Black PU Leather Gloves from US$27.99). Has a 32px product thumb (`assets/shop/ht-plaid-shawl-96.webp`, 2 KB from storefront `blanket-1-640.webp`), wordmark, `Our shop` chip, note, pill CTA. Note hidden ≤960px, thumb hidden ≤640px.
- **Bottom card** `.ht-shop-card` (Hearth & Trail paper `#F4F2EC`, pine ink, brass `#7E5316`, radius 18px; photo column 232px) → **Big Cartel** https://hearthandtrail.bigcartel.com (same 5 products live). Placed after `.article-foot-note` on posts; on homes after the newsletter section inside `<div class="wrap ht-shop-wrap">` before `</main>`. Photo `assets/shop/ht-winter-desk-640.webp` (35 KB from `blanket-4-640.webp`). Copy: 5 real product names, `$24.99–$54.99`, `Free US shipping · 30-day returns · Ships from US warehouses`, label `Our shop · Hearth & Trail`, note `Sponsored: Hearth & Trail is our own shop.`
- Files touched: `style.css` (banner block appended), `assets/shop/` (2 WebP), all 12 HTML pages (EN/ES/FR homes + Guides 01–03), `store-banner-snippets.md` (reusable HTML EN/ES/FR + Substack/Blogger inline versions + checklist), `content-queue.md` (banner rule for future runs), `notes.md` (this record).
- Design skills applied: Frontend Design (token plan: pine/paper/brass + Fraunces/Inter only, no new fonts), Taste (restraint, no popups/blink, plain honest copy), UI UX Pro Max (contrast: brass on paper 5.98:1, brass-bright on pine 8.07:1, paper on pine ~14:1; 44px-ish touch targets; no emoji icons), Emil Kowalski (hover 150ms ease + arrow nudge only under `hover:hover`, press `scale(.97)`, reduced-motion inherited), Impeccable (critique: labels honest, no decoration, print hides banners).
- Local validation: tag balance OK on all 12 pages, every relative `src`/`href` resolves, CSS braces balanced. Live HTTP 200 + 1440px/390px live screenshots: see `downloads/kin-banners-desktop-2027-01-02.png`, `downloads/kin-banners-mobile-2027-01-02.png`.
