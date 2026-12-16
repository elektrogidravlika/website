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

## Сторінки приладів (eg.ua/shop/<slug>)

- `product.js` — блок сторінки приладу (Shadow DOM). Дані всередині файлу, джерело — `products.json`; після правки JSON запустити `python3 tools/inline-data.py`.
- `fx.js` — анімація переходу з картки каталогу на сторінку приладу (фото «перелітає» в перший екран).
- На сторінці товару Weblium наш блок ховає рідний блок товару (він лишається в коді для Google і кошика); «Купити» натискає рідну кнопку «Додати у кошик», ціна береться з розмітки сторінки.
- Embed для тестової сторінки: `<script src=".../header.js"></script><div id="eg-product" data-slug="vykhor"></div><script src=".../product.js"></script>`.
- `p/` — перегляд: `p/vykhor.html` (сторінка) і `p/index.html` (головна → перехід на ВИХОР).
