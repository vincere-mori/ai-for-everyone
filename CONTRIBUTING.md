# Правки / Contributing

Тексты глав лежат в [guide/ru](guide/ru) и [guide/en](guide/en). Условия доступа к сервисам указывай со ссылкой на официальный источник и датой проверки. В примерах используй вымышленные данные.

Пять упражнений лежат в [src/practice.json](src/practice.json), порядок глав в [src/catalog.mjs](src/catalog.mjs). После правок в Node.js выполни `node build.mjs`. Скрипт собирает README, practice.md, сайт в docs и автономный HTML. Если изменилась обложка, выполни `npm install --no-save sharp` и `node src/cards.cjs`.

Открой docs/index.html и docs/ai-for-everyone.html, проверь оба языка и выполни `node check.mjs`. GitHub Pages публикует docs из main.

## English

Edit the chapters in [guide/en](guide/en) and [guide/ru](guide/ru). Include an official source and check date for availability claims. Use fictional examples.

Edit exercises in [src/practice.json](src/practice.json) and chapter order in [src/catalog.mjs](src/catalog.mjs). Run `node build.mjs` to generate the READMEs, practice.md, site and offline file. For cover changes run `npm install --no-save sharp` and `node src/cards.cjs`.

Open docs/index.html and docs/ai-for-everyone.html, test both languages and run `node check.mjs`. GitHub Pages serves docs from main.
