import {readFileSync, existsSync, readdirSync} from 'node:fs'
import {dirname, resolve} from 'node:path'
import {strict as assert} from 'node:assert'
import {base, keys, route} from './src/catalog.mjs'

import {labs} from './src/activities.mjs'

const read = file => readFileSync(file, 'utf8')
const offline = read('docs/ai-for-everyone.html')
const map = read('docs/sitemap.xml')
const titles = new Set()
const descriptions = new Set()
const links = new Set()
const exercise = JSON.parse(read('src/practice.json'))
const clean = s=>s.replaceAll('\r','')
for (const lang of ['ru','en']) {
  assert.equal(exercise[lang].length,5)
  for (const row of exercise[lang]) {
    assert.equal(row.length,9)
    assert.ok(row[8]===0 || row[8]===1)
  }
  assert.equal(readdirSync('guide/'+lang).filter(f=>f.endsWith('.md')).length,keys.length-1)
  for(const key of keys) {
    const path = route(lang,key)
    const file = 'docs/'+path+'index.html'
    const html = read(file)
    const url = base+path
    assert.ok(html.includes(`<link rel="canonical" href="${url}">`),url)
    assert.ok(map.includes('<loc>'+url+'</loc>'))
    assert.ok(html.includes(`<html lang="${lang}">`))
    assert.equal(html.match(/<h1>/g)?.length,1,file)
    const brand=lang==='ru'?'ИИ с нуля':'AI for Beginners'
    assert.ok(html.includes('<meta property="og:site_name" content="'+brand+'">'),file)
    if(key==='home') {
      assert.ok(html.replace(/<\/?em>/g,'').includes('<h1>'+brand+'</h1>'),file)
      assert.ok(html.includes(route(lang,'practice')+'#quiz'),file)
      const cover = read('docs/media/cover-'+lang+'.svg')
      const card = readFileSync('docs/media/'+lang+'.png')
      assert.deepEqual([card.readUInt32BE(16),card.readUInt32BE(20)],[1200,630])
      for(const image of [cover,html]) {
        assert.ok(image.includes('prefers-reduced-motion:no-preference'))
        const letters = [...image.matchAll(/<tspan class="imprint"[^>]*>(.)<\/tspan>/g)].map(m=>m[1]).join('')
        assert.ok(letters.includes(lang==='ru'?'18:40':'6:40'),file)
      }
      const target = html.match(/class="typewriter" href="([^"]+)"/)[1]
      assert.equal(new URL(target,url).href,base+route(lang,'first-chat'))
    }
    assert.ok(!/undefined|First Prompt|Первый запрос|[—·]/.test(html),file)
    for(const l of ['ru','en']) assert.ok(html.includes(`hreflang="${l}" href="${base+route(l,key)}"`))
    assert.ok(!html.includes('name="robots" content="noindex"'),file)
    const description = html.match(/<meta name="description" content="(.+?)"/)[1]
    assert.ok(description.trim() && !description.includes("]("),file)
    if(key==='home' && lang==='ru') assert.ok(html.includes('<title>ИИ для начинающих'),file)
    titles.add(html.match(/<title>(.+?)<\/title>/)[1])
    descriptions.add(description)
    assert.ok(offline.includes(`<template id="${lang}-${key}">`))
    for(const [,link] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const dest = new URL(link,url)
      if (!dest.href.startsWith(base)) {
        assert.equal(dest.protocol,'https:')
        links.add(dest.href)
        continue
      }
      const target = 'docs/'+dest.pathname.slice(new URL(base).pathname.length)+(dest.pathname.endsWith('/')?'index.html':'')
      assert.ok(existsSync(target),file+' '+target)
      if(dest.hash) assert.ok(read(target).includes('id="'+dest.hash.slice(1)+'"'),link)
    }
    if(key==='free-ai'){
      assert.ok(html.includes('id="claude"'))
      const jobs=html.match(/<option value=/g).length
      assert.ok(jobs>0)
      for(const entry of html.split('<div data-job hidden>').slice(1)){
        assert.ok(entry.split('</p>')[0].includes('<a href="https://'),file)
      }
      assert.equal(html.match(/<div data-job hidden>/g).length,jobs)
      assert.equal(html.match(/<button data-copy>/g).length,jobs)
    }
    if(key==='video'){
      assert.ok(html.includes('class="reel"'))
      assert.ok(html.includes('type="range"'))
      assert.ok(html.includes('type="checkbox"'))
    }
    if(key==='practice'){
      assert.equal(html.match(/class="explainer"/g)?.length,5)
      const directory = html.split('id="activities">')[1].split('</section>')[0]
      assert.equal(directory.match(/#exercise"/g).length,Object.keys(labs).length)
      for(const id of Object.keys(labs)) {
        const destination = route(lang,id)+'#exercise'
        assert.ok(directory.includes(destination),destination)
      }
      assert.ok(html.includes('id="quiz"'))
      assert.ok(html.includes('data-undo hidden'))
      assert.ok(html.includes('class="handoff"'))
      assert.ok(html.includes(route(lang,'free-ai')+'#exercise'))
    }
    if(key==='home'||labs[key]){
      const kind=key==='home'?'deepseek-qwen':key
      assert.equal(html.match(/id="exercise"/g)?.length,1,file)
      assert.ok(html.includes('data-lab="'+kind+'"'),file)
      assert.ok(html.includes('class="response" role="status"'),file)
      assert.ok(!html.includes(url+'#exercise'),file)
    }
    if(key==='home') continue
    const doc = 'guide/'+lang+'/'+key+'.md'
    const md = clean(read(doc))
    assert.ok(md.startsWith('# '))
    if (key!=='practice') assert.ok(html.includes(md.split('\n')[0].slice(2)),doc)
    for(const [,link] of md.matchAll(/\]\(([^)]+)\)/g)){
      if(!link.startsWith('https://')) assert.ok(existsSync(resolve(dirname(doc),link.split('#')[0])),doc+' '+link)
    }
  }
}
for (const [,id,fragment] of offline.matchAll(/href="#([\w-]+)(?:\/([\w-]+))?"/g)) {
  const page = offline.split('<template id="'+id+'">')[1]?.split('</template>')[0]
  assert.ok(page,id)
  if(fragment) assert.ok(page.includes('id="'+fragment+'"'),fragment)
}
assert.equal(titles.size,2*keys.length)
assert.equal(descriptions.size,titles.size)
assert.equal(map.match(/<loc>/g).length,titles.size)
assert.ok(!/<(?:script [^>]*src=|link )/.test(offline))
assert.deepEqual(exercise.ru.map(x=>x[8]),exercise.en.map(x=>x[8]))
console.log(titles.size, 'pages, both languages, offline links and sitemap OK')
