# Правки / Contributing

Тексты глав лежат в [guide/ru](guide/ru) и [guide/en](guide/en). Условия доступа к сервисам указывай со ссылкой на официальный источник и датой проверки. В примерах используй вымышленные данные.

Пять вопросов тренажёра лежат в [src/practice.json](src/practice.json), порядок глав в [src/catalog.mjs](src/catalog.mjs). Задания в главах описаны в [src/activities.mjs](src/activities.mjs) и [src/activities.js](src/activities.js). Сборка заменяет ссылку на задание с окончанием `/#exercise` внутри главы на само упражнение. После правок в Node.js выполни `node build.mjs`. Скрипт собирает README, practice.md, сайт в docs и автономный HTML. Если изменилась обложка, выполни `npm install --no-save sharp` и `node src/cards.cjs`.

Открой docs/index.html и docs/ai-for-everyone.html, проверь оба языка и выполни `node check.mjs`. GitHub Pages публикует docs из main.

## English

Edit the chapters in [guide/en](guide/en) and [guide/ru](guide/ru). Include an official source and check date for availability claims. Use fictional examples.

Edit the quiz in [src/practice.json](src/practice.json) and chapter order in [src/catalog.mjs](src/catalog.mjs). Chapter exercises live in [src/activities.mjs](src/activities.mjs) and [src/activities.js](src/activities.js). A link to the current chapter ending in `/#exercise` marks where to insert the exercise. Run `node build.mjs` to generate the READMEs, practice.md, site and offline file. For cover changes run `npm install --no-save sharp` and `node src/cards.cjs`.

Open docs/index.html and docs/ai-for-everyone.html, test both languages and run `node check.mjs`. GitHub Pages serves docs from main.
