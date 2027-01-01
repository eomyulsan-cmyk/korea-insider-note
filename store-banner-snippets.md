# Hearth & Trail 상·하단 스토어 배너 — 공용 스니펫 (2027-01-02)

Korea Insider Note 모든 페이지(홈 + 글, EN·ES·FR)에 들어가는 **우리 가게(Hearth & Trail) 배너 2종**의 재사용용 스니펫입니다.
CSS는 `style.css` 맨 아래 `/* ---------- Our shop banners: Hearth & Trail ... ---------- */` 블록에 이미 들어 있으므로, 새 페이지에는 **HTML만** 넣으면 됩니다.

| 위치 | 모양 | 연결 스토어 | 링크 |
|---|---|---|---|
| 상단 (헤더 바로 아래) | 얇은 소나무색 띠 (`.ht-ribbon`) | Payhip — 겨울템 5종 | https://payhip.com/HearthTrail |
| 하단 (본문 끝 / 푸터 직전) | 에디토리얼 카드 (`.ht-shop-card`) | Big Cartel — 큐레이션 5종 | https://hearthandtrail.bigcartel.com |

- 이미지(둘 다 `assets/shop/`): `ht-plaid-shawl-96.webp` (2 KB, 상단 띠 썸네일) · `ht-winter-desk-640.webp` (35 KB, 하단 카드 사진). 둘 다 Hearth & Trail 스토어프론트의 실제 상품 사진을 줄인 것.
- 브랜드 색: 소나무 `#1B2A22` · 종이 `#F4F2EC` · 황동 `#7E5316`(밝은 바탕 글자) / `#E5B769`(어두운 바탕 글자).
- 정직 표시: 상단 띠 `Our shop` 칩, 하단 카드 `Our shop · Hearth & Trail` 라벨 + `Sponsored: Hearth & Trail is our own shop.` 문구를 **빼지 않습니다**. 깜빡임·팝업·카운트다운·가짜 할인은 넣지 않습니다.
- 상품 사실만 씁니다: 5종(Black PU Leather Gloves · Fleece Wearable Blanket Shawl · Fake Translucent Fleece-Lined Tights · Bigfoot Embroidered Beanie · Faux Cashmere Tassel Shawl), 가격 `$24.99–$54.99`, `Free US shipping · 30-day returns · Ships from US warehouses`. **미국 배송만** 합니다(전 세계 배송이라고 쓰지 않음).

## 파일 위치별 상대 경로 (`{{PREFIX}}`)

| 페이지 | 경로 깊이 | `{{PREFIX}}` 예 | `style.css` 기준 |
|---|---|---|---|
| `index.html` | 0 | `assets/shop/…` | `style.css` |
| `es/index.html`, `fr/index.html`, `posts/*.html` | 1 | `../assets/shop/…` | `../style.css` |
| `es/posts/*.html`, `fr/posts/*.html` | 2 | `../../assets/shop/…` | `../../style.css` |

## 1) 상단 슬림 띠 — `<header>…</header>` 바로 다음, `<main>` 앞

### EN
```html
<aside class="ht-ribbon" aria-label="Our shop: Hearth &amp; Trail">
  <div class="ht-ribbon__inner">
    <img class="ht-ribbon__thumb" src="{{PREFIX}}assets/shop/ht-plaid-shawl-96.webp" width="32" height="32" alt="" decoding="async">
    <span class="ht-ribbon__brand">Hearth &amp; Trail</span>
    <span class="ht-ribbon__tag">Our shop</span>
    <span class="ht-ribbon__note">Winter pieces for cold mornings. Free US shipping.</span>
    <a class="ht-ribbon__cta" href="https://payhip.com/HearthTrail" target="_blank" rel="noopener">Shop on Payhip <span class="arrow" aria-hidden="true">→</span></a>
  </div>
</aside>
```

### ES
```html
<aside class="ht-ribbon" aria-label="Nuestra tienda: Hearth &amp; Trail">
  <div class="ht-ribbon__inner">
    <img class="ht-ribbon__thumb" src="{{PREFIX}}assets/shop/ht-plaid-shawl-96.webp" width="32" height="32" alt="" decoding="async">
    <span class="ht-ribbon__brand">Hearth &amp; Trail</span>
    <span class="ht-ribbon__tag">Nuestra tienda</span>
    <span class="ht-ribbon__note">Piezas de invierno para mañanas frías. Envío gratis en EE. UU.</span>
    <a class="ht-ribbon__cta" href="https://payhip.com/HearthTrail" target="_blank" rel="noopener">Ver en Payhip <span class="arrow" aria-hidden="true">→</span></a>
  </div>
</aside>
```

