# Korea Insider Note — 다국어 배포 플랫폼 (EN · ES 5곳 · FR 3곳)

기준일: 2026-12-29 · 모두 **무료 플랜** 기준 · **사전 승인 후 발행** 원칙 적용

> **로컬 세팅 완료 (2026-12-29)** — 정본 사이트(GitHub Pages)의 3개 언어 구조를 로컬에 작성 완료: `es/index.html`, `es/posts/google-maps-not-working-korea.html`, `fr/index.html`, `fr/posts/google-maps-not-working-korea.html`, EN 1편 상단 EN/ES/FR 전환 링크·`hreflang` 3종·하단 BTS 코너, `sitemap.xml`·`llms.txt` 갱신. **`git push`는 율산님 확인 후 진행 (아직 안 함 — 라이브에는 ES/FR 미반영).**
>
> **외부 플랫폼 개설 완료 (2026-12-29, 승인 `"세팅해"`)** — Substack ES·FR, Blogger ES·FR 새 채널 4곳 개설(빈 채널 · 구독자 0 · 이메일 0 · 글 0건). Medium은 기존 로그인 확인, WordPress.com은 미로그인·계정 미확인(가입 안 함). 상세는 아래 「외부 플랫폼 개설 결과」.

## 외부 플랫폼 개설 결과 (2026-12-29 09:50 KST 기준)

| 언어 | 플랫폼 | 주소 | 이름 · 설정 | 상태 |
|---|---|---|---|---|
| ES | **Substack** | https://koreainsidernotees.substack.com | **Korea Insider Note Español** · 언어 Español(`<html lang="es">`) · 소개 "Guías honestas y prácticas de 3 minutos para viajar por Corea." | ✅ 개설 — 구독자 0 · 이메일 0 · 유료 OFF(무료 기본) · 글 0건 |
| FR | **Substack** | https://koreainsidernotefr.substack.com | **Korea Insider Note Français** · 언어 Français(`<html lang="fr">`) · 소개 "Guides honnêtes et pratiques de 3 minutes pour voyager en Corée." | ✅ 개설 — 구독자 0 · 이메일 0 · 유료 OFF(무료 기본) · 글 0건 |
| ES | **Blogger** | https://koreainsidernotees.blogspot.com | **Korea Insider Note ES** · blogId `4665302773569715238` (eomyulsan@gmail.com) | ✅ 개설 — 기본 테마 · 글 0건 |
| FR | **Blogger** | https://koreainsidernotefr.blogspot.com | **Korea Insider Note FR** · blogId `9013307631049362833` (eomyulsan@gmail.com) | ✅ 개설 — 기본 테마 · 글 0건 |
| — | **Medium** | https://medium.com/@eomyulsan | 기존 계정 — 이 브라우저에 **이미 로그인됨** (vault `medium.com` = Google 로그인) | 확인만 — 아무것도 올리지 않음 |
| — | **WordPress.com** | https://wordpress.com/log-in | 이 브라우저 **미로그인** · vault에 로그인 없음 · Gmail에 wordpress.com 메일 0건 → 기존 계정 흔적 없음(추정). 가능한 로그인/가입 방식: Continue with Google / Apple / Claude / ChatGPT / GitHub, Email me a login link, 이메일·아이디+비밀번호, Create an account | 계정 미확인 · **가입 안 함** |

- **Substack**: 엄율산 계정에 publication 2개 추가. 기존 `caminonote.substack.com`(산티아고를 고발합니다)·`koreainsidernote.substack.com`(EN)·무림 2종은 전혀 건드리지 않음. 가입 단계(구독자 가져오기·초대·관심사) 모두 건너뛰기. 이름·소개 저장 후 언어 변경 시 대시보드 언어도 es/fr로 바뀜.
- **Blogger**: 같은 Google 계정에서 새 블로그 2개 생성(대화상자에서 제목·주소 입력). 제목 외 테마·설명·언어는 기본값 그대로. ES 첫 저장에서 "블로그를 생성할 수 없습니다" 오류가 떠 같은 화면에서 한 번 더 저장해 성공(FR은 한 번에 성공).
- **HTTP 확인**: 4곳 공개 URL 모두 **200** (2026-12-29 09:45 KST 전후, curl). Substack 두 곳은 메타 설명·`lang` 속성 반영 확인, Blogger 두 곳은 RSS 제목 `Korea Insider Note ES` / `Korea Insider Note FR` 확인. (첫 확인 때 ES Blogger 429 → 잠시 뒤 재확인 200).
- **Medium**: 프로필 `https://medium.com/@eomyulsan` 로그인 상태 확인. Google 로그인 연결.
- **WordPress.com**: 이메일(eomyulsan@gmail.com)로 Continue 눌러 계정 조회를 시도했으나 화면이 로딩 상태에서 멈춤(35초 대기, 응답 없음). "Continue with Google" 클릭은 이 브라우저에서 팝업이 열리지 않음. 계정 유무는 미확정 — 가입은 진행하지 않음(비밀번호·캡차·새 계정 생성 없음).
- **남은 것**: ES·FR 초안(`substack-ep01-es-draft.md`, `substack-ep01-fr-draft.md`) 업로드·발행, Blogger 첫 글 게시, WordPress.com 가입 여부는 별도 지시·승인 후.

