# XPENG L05 – страница на модела (/model/l05)

Автор: Георги · Създадена 2026-12-15 по HQ guideline-а „L05 Teaser&Launch Page Guideline“
(Feishu wiki `AneJwMj6Hi4q4HkgLL6cNMTynTh`, лист „Launch page-BEV“ `fEq9MF`; листът „Launch page-REEV“ е празен;
пълният текст е в `docs/l05-launch-guideline.tsv`). Материали: Feishu Drive `JggzfZAIqlGNIzdYvAhcNxVHneh`
(„L05 Product Page (Released)“: `Product page/` 80 оригинала ~3,9 GB, `L05 configuration/` 247 рендера за конфигуратора).
И guideline-ът, и папката се отварят без вход (guest).

## Задание от BAI (2026-12-15)
- Без тийзър страница: директно продуктова страница, която по-късно ще има и конфигуратор.
- Файлът с нивата и цените за конфигуратора идва допълнително от BAI.
- XPENG HQ одобрява преди публикуване: **preview линк до 2027-01-04, публикуване на 2027-01-08**.

## Webflow
- Страница `6b211fe8aaaa9644854def52`, slug `l05`, папка `/model`, дубликат на G9L (`6acc9b6afa704fbd87115922`).
- Асети: папка **L05** `6b2120694b965c1580242835`. Карта име → asset id: `assets/L05/webflow-assets-v2.json`.
- Секциите, текстовете и снимките са описани в `docs/l05-build-spec.json` (43 секции, колона `hq` = редове от guideline-а).
- `main.js`: `l05` в `PRODUCT_SLUGS`; `motion.css`: селектори за mega менюто (commit 4c68555).
- Клониране на tabbed-carousel секция: transform с `replace: false` → insert instance → unlink; помощният компонент
  (`tabbed-carousel-tmp`) се unregister-ва след това (направено 2026-12-15).

## Структура (HQ модул → наши секции)
| Глава | HQ модули | Наши секции (n от спецификацията) |
|---|---|---|
| Hero | Dynamic data page banner | `model-hero`: видео PC/мобилен от Bunny + постер; трите „Specs“ са текстови, не числа |
| Екстериор | Magazine, Carousel Grid (5), Color selection (4) | fullscreen 1, feature cards 2–3, tabbed-carousel 4, feature cards 5–6, color-picker 7 |
| Пространство | Banner, Magazine, 2× Carousel Pic, 2× Carousel Grid (5+5) | fullscreen 8, featured-spec 9, feature cards 10–13, tabbed 14, cards 15–16, tabbed 17, cards 18–19 |
| Салон | Banner (видео), Magazine, 3× Carousel Pic (3+5+6), Color selection (2) | fullscreen 20, cards 21–22, tabbed 23–24, cards 25–26, tabbed 27–28, interior picker 29 |
| NGP | Banner, Magazine (2 дълги карти) | fullscreen 30, cards 31–32 (текстовете са съкратени) |
| Задвижване | Banner, Split content (BEV), Triple desc (REEV), Split content (V2L), Carousel Pic (4) | fullscreen 33, featured-spec 34–35, card 36, tabbed 37, card 38 |
| Безопасност | Banner, Carousel Pic (2), Magazine (16 функции), Carousel Pic (3) | fullscreen 39, cards 40–41, featured-spec 42, tabbed 43 |
| Край | Form, APP & Disclaimer | contact-form (снимка: рендер на прозрачен фон `l05-r047-pc.webp`, както при другите модели; не lifestyle кадър), app-promo, Subscribe, disclaimer (6 бележки ¹–⁶), Footer |

Пропуснати HQ модули: **Flash Card** (6 тийзър карти, повтарят началото на всяка глава; визията на карта 1 отваря
екстериора), **video** (пълният TVC, няма видео секция), **Rotate Car** (360 е на началната), **Specification** (няма нива/цени).

## Асети и технически бележки
- Визиите са от публичните CDN линкове на HQ в guideline-а (`s-cdn.uat.xpeng.com`, вече кадрирани): `assets/L05/hq-cdn/`
  (152 файла, `manifest.json` = ред от guideline-а → файл). Използват се PC версиите; мобилните са свалени, но секциите ни имат една снимка.