### FR
```html
<aside class="ht-ribbon" aria-label="Notre boutique : Hearth &amp; Trail">
  <div class="ht-ribbon__inner">
    <img class="ht-ribbon__thumb" src="{{PREFIX}}assets/shop/ht-plaid-shawl-96.webp" width="32" height="32" alt="" decoding="async">
    <span class="ht-ribbon__brand">Hearth &amp; Trail</span>
    <span class="ht-ribbon__tag">Notre boutique</span>
    <span class="ht-ribbon__note">Pièces d'hiver pour les matins froids. Livraison gratuite aux États-Unis.</span>
    <a class="ht-ribbon__cta" href="https://payhip.com/HearthTrail" target="_blank" rel="noopener">Voir sur Payhip <span class="arrow" aria-hidden="true">→</span></a>
  </div>
</aside>
```

동작 메모: 960px 이하에서는 설명 문구(`__note`)를 숨기고, 640px 이하에서는 썸네일도 숨겨서 브랜드 + `Our shop` 칩 + 버튼만 남습니다.

## 2) 하단 에디토리얼 카드 — 본문 끝 / 푸터 직전

- **글 페이지**: `.article-foot-note` 블록 바로 다음, `.wrap.article-body` 닫는 `</div>` 앞 (BTS 코너·출처 블록은 건드리지 않음).
- **홈 페이지**: 뉴스레터 섹션 다음, `</main>` 앞에 `<div class="wrap ht-shop-wrap">`으로 감싸서 넣습니다.

### EN
```html
<aside class="ht-shop-card" aria-label="Our shop: Hearth &amp; Trail">
  <figure class="ht-shop-card__media">
    <img src="{{PREFIX}}assets/shop/ht-winter-desk-640.webp" width="640" height="640" alt="A woman working at a wooden desk with the plaid fleece blanket shawl buttoned around her shoulders" loading="lazy" decoding="async">
  </figure>
  <div class="ht-shop-card__body">
    <p class="ht-shop-card__label">Our shop · Hearth &amp; Trail</p>
    <p class="ht-shop-card__title">Five winter pieces for cold mornings</p>
    <p class="ht-shop-card__dek">PU leather gloves, a buttoned fleece blanket shawl, fleece-lined tights, a Bigfoot beanie and a faux cashmere shawl — five everyday pieces, $24.99–$54.99.</p>
    <p class="ht-shop-card__meta">Free US shipping · 30-day returns · Ships from US warehouses</p>
    <a class="ht-shop-card__cta" href="https://hearthandtrail.bigcartel.com" target="_blank" rel="noopener">Shop on Big Cartel <span class="arrow" aria-hidden="true">→</span></a>
    <p class="ht-shop-card__note">Sponsored: Hearth &amp; Trail is our own shop.</p>
  </div>
</aside>
```

### ES
```html
<aside class="ht-shop-card" aria-label="Nuestra tienda: Hearth &amp; Trail">
  <figure class="ht-shop-card__media">
    <img src="{{PREFIX}}assets/shop/ht-winter-desk-640.webp" width="640" height="640" alt="Una mujer trabaja en un escritorio de madera con el chal-manta de cuadros con botones puesto sobre los hombros" loading="lazy" decoding="async">
  </figure>
  <div class="ht-shop-card__body">
    <p class="ht-shop-card__label">Nuestra tienda · Hearth &amp; Trail</p>
    <p class="ht-shop-card__title">Cinco piezas de invierno para mañanas frías</p>
    <p class="ht-shop-card__dek">Guantes de cuero sintético, un chal-manta de vellón con botones, medias con forro polar, un gorro Bigfoot y un chal de cachemira sintética: cinco piezas de uso diario, 24,99–54,99 US$.</p>
    <p class="ht-shop-card__meta">Envío gratis en EE. UU. · Devoluciones en 30 días · Sale de almacenes de EE. UU.</p>
    <a class="ht-shop-card__cta" href="https://hearthandtrail.bigcartel.com" target="_blank" rel="noopener">Ver en Big Cartel <span class="arrow" aria-hidden="true">→</span></a>
    <p class="ht-shop-card__note">Patrocinado: Hearth &amp; Trail es nuestra propia tienda.</p>
  </div>
</aside>
```

### FR
```html
<aside class="ht-shop-card" aria-label="Notre boutique : Hearth &amp; Trail">
  <figure class="ht-shop-card__media">
    <img src="{{PREFIX}}assets/shop/ht-winter-desk-640.webp" width="640" height="640" alt="Une femme travaille à un bureau en bois, le châle-plaid molletonné boutonné sur les épaules" loading="lazy" decoding="async">
  </figure>
  <div class="ht-shop-card__body">
    <p class="ht-shop-card__label">Notre boutique · Hearth &amp; Trail</p>
    <p class="ht-shop-card__title">Cinq pièces d'hiver pour les matins froids</p>
    <p class="ht-shop-card__dek">Gants en cuir synthétique, châle-plaid molletonné à boutons, collants doublés polaire, bonnet Bigfoot et châle en cachemire synthétique : cinq pièces du quotidien, 24,99–54,99 $US.</p>
    <p class="ht-shop-card__meta">Livraison gratuite aux États-Unis · Retours sous 30 jours · Expédié depuis des entrepôts américains</p>
    <a class="ht-shop-card__cta" href="https://hearthandtrail.bigcartel.com" target="_blank" rel="noopener">Voir sur Big Cartel <span class="arrow" aria-hidden="true">→</span></a>
    <p class="ht-shop-card__note">Sponsorisé : Hearth &amp; Trail est notre propre boutique.</p>
  </div>
</aside>
```