## 공통 원칙
- **정본(Canonical)**: `https://eomyulsan-cmyk.github.io/korea-insider-note/` (EN `/posts/`, ES `/es/posts/`, FR `/fr/posts/`)
- **기존 브랜드 분리**: `산티아고를 고발합니다`(`caminonote`), `밤열시 톡`(`bam10talk`)과 계정/블로그 완전 분리.
- **글 하단 고정 코너**: 매 글 하단에 **BTS(방탄소년단) 짧은 정보 1~2문장**(공식 활동·실제 한국 촬영지/명소 등 사실 확인된 내용만, 루머·추측 금지, 기준일 표기).
- **제휴·수익화 주의**: Medium은 제휴 링크 비권장 → 정본(GitHub Pages)으로 유입시키는 용도(Canonical Import)로만 활용. Blogger·WordPress.com·GitHub Pages는 제휴 링크 허용(각 플랫폼 고지 규칙 준수).

## 🇺🇸 영어(EN) — 기본 2곳 (이미 개설 완료)
1. **GitHub Pages** — `https://eomyulsan-cmyk.github.io/korea-insider-note/` (라이브 · `git push` 연결 완료)
2. **Substack** — `https://koreainsidernote.substack.com` (개설 완료 · 1편 초안 저장)

## 다국어 정본 로컬 파일 (2026-12-29 세팅)
- EN: `index.html`, `posts/google-maps-not-working-korea.html` (상단 EN/ES/FR 전환 · `hreflang` en/es/fr/x-default · 하단 BTS 코너)
- ES: `es/index.html`, `es/posts/google-maps-not-working-korea.html`, `substack-ep01-es-draft.md`, `cards-ep01-es.md`
- FR: `fr/index.html`, `fr/posts/google-maps-not-working-korea.html`, `substack-ep01-fr-draft.md`, `cards-ep01-fr.md`
- 카드뉴스 텍스트 덱(미리캔버스 8장 · 1080×1080): `cards-ep01-en.md`, `cards-ep01-es.md`, `cards-ep01-fr.md`
- 공통: `sitemap.xml`(6 URL + `xhtml:link` hreflang), `llms.txt`, `style.css`(`.lang-switch`, `.bts-corner`), `app.js`(복사 버튼 다국어 라벨 `data-copied` / `data-copy-fail`)
- **BTS 코너 문구 (전 언어 동일 사실, 기준일 2026-12-29)**: 용산 HYBE 사옥(42 Hangang-daero) — 내부 HYBE INSIGHT 박물관은 2023-01-15 종료, 1층은 Weverse 예약 팝업 때만 개방, 외부는 사진 스팟 · 강릉 주문진 향호해변 BTS 버스정류장(강원특별자치도 강릉시 주문진읍 주문북로 222-30) — 2017 *You Never Walk Alone* 앨범 재킷 촬영지, 무료 24시간 포토존, 실제 버스는 서지 않음.
- **배포 순서 (확인 후)**: `git add -A` → commit → `git push origin main` → `git push origin main:gh-pages` → 60초 후 HTTP 200 확인.

## 🇪🇸 스페인어(ES) — 추천 5곳
| # | 플랫폼 | 역할·장점 | 무료 제한/주의 | 상태 |
|---|---|---|---|---|
| 1 | **GitHub Pages (`/es/`)** | 메인 정본 · SEO/`hreflang`/JSON-LD 100% 소유 | 없음 (`git push` 이미 가능) | **로컬 구조 완성 (2026-12-29) · `git push` 대기** |
| 2 | **Substack** (신규 ES publication) | 스페인어권 뉴스레터·구독자 직접 확보 | 유료 전환 시 10% 수수료 | **개설 완료** · https://koreainsidernotees.substack.com (빈 채널 · 글 0) |
| 3 | **Blogger** (신규 ES 블로그) | Google 계정 1분 개설 · 강제 광고 없음 · AdSense/제휴 가능 | 에디터·테마 구식 | **개설 완료** · https://koreainsidernotees.blogspot.com · blogId `4665302773569715238` |
| 4 | **Medium** (`Corea del Sur`·`Viajes`) | 자체 독자 피드 발견 유입 · Import로 Canonical 유지 | 제휴 링크 비권장 · 수익은 멤버십 필요 | **기존 계정 로그인됨** · https://medium.com/@eomyulsan (글 없음) |
| 5 | **WordPress.com** (무료 서브도메인) | 스페인·중남미 검색 보조 · 제휴 링크 허용 | 무료 1GB · 플랫폼 광고 노출 | **미로그인 · 계정 미확인** (Google 등 소셜 로그인 / 이메일 링크 / 비번 가능 · 가입 안 함) |

*대안 후보: Tumblr(가벼운 카드뉴스 공유), TravelFeed(여행 전문).*

## 🇫🇷 프랑스어(FR) — 추천 3곳
| # | 플랫폼 | 역할·장점 | 무료 제한/주의 | 상태 |
|---|---|---|---|---|
| 1 | **GitHub Pages (`/fr/`)** | 메인 정본 · SEO/`hreflang`/JSON-LD 100% 소유 | 없음 (`git push` 이미 가능) | **로컬 구조 완성 (2026-12-29) · `git push` 대기** |
| 2 | **Substack** (신규 FR publication) | 프랑스어권 뉴스레터·구독자 직접 확보 | 유료 전환 시 10% 수수료 | **개설 완료** · https://koreainsidernotefr.substack.com (빈 채널 · 글 0) |
| 3 | **Blogger** (신규 FR 블로그) | Google 계정 1분 개설 · 강제 광고 없음 · AdSense/제휴 가능 | 에디터·테마 구식 | **개설 완료** · https://koreainsidernotefr.blogspot.com · blogId `9013307631049362833` |

*대안 후보: OverBlog(프랑스 토종, 무료 무제한이나 자체 광고가 많음), Medium(FR 태그).*