- **AVIF: не с `sips`.** Файловете от `sips -s format avif` се показват празни в Chrome при част от размерите
  (тествано 2026-12-15: 2226×1113 и 1419×948 празни, 1800×1200 наред). Работи `ffmpeg -c:v libsvtav1 -crf 28 -svtav1-params avif=1`
  с четни размери (`assets/L05/upload-v2/`). `libaom-av1` в ffmpeg дава „Cannot allocate memory“ на тази машина.
  Старите 70 счупени AVIF асета са изтрити от Webflow на 2026-12-15 (папка L05 = 81 асета, всички в употреба).
- Hero видео: HQ 15 s клипове → H.264 CRF 25, без аудио, faststart: `https://xpeng.b-cdn.net/c-l05.mp4` (4,9 MB) и
  `c-l05-mobile.mp4` (2,5 MB); на `<video>` елементите е зададен атрибут `src`. Постери: `l05-r003-pc.avif` / `l05-r003-mob.avif`.
- 360: HQ sprite `L05-360-EV.png` (36 × 1000×466) → 36 кадъра 1600×1200 WebP в Bunny `360/l05/0–35.webp`;
  кадър k = sprite кадър (27−k) mod 36, за да започва от фронт (както G9L). Локално: `assets/L05/360/`.
- Воден знак „L05“: Poppins Black Italic, мащаб 0,2413 (същият като G9L), viewBox `0 0 442 177`, `assets/L05/l05-mark.svg`.
- Bunny ключ за зона `xpeng`: `~/.config/bunny/xpeng-storage-key` (endpoint `storage.bunnycdn.com`).

## Nav, Footer, начална (2026-12-15)
- Nav (`ce1021ad-4375-1bc8-5ec4-3f6bf3c68626`): линк `f3689f71-e98d-8bcf-0f4c-137372ec6245` (`data-mega-trigger="l05"`),
  mega панел `d2bcb9ed-88b2-8da4-5cd4-ac76788f003f` (карта с `l05-r015-pc.avif`), drawer група `6f9bf8a0-fadd-4506-882c-ca2121d89a46`.
- Footer (`d42d1fae-28ae-14da-9afe-90bcb7e77bda`): линк „L05“ `6ec12a0b-38e1-60ac-f158-ca1cde303ced`.
- Начална (`6a041f83e8910a5a16695995`), карусел „Модели“: слайд `c8ffce57-4912-b7e5-b3fe-0a742d024a88` (`data-360="l05"`),
  таб `0c249518-c889-4b41-7456-1817ac6afeea`, info item `f4b116d1-249e-b5db-5d0e-9fea4b267100`
  (вторият бутон „Конфигуратор“ е скрит, линкът му е `#`: задава се, когато има конфигуратор),
  компонент `L05-mark` `9dd4b92e-012a-3e9e-778a-845fc9321ad6`, статична снимка `l05_product_side_home.webp`
  asset `6b2126444b1a2994c4521069` (2660×1010, кола 1854 px, от рендера Starry Gray).
- Таблица EN/BG за преглед на текстовете: https://claude.ai/artifact/USgnrYcS2w3P4yeZMmi5Km
  (генерира се от `docs/l05-copy-table-gen.py` по guideline-а и build spec-а).
- Проверено на staging 2026-12-15: desktop и 390 px; всичките 71 L05 снимки се декодират с реално съдържание.

## Отворени точки
- Текстовете са мой превод по guideline-а: за преглед от Алето, после BAI. Текстовете под заглавията на двата
  color-picker-а не са от HQ. „Гласово управление… множество езици“: BAI да потвърди дали се поддържа български.
- Бутоните „Конфигуратор“ и „Заявете тестдрайв“ в hero са скрити (няма конфигуратор, няма радио L05 във формата).
- Конфигуратор L05: чака файла с нива и цени от BAI. `store.xpeng.com` API не връща L05 за нито един пазар (2026-12-15).
- **Ембарго:** страницата и L05 в Nav/Footer/началната не са чернови. Всеки продукционен publish преди 2027-01-08 ги пуска на живо.
- Продукционен publish: след одобрение от HQ; преди него въпросът за `/bg` префикса.