홈에서는 위 카드 전체를 아래처럼 감쌉니다.
```html
  <div class="wrap ht-shop-wrap">
    <aside class="ht-shop-card" aria-label="…">…</aside>
  </div>
```

## 3) Substack · Blogger에 붙여 넣을 짧은 문구 (인라인 스타일)

Substack/Blogger는 이 블로그의 `style.css`를 불러오지 않으므로 인라인 스타일만 씁니다. 뉴스레터 본문 맨 끝, BTS 코너 뒤에 붙여 넣습니다.

### EN
```html
<p style="font-size:14px;line-height:1.55;color:#44514A;">
  <strong style="color:#1B2A22;">Our shop · Hearth &amp; Trail</strong><br>
  Five winter pieces for cold mornings — PU leather gloves, a buttoned fleece blanket shawl, fleece-lined tights, a Bigfoot beanie and a faux cashmere shawl. $24.99–$54.99. Free US shipping, 30-day returns, ships from US warehouses.<br>
  <a href="https://hearthandtrail.bigcartel.com" style="color:#7E5316;font-weight:600;">Shop on Big Cartel →</a> &nbsp;·&nbsp; <a href="https://payhip.com/HearthTrail" style="color:#7E5316;font-weight:600;">Shop on Payhip →</a><br>
  <span style="font-size:12px;color:#5A665E;">Sponsored: Hearth &amp; Trail is our own shop.</span>
</p>
```

### ES
```html
<p style="font-size:14px;line-height:1.55;color:#44514A;">
  <strong style="color:#1B2A22;">Nuestra tienda · Hearth &amp; Trail</strong><br>
  Cinco piezas de invierno para mañanas frías: guantes de cuero sintético, chal-manta de vellón con botones, medias con forro polar, gorro Bigfoot y chal de cachemira sintética. 24,99–54,99 US$. Envío gratis en EE. UU., devoluciones en 30 días, sale de almacenes de EE. UU.<br>
  <a href="https://hearthandtrail.bigcartel.com" style="color:#7E5316;font-weight:600;">Ver en Big Cartel →</a> &nbsp;·&nbsp; <a href="https://payhip.com/HearthTrail" style="color:#7E5316;font-weight:600;">Ver en Payhip →</a><br>
  <span style="font-size:12px;color:#5A665E;">Patrocinado: Hearth &amp; Trail es nuestra propia tienda.</span>
</p>
```

### FR
```html
<p style="font-size:14px;line-height:1.55;color:#44514A;">
  <strong style="color:#1B2A22;">Notre boutique · Hearth &amp; Trail</strong><br>
  Cinq pièces d'hiver pour les matins froids : gants en cuir synthétique, châle-plaid molletonné à boutons, collants doublés polaire, bonnet Bigfoot et châle en cachemire synthétique. 24,99–54,99 $US. Livraison gratuite aux États-Unis, retours sous 30 jours, expédié depuis des entrepôts américains.<br>
  <a href="https://hearthandtrail.bigcartel.com" style="color:#7E5316;font-weight:600;">Voir sur Big Cartel →</a> &nbsp;·&nbsp; <a href="https://payhip.com/HearthTrail" style="color:#7E5316;font-weight:600;">Voir sur Payhip →</a><br>
  <span style="font-size:12px;color:#5A665E;">Sponsorisé : Hearth &amp; Trail est notre propre boutique.</span>
</p>
```

## 새 글 올릴 때 체크리스트

- [ ] `</header>` 다음에 상단 띠(`.ht-ribbon`) — 경로 `{{PREFIX}}`가 페이지 깊이와 맞는지 확인.
- [ ] `.article-foot-note` 다음에 하단 카드(`.ht-shop-card`) — 출처·BTS 코너 앞뒤 순서는 그대로.
- [ ] 홈 `index.html`(EN·ES·FR)은 상단 띠 + 뉴스레터 아래 `ht-shop-wrap` 카드.
- [ ] `Our shop` / `Sponsored` 표시, 상품명·가격·배송 문구가 실제 스토어(`payhip.com/HearthTrail`, `hearthandtrail.bigcartel.com`)와 같은지 확인.
- [ ] 배포 후 데스크톱(1440px)·모바일(390px)에서 띠 높이, 카드 사진 잘림, 글자 겹침·가로 스크롤이 없는지 확인.
