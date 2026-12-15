# EG — блок головної сторінки eg.ua

Ці файли підключаються на сайт Weblium одним блоком «Embed code»:

```html
<div id="eg-home"></div>
<script src="https://elektrogidravlika.github.io/website/boot.js"></script>
```

`boot.js` читає `version.json` (без кешу) і підключає `header.js` та `home.js` однієї версії. Перед кожним комітом з оновленням запускати `./release.sh`.

- `header.js` — шапка сайту (ховає шапку Weblium, поки скрипт підключений).
- `home.js` — розмітка, стилі та анімації блоку (Shadow DOM, стилі Weblium не зачіпає).
- `home3d.js` — 3D-схема «Від котушки до підриву» (Three.js r170 з jsDelivr).
- `hero.webp` — фото першого екрана.
- `index.html` — перегляд блоку окремо від сайту.

Файли збираються скриптом, вручну їх не редагувати. Відкат: повернути попередній коміт.
