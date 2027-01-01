const sharp = require('sharp')
const { readFileSync } = require('node:fs')

for (const lang of ['ru','en']) {
  const svg = readFileSync('docs/media/cover-'+lang+'.svg','utf8').replace(/<style>[\s\S]*?<\/style>/,'')
  sharp(Buffer.from(svg)).resize(1200,630,{fit:'contain',background:'#f7f5ef'}).png().toFile('docs/media/'+lang+'.png')
}
