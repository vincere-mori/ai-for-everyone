const sharp = require('sharp')
const { readFileSync } = require('node:fs')

for (const lang of ['ru','en']) {
  const svg = readFileSync('docs/media/cover-'+lang+'.svg','utf8').replace(/<style>[\s\S]*?<\/style>/,'')
  sharp(Buffer.from(svg)).png().toFile('docs/media/'+lang+'.png')
}
