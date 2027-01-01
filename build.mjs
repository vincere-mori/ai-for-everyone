import {mkdirSync, readFileSync, writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {dirname} from 'node:path'
import {base, repo, groups, chapters, keys, route, num, homeTitle, trainingTitle, descriptions} from './src/catalog.mjs'
import {activity, labs, studio, directory, explanation} from './src/activities.mjs'
import {typewriter} from './src/typewriter.mjs'
import {tasks, picture, mark, cover, motion} from './src/art.mjs'

const read = path => readFileSync(path,'utf8').trim()
function write(path, data) {
  mkdirSync(dirname(path), {recursive:true})
  writeFileSync(path, data + '\n')
}
const esc = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const exercises = JSON.parse(read('src/practice.json'))
const css = read('src/style.css')+'\n'+read('src/activities.css')+'\n'+motion.trim()
const js = read('src/activities.js')+'\n'+read('src/main.js')
const revision = source=>createHash('sha256').update(source).digest('hex').slice(0,10)
const cssVersion=revision(css), jsVersion=revision(js)
const copyIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M16 5v-.5A2 2 0 0 0 14 3H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h.5"/></svg>'
const arrow = '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>'
const shareIcon = '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5M5 12H3v8q0 1 1 1h16q1 0 1-1v-8h-2"/></svg>'

function page(lang,key,offline=false) {
  const ru = lang==='ru', other=ru?'en':'ru', t=(a,b)=>ru?a:b
  const home=key==='home', training=key==='practice', n=chapters.findIndex(c=>c[0]===key)
  const path=route(lang,key), url=base+path, root='../'.repeat(path.split('/').length-1)||'./'
  const brand=t('ИИ с нуля','AI for Beginners')
  const chapterTitle = id=>chapters.find(c=>c[0]===id)[ru?1:2]
  function href(k,anchor='',l=lang) {
    if (offline) return '#'+l+'-'+k+(anchor?'/'+anchor:'')
    return root + route(l,k) + (anchor?'#'+anchor:'')
  }
  const md = n<0?'':read('guide/'+lang+'/'+key+'.md').replace(/\r/g,'').split('\n\n---\n\n')[0].split('\n\n')
  const title = home?homeTitle[lang]:training?trainingTitle[lang]:md[0].slice(2)
  const description = home?t('Как выбрать бесплатную нейросеть в России, задать первый вопрос и проверить ответ. Примеры для ChatGPT, DeepSeek и Qwen. Пять заданий без регистрации.','Try ChatGPT, DeepSeek and Qwen examples. Practice writing prompts, checking replies and working with an AI agent in free browser exercises.')
    :training?t('Пять упражнений без регистрации и конструктор запросов. Попробуй уточнить время встречи, исправить ошибку и проверить источник.','Try five exercises without an account. Clarify a meeting time, catch a mistake and check a source. Build a prompt to take to any chatbot.')
    :t(...descriptions[key])
  const share=`<button class="share" data-share aria-label="${t('Поделиться ссылкой','Share link')}">${shareIcon}<span>${t('Поделиться','Share')}</span></button>`
  const copy = t('Скопировать','Copy')
  const prompt = (content,label=copy)=>`<div class="prompt"><p>${content}</p><button data-copy>${copyIcon}${label}</button></div>`
  const download=offline?`<a href="${url}">${t('На сайте','Online')}</a>`:`<a href="${root}ai-for-everyone.html" download>${t('Скачать гайд','Download guide')}</a>`
  const header=`<header class="wrap"><a class="brand" href="${href('home')}">${mark}${t('Справочник','Guide')}</a>
<nav><a href="${href('practice')}">${t('Тренажёр','Practice')}</a><a href="${href('agents')}">${t('Агенты','Agents')}</a><a href="${href('free-ai')}">${t('Сервисы','Tools')}</a><a href="${href('resources')}">${t('Книги','Books')}</a></nav>
<div class="actions">${download}<a class="lang" hreflang="${other}" aria-label="${t('English','Русский')}" lang="${other}" href="${href(key,'',other)}">${t('EN','RU')}</a></div></header>`
  const footer=`<footer class="wrap"><div><a href="${repo}">GitHub</a><a href="${repo}/blob/main/LICENSE">CC BY-SA 4.0</a><a href="${repo}/issues/new">${t('Сообщить об ошибке','Report a mistake')}</a></div>${share}</footer>
<div id="notice" role="status"></div>`
  function inline(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\[([^\]]+)\]\(([^)]+)\)/g,(_,text,to)=>{
      if (!to.startsWith('https://')) {
        const [file,part]=to.split('#')
        const id=file.replace('.md','')
        if(!keys.includes(id)) throw Error('Unknown page '+file)
        to=href(id,part)
      }
      return `<a href="${to}">${text}</a>`
    })
  }
  function block(s) {
    if(labs[key] && s.endsWith(']('+url+'#exercise)')) return activity(key,t,href,prompt,chapterTitle)
    if(key==='agents' && s.startsWith('**')) {
      const task=s.match(/^\*\*([^*]+)\.\*\* (.+)$/)
      if(task){
        const tool=task[2].match(/ChatGPT|Kimi|Claude Cowork|Codex|Alice AI|Алисе AI/)?.[0]
        const product=tool==='Алисе AI'?'Алиса AI':tool
        return `<details class="agent-task"><summary>${esc(task[1])}${product?'<small>'+product+'</small>':''}</summary><p>${inline(task[2])}</p></details>`
      }
    }
    if (s.startsWith('## ') && key==='free-ai' && s.endsWith('Claude')) return `<h2 id="claude">${inline(s.slice(3))}</h2>`
    if (s.startsWith('## ')) return `<h2>${inline(s.slice(3))}</h2>`
    if (s.startsWith('> ')) return prompt(inline(s.slice(2)))
    if (s.startsWith('```')) return prompt('<code>'+esc(s.split('\n')[1])+'</code>')
    if (/^(- |\d+\. )/.test(s)) {
      const ol=s[0]!=='-',tag=ol?'ol':'ul', start=ol?' start="'+parseInt(s)+'"':''
      const items=s.split('\n').map(line=>'<li>'+inline(line.replace(/^(- |\d+\. )/,''))+'</li>').join('')
      return '<'+tag+start+'>'+items+'</'+tag+'>'
    }
    return `<p>${inline(s)}</p>`
  }
  const map = groups.map(([a,b,items])=>`<section class="group"><h3>${t(a,b)}</h3>
    ${items.map(item=>`<a class="row" href="${href(item[0])}"><span>${num(chapters.indexOf(item))}</span>${t(item[1],item[2])}${arrow}</a>`).join('\n')}</section>`).join('\n')
  let main
  if (home) {
    main=`<main class="wrap">
<section class="intro"><div><h1>${t('ИИ <em>с нуля</em>','AI <em>for Beginners</em>')}</h1>
<p>${t(`<a href="${href('free-ai','exercise')}">Выбери нейросеть под задачу</a> или <a href="${href('practice','quiz')}">попробуй первое задание</a> без регистрации.`,`<a href="${href('free-ai','exercise')}">Find a tool</a> for your task or try the <a href="${href('practice','quiz')}">first exercise</a> without signing up.`)}</p></div>
<a class="typewriter" href="${href('first-chat')}" aria-label="${t('Кино в 19:00, встреча в 18:40. Открыть первую главу','Movie at 7 pm, meet at 6:40 pm. Open chapter one')}">${typewriter(ru)}</a></section>
<section class="start"><div class="section-head"><h2>${t('С чего начать','Start here')}</h2><a href="${href('home','chapters')}">${t('Все главы','All chapters')}</a></div>
${tasks.map(([id,action,detail,label,description],i)=>`<a class="task" href="${href(id)}"><span class="num">${num(i)}</span>${picture(i)}<span class="task-name">${t(action,label)}</span><span class="desc">${t(detail,description)}</span>${arrow}</a>`).join('\n')}</section>
<section class="contents" id="chapters"><div class="section-head"><h2>${t('Все главы','All chapters')}</h2><a class="plain" href="${href('practice','builder')}">${t('Собрать свой запрос','Build a prompt')}</a></div>
<div class="groups">${map}</div></section>
${studio(t,href,true)}
</main>`
  } else if (training) {
    const cases = exercises[lang].map(([name,story,a,b,whyA,whyB,reply,note,correct],i)=>`<section class="exercise" ${i?'hidden':''}>

<h2 tabindex="-1">${name}</h2><p>${story}</p>
<div class="choices">${[a,b].map((answer,j)=>`<button data-choice="${j}" data-right="${correct===j}"><b>${j?t('Б','B'):t('А','A')}</b>${answer}</button>`).join('')}</div>
<div role="status" class="feedback">${[whyA,whyB].map((reason,j)=>`<p hidden>${reason}</p>`).join('')}</div>
<div class="solution" hidden>
${explanation(i,t)}
<b>${t('Вариант сообщения','Sample message')}</b><p>${reply}</p><p class="sub">${note}</p>
<button class="primary" data-next>${i<4?t('Дальше','Next'):t('Собрать свой запрос','Build your own prompt')}${arrow}</button>
</div></section>`).join('\n')
    main=`<main class="wrap training"><div class="train-top"><h1>${t('Тренажёр','Practice room')}</h1>
<p>${t('В каждом примере два варианта. Выбери один и посмотри, что из этого выйдет.','Pick one of the two replies and see how the conversation plays out.')}</p>
<a class="plain" href="${href('practice','builder')}">${t('Сразу к своему запросу','Skip to the prompt builder')}</a><a class="plain" href="${href('practice','activities')}">${t('Задания в главах','Chapter exercises')}</a></div>
<div class="quiz" id="quiz"><div class="steps">${exercises[lang].map((e,i)=>`<button data-step="${i}" aria-label="${i+1}. ${e[0]}" ${i?'':'aria-current="step"'}>${i+1}</button>`).join('')}</div>
${cases}<button class="reset" data-reset hidden>${t('Начать заново','Start over')}</button></div>
<section id="builder"><h2 tabindex="-1">${t('Свой запрос','Build your own prompt')}</h2><p>${t('Заполни те поля, которые пригодятся. Текст останется в браузере, пока ты сам не отправишь его в чат.','Describe the task, then copy the result into a chat. Your draft stays in this browser.')}</p>
<form>${[[t('Что хочется сделать?','What do you need?'),t('Напиши сообщение друзьям','Write a text to my friends')],[t('Что уже известно?','What do you know?'),t('В пятницу фильм в 19:00. Встречаемся у касс за 20 минут','Meet at the ticket counter 20 minutes before Friday’s 7 pm film')],[t('Как должен выглядеть ответ?','How should the reply look?'),t('Одна фраза с точным временем встречи','One sentence with the exact meeting time')]].map(([label,ex])=>`<label>${label}<textarea rows="2" placeholder="${ex}"></textarea></label>`).join('')}
<div class="tools"><button type="button" class="plain" data-example>${t('Подставить пример','Fill example')}</button><button type="reset" class="plain">${t('Очистить','Clear')}</button><button type="button" class="plain" data-undo hidden>${t('Вернуть мой текст','Restore my draft')}</button></div>
<output></output>
<div class="tools"><button type="button" class="primary" data-result disabled>${copyIcon}${t('Скопировать запрос','Copy prompt')}</button><a href="${href('free-ai','exercise')}"${offline?'':' target="_blank" rel="noopener"'}>${t('Подобрать сервис','Find a tool')}</a></div>
<div class="handoff" hidden>
<h3>${t('Где попробовать','Try it in a chat')}</h3>
<p>${t('Скопируй запрос и открой чат. На телефоне зажми поле сообщения и выбери «Вставить». На компьютере нажми Ctrl+V, на Mac нажми Command+V.','Copy your prompt and open a chat. On a phone, press and hold the message box and tap Paste. On a computer, press Ctrl+V or Command+V on a Mac.')}</p>
<div class="tools">${(ru?[['Алиса AI','https://alice.yandex.ru/'],['ГигаЧат','https://giga.chat/'],['DeepSeek','https://chat.deepseek.com/']]:[['ChatGPT','https://chatgpt.com/'],['DeepSeek','https://chat.deepseek.com/'],['Qwen','https://chat.qwen.ai/']]).map(([name,link])=>`<a href="${link}" target="_blank" rel="noopener noreferrer">${name}</a>`).join('')}</div>
</div>
</form></section>
${directory(t,href,arrow)}
<noscript><a href="${href('first-chat')}">${t('Прочитать разбор без JavaScript','Read the example without JavaScript')}</a></noscript></main>`
  } else {
    const next=chapters[n+1]
    const sidebar=groups.map(([ruTitle,enTitle,items])=>{
      const links=items.map(item=>{
        const i=chapters.indexOf(item)
        const current=i===n?' aria-current="page"':''
        return '<a href="'+href(item[0])+'"'+current+'><span>'+num(i)+'</span>'+t(item[1],item[2])+'</a>'
      })
      const open=items.includes(chapters[n])?' open':''
      return '<details'+open+'><summary>'+t(ruTitle,enTitle)+'</summary>'+links.join('\n')+'</details>'
    }).join('\n')
    main=`<main class="wrap reading"><aside><a class="plain" href="${href('home','chapters')}">${t('Все главы','All chapters')}</a>
    ${sidebar}</aside>
    <article><div class="count"><a href="${href('home','chapters')}">${t('Глава','Chapter')} ${n+1}</a>${labs[key]?`<a hidden class="jump" href="${href(key,'exercise')}">${t('К заданию','Try the exercise')}</a>`:''}</div><h1>${esc(title)}</h1>
    ${md.slice(1).map(block).join('\n')}
    <div class="end"><a href="${href('practice','builder')}">${t('Собрать свой запрос','Build a prompt')}</a></div>
    <a class="next" href="${href(next?next[0]:'practice')}"><small>${t('Дальше','Next')}</small>${next?chapterTitle(next[0]):t('Тренажёр','Practice room')}${arrow}</a></article></main>`
  }
  const body=`<div data-lang="${lang}" data-key="${key}" data-url="${url}" data-title="${esc(title)}">${header}${main}${footer}</div>`
  return {body,title,description,url,brand}
}

