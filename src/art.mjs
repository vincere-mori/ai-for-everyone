const [ink,accent,paper]=['#262923','#a1361e','#f7f5ef']
function sheet(index){
return `<g transform="translate(${[0,3,6][index]} ${[0,3,6][index]})"><path d="M0 11L23 0L23 21L0 32Z" fill="${paper}" stroke="${accent}" stroke-width="2"/><path d="M5 13L18 7M5 17L18 11M5 21L12 17" stroke="${accent}" stroke-width="1.5"/></g>`}
const glyph=[
`<g transform="rotate(-9 35 30)"><rect x="6" y="7" width="56" height="37" rx="8" fill="#df8e79"/><path d="M19 42v13l17-13" fill="#df8e79"/><path d="M15 19h37m-37 9h23"/><path d="M15 32h18" opacity=".5"/></g>
<path class="cursor" d="M47 24l22 14-12 2-4 11Z" fill="#faf9f4"/>`,
`<g transform="rotate(9 35 28)"><path fill="#94adc1" d="M12 8H60V49H12Z"/><path d="M20 8v41"/><path d="M29 17h22v13H29Z" fill="#ffffef"/><path d="M33 21h10m-10 4h15"/><path class="ribbon" fill="#b34228" d="M41 39h8v15l-4-4-4 4Z"/></g>`,
`<g transform="rotate(-9 35 30)"><path d="M5 12h58v37H5Z" fill="#f1c85e"/><path d="M5 49l27-24h5l26 24" fill="#f5d481"/><path class="flap" d="M5 12l29 23 29-23" fill="#f8dc91"/><path d="M9 44l13-11m-9 12l8-7" stroke-width="1"/></g>`,
`<g class="lens" transform="rotate(-9 35 30)"><path d="M42 36L55 52Q62 51 62 47L47 32Z" fill="#869775"/><circle cx="32" cy="22" r="19" fill="#afc19d"/><circle cx="32" cy="22" r="14" fill="#fffdf3"/><path d="M24 20Q27 13 33 14" fill="none"/><path d="M51 39l-4 4"/></g>`
]

export const motion = `
@keyframes tap {0%{transform:translate(6px,4px)}55%{transform:translate(-8px,-8px) scale(.96)}75%{transform:translate(-8px,-8px) scale(1.02)}}
@keyframes slip {45%{transform:translateY(-8px)}72%{transform:translateY(2px)}}
@keyframes openLetter {46%,62%{transform:scaleY(-.76);fill:#d69e35}}
@keyframes inspect {35%{transform:translate(-9px,2px) rotate(-14deg)}70%{transform:translate(9px,-3px) rotate(-5deg)}}
@media(prefers-reduced-motion:no-preference){
 .flap{transform-origin:34px 12px}
 .cursor{transform-origin:47px 24px}
 .lens{transform-origin:35px 30px;transform:rotate(-9deg)}
 .task:is(:hover,:focus-visible) .cursor,.cover .cursor{animation:tap .69s ease-in-out}
 .task:is(:hover,:focus-visible) .ribbon,.cover .ribbon{animation:slip .63s ease-in-out}
 .task:is(:hover,:focus-visible) .flap,.cover .flap{animation:openLetter .9s ease-in-out}
 .task:is(:hover,:focus-visible) .lens,.cover .lens{animation:inspect .96s ease-in-out}
 .cover .cursor{animation-delay:.2s}
 .cover .ribbon{animation-delay:.75s}
 .cover .flap{animation-delay:1.22s}
 .cover .lens{animation-delay:1.91s}
}`
const sheets=[0,1,2].map(sheet).join('')
export const mark=`<svg xmlns="http://www.w3.org/2000/svg" width="36" height="44" viewBox="-1 -2 34 44" aria-hidden="true">${sheets}</svg>`
export const picture = i => `<svg aria-hidden="true" width="72" height="58" viewBox="0 0 72 58" fill="${ink}" stroke="${ink}" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round">${glyph[i]}</svg>`

export const tasks = [
  ['first-chat','Открыть чат впервые','На телефоне или компьютере','Start a chat','On your phone or computer'],
  ['documents','Понять сложный текст','Разбираем правила мастерской','Make sense of a document','Read a pickup policy'],
  ['daily','Написать сообщение','Переносим встречу с мастером','Write a message','Reschedule an appointment'],
  ['fact-check','Проверить ответ','Ищем первоисточник','Check an answer','Trace a claim to its source']
]
export function cover(ru) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" class="cover">
  <style>${motion}</style>
  <rect width="1200" height="630" fill="${paper}"/>
  <g font-family="Arial, sans-serif" fill="${ink}">
  <g transform="translate(61 37)">${sheets}</g>
  <text x="115" y="64" font-size="23">${ru?'Бесплатный справочник':'Free beginner’s guide'}</text>
  <text x="1136" y="64" text-anchor="end" font-size="22">${ru?'14 глав и тренажёр':'14 chapters and practice exercises'}</text>
  <path d="M60 98H1140M60 286H1140" stroke="${ink}" stroke-width="1.5"/>
  <text x="53" y="229" font-family="Times New Roman, serif" font-size="${ru?104:116}" letter-spacing="-3">${ru?'Нейросети':'AI'} <tspan fill="${accent}" font-style="italic">${ru?'на практике':'in Practice'}</tspan></text>
  ${tasks.map((task,i)=>`<g transform="translate(${60+(i%2)*560} ${314+Math.floor(i/2)*139})">
  <g transform="translate(7 27) scale(1.22)" stroke="${ink}" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.9">${glyph[i]}</g>
  <text x="122" y="74" font-size="35" font-family="Times New Roman, serif" letter-spacing="-.65">${task[ru?1:3]}</text>
  <path d="M0 123H520" stroke="#bcbab2"/></g>`).join('')}
  </g></svg>`
}