let templates='',urls=[]
for(const lang of ['ru','en']) {
  const ru=lang==='ru', t=(a,b)=>ru?a:b
  const readme=t('README.md','README.en.md'),other=t('README.en.md','README.md')
  const link = key=>base+route(lang,key)
  const preview = 'media/'+lang+'.png'
  const practice = exercises[lang].map(([name,story,a,b,whyA,whyB,reply,note,correct])=>
    `## ${name}\n\n${story}\n\n- ${a}\n- ${b}\n\n<details><summary>${t('Проверить себя','Check your choice')}</summary>\n\n**${[a,b][correct]}**\n\n${[whyA,whyB][correct]}\n\n${reply}\n\n${note}\n\n</details>`
  ).join('\n\n')
  write('guide/'+lang+'/practice.md',`# ${trainingTitle[lang]}

[${t('Открыть тренажёр','Start practicing')}](${link('practice')}) / [${t('Все главы','All chapters')}](../../${readme})

${practice}

<a id="builder"></a>

## ${t('Свой запрос','Your prompt')}

[${t('Собери запрос по частям','Build your own prompt')}](${link('practice')}#builder)`)
  const toc=groups.map(([a,b,group])=>`### ${t(a,b)}\n\n`+group.map(c=>`- [${num(chapters.indexOf(c))}. ${t(c[1],c[2])}](guide/${lang}/${c[0]}.md)`).join('\n')).join('\n\n')
  const coverAlt = t('ИИ с нуля. Как задать вопрос нейросети и проверить ответ','AI for Beginners. How to ask AI a question and check the answer')
  write(readme,`<h1><a href="${link('home')}"><img src="docs/media/cover-${lang}.svg" width="100%" alt="${coverAlt}"></a></h1>

[${t('Читать на сайте','Read online')}](${link('home')}) / [${t('Бесплатные чаты','Free chatbots')}](guide/${lang}/free-ai.md) / [${t('English','Русский')}](${other})

${t('Кино в семь. Договорились собраться за двадцать минут до начала, а чат зовёт всех к семи. В [первой главе](guide/ru/first-chat.md) разберём, что написать, чтобы друзья пришли вовремя.','The film starts at seven. You want to meet twenty minutes early, but the draft tells everyone to arrive at seven. In [the first chapter](guide/en/first-chat.md), write a reminder that gets your friends there on time.')}

${t('В [тренажёре](','Try [five exercises](')}${link('practice')}${t(') пять задач без регистрации. Можно [сразу составить свой запрос](',') without signing up or [build your own prompt](')}${link('practice')}#builder).

- [${t('Какой чат выбрать для своей задачи','Which chat fits your task')}](${base}${lang}/free-ai/#exercise)
- [${t('Как править текст в ChatGPT','Edit a notice in ChatGPT')}](${base}${lang}/chatgpt/)
- [${t('Что поручить агенту','Choose an agent for the job')}](${base}${lang}/agents/)
- [${t('Сколько стоит сделать видео','Budget for video retakes')}](${base}${lang}/video/#exercise)

## ${t('Главы','Chapters')}

${toc}

[${t('Задания с ответами на GitHub','Practice with answers on GitHub')}](guide/${lang}/practice.md) / [AI Engineer Roadmap](https://github.com/vincere-mori/ai-engineer-roadmap) / [ML Engineer Roadmap](https://github.com/vincere-mori/ml-engineer-roadmap)

## ${t('Как поделиться','Sharing')}

${t('Отправь ссылку на любую главу или [скачай весь гайд](https://vincere-mori.github.io/ai-for-everyone/ai-for-everyone.html) одним HTML-файлом. Открой файл в браузере. Оба языка и тренажёр работают без сети. Для внешних чатов и книг понадобится интернет.','Share a chapter link or [download the entire guide](https://vincere-mori.github.io/ai-for-everyone/ai-for-everyone.html) as one HTML file. Open it in a browser. Both languages and the exercises work offline. External chats and books require an internet connection.')}

[${t('ИИ с нуля','AI for Beginners')}](${link('home')}) / [vincere-mori](https://github.com/vincere-mori) / [CC BY-SA 4.0](LICENSE)

[${t('Предложить правку','Suggest a change')}](${repo}/issues/new) / [${t('Сборка','Build')}](CONTRIBUTING.md) / [${t('На&nbsp;кофе','Buy&nbsp;me&nbsp;a&nbsp;coffee')}](https://pay.cloudtips.ru/p/6c077990)

<p align="center">
  <a href="${repo}#top"><img src="docs/media/star-location.png" width="562" alt="${t('Где найти Star в шапке ai-for-everyone','Where to find Star on ai-for-everyone')}"></a>
</p>`)
  for(const key of keys) {
    const {body,title,description,url,brand}=page(lang,key)
    const path=route(lang,key), prefix='../'.repeat(path.split('/').length-1)||'./'
    const card = base+preview
    templates+=`<template id="${lang}-${key}">${page(lang,key,true).body}</template>\n`
    urls.push(url)
    write('docs/'+path+'index.html',`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} | ${brand}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">${ru && key==='home' ? '\n<meta name="google-site-verification" content="XCcrMwtjjdCS5wup1cZm6SJCs0pKUpIZtHXrV52AtWc" />' : ''}
<link rel="alternate" hreflang="ru" href="${base+route('ru',key)}">
<link rel="alternate" hreflang="en" href="${base+route('en',key)}">
<link rel="alternate" hreflang="x-default" href="${base+route('ru',key)}">
<meta property="og:site_name" content="${brand}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="${key==='home'?'website':'article'}">
<meta property="og:locale" content="${t('ru_RU','en_US')}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${card}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${coverAlt}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${prefix}media/icon.svg">
<link rel="stylesheet" href="${prefix}style.css?v=${cssVersion}">
<script defer src="${prefix}main.js?v=${jsVersion}"></script>
</head>
<body>${body}</body>
</html>`)
  }
  write('docs/media/cover-'+lang+'.svg',cover(ru,chapters.length))
}
write('docs/media/icon.svg',mark)
write('docs/style.css',css)
write('docs/main.js',js)
write('docs/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(url=>'  <url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>')
write('docs/ai-for-everyone.html',`<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>ИИ с нуля / AI for Beginners</title><style>${css}</style></head>
<body data-offline><div id="view"></div><noscript>Откройте файл в браузере с JavaScript. Open this file in a browser with JavaScript.</noscript>
${templates}<script>${js}</script></body></html>`)
