const [ink,accent,paper]=['#262923','#a1361e','#f7f5ef']
function sheet(index){
return `<g transform="translate(${[0,3,6][index]} ${[0,3,6][index]})"><path d="M0 11L23 0L23 21L0 32Z" fill="${paper}" stroke="${accent}" stroke-width="2"/><path d="M5 13L18 7M5 17L18 11M5 21L12 17" stroke="${accent}" stroke-width="1.5"/></g>`}
const glyph=[
`<g transform="rotate(-7 35 30)">
<path fill="#df8e79" d="M14 6H55q7 0 7 7v23q0 7-7 7H35L19 54l2-11h-7q-8 0-8-7V13q0-7 8-7Z"/>
<path d="M15 17h34m-34 9h17" fill="none"/>
<path class="words" d="M15 34h19" fill="none"/>
<path class="caret" opacity="0" d="M38 30v8"/>
</g>`,
`<g transform="rotate(7 35 29)">
<path d="M34 11q12-5 31-4v41q-18-2-31 4-10-6-30-4V7q19-1 30 4Z" fill="#829fbc"/>
<path d="M34 9Q23 3 7 5v39q14-1 27 5 14-7 28-5V5Q44 3 34 9Z" fill="#fff9e9"/>
<path d="M34 9v40m-22-36 16 3m-16 4 16 3m-16 4 10 2m18-14 16-3m-16 10 16-3m-16 10 12-2" stroke-width="1.35"/>
<path d="M43 33l7-2v21l-3-3-4 5Z" stroke-width="1.5" fill="#b34228"/>
<g class="leaf"><path d="M34 9Q47 0 61 4v38q-14 0-27 7Z" fill="#f6edd5"/><path d="M40 15l15-4m-15 11 15-4m-15 11 10-3" stroke-width="1.3"/></g></g>`,
`<g transform="rotate(-8 35 29)">
<rect x="6" y="15" width="57" height="35" rx="1.5" fill="#d49b43"/>
<path class="inside" transform="scale(1 0)" d="M6 15l29-19 28 19" fill="#e2ae56"/>
<g class="note"><path d="M13 43V16h43v27Z" fill="#fff8e0"/>
<path d="M18 22h31m-31 5h24m-24 5h15" stroke-width="1.35"/></g>
<path d="M6 15l29 20 28-20v35H6Z" fill="#f1c85e"/>
<path d="M6 50l24-19 5 4 5-4 23 19" fill="#f3d37a"/>
<path class="lid" d="M6 15l29 20 28-20Z" fill="#f9dc94"/></g>`,
`<g transform="rotate(-7 34 27)"><path d="M9 8h38v44H9Z" fill="#fff9e9"/>
<path d="M16 17h24m-24 7h15m-15 7h24m-24 7h16m-16 7h11" stroke-width="1.25"/>
<path d="M16 31h24" stroke="#b7442d" stroke-width="2.5"/></g>
<g class="lens"><path d="M42 36L55 52Q62 51 62 47L47 32Z" fill="#869775"/><circle cx="32" cy="22" r="18" fill="none" stroke-width="5" stroke="#afc19d"/><circle cx="32" cy="22" r="20.5" fill="none"/>
<circle cx="32" cy="22" r="14.5" fill="#f6fff2" fill-opacity=".28"/><path d="M25 16Q28 12 33 12" stroke="white" stroke-width="3" fill="none"/>
<path d="M51 39l-4 4"/></g>`
]
export const motion=`
@media(prefers-reduced-motion:no-preference){
  @keyframes typeNote{0%,13%{stroke-dashoffset:19}40%,53%{stroke-dashoffset:11}90%,100%{stroke-dashoffset:0}}
  @keyframes editMark{0%,60%{opacity:0}64%,84%{opacity:1}100%{opacity:0}}
  .caret{opacity:0}
  .words{stroke-dasharray:19 19}
  .task:is(:hover,:focus-visible) .words{animation:typeNote .78s ease-out}
  .task:is(:hover,:focus-visible) .caret{animation:editMark 1.22s}
  .leaf{transform-origin:34px 20px;transition:transform .58s cubic-bezier(.45,.1,.27,.94)}
  .task:is(:hover,:focus-visible) .leaf{transform:perspective(105px) rotateY(-164deg)}
  .lid,.inside{transform-origin:34px 15px}
  .inside{transform:scaleY(0);transition:transform .14s ease-in .27s}
  .lid{transition:transform .15s ease-out .41s}
  .note{transition:transform .27s ease-in}
  .task:is(:hover,:focus-visible) .lid{transform:scaleY(0);transition:transform .13s ease-in}
  .task:is(:hover,:focus-visible) .inside{transform:scaleY(1);transition:transform .17s ease-out .13s}
  .task:is(:hover,:focus-visible) .note{transform:translateY(-15px);transition:transform .31s .26s}
  .lens{transition:transform .44s ease-in-out}
  .task:is(:hover,:focus-visible) .lens{transform:translate(-6px,9px)}
}
@media(prefers-reduced-motion:reduce){.caret,.inside{display:none}}
`
const sheets=[0,1,2].map(sheet).join('')
export const mark=`<svg xmlns="http://www.w3.org/2000/svg" width="36" height="44" viewBox="-1 -2 34 44" aria-hidden="true">${sheets}</svg>`
export const picture = i => `<svg aria-hidden="true" width="72" height="58" viewBox="0 0 72 58" fill="${ink}" stroke="${ink}" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round">${glyph[i]}</svg>`

export const tasks = [
  ['first-chat','Открыть чат впервые','Договариваемся о кино','Start a chat','Plan a night at the movies'],
  ['documents','Понять сложный текст','Разбираем правила мастерской','Make sense of a document','Read a pickup policy'],
  ['daily','Написать сообщение','Переносим встречу с мастером','Write a message','Reschedule an appointment'],
  ['fact-check','Проверить ответ','Успеем ли в музей?','Check an answer','Check the last admission time']
]
export function cover(ru,count) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" class="cover">
  <style>${motion}</style>
  <rect width="1200" height="630" fill="${paper}"/>
  <g font-family="Arial, sans-serif" fill="${ink}">
  <g transform="translate(61 37)">${sheets}</g>
  <text x="115" y="64" font-size="23">${ru?'Бесплатный справочник':'Free beginner’s guide'}</text>
  <text x="1136" y="64" text-anchor="end" font-size="22">${count} ${ru?'глав и тренажёр':'chapters and practice exercises'}</text>
  <path d="M60 98H1140M60 286H1140" stroke="${ink}" stroke-width="1.5"/>
  <text x="53" y="229" font-family="Times New Roman, serif" font-size="${ru?104:116}" letter-spacing="-3">${ru?'Нейросети':'AI'} <tspan fill="${accent}" font-style="italic">${ru?'на практике':'in Practice'}</tspan></text>
  ${tasks.map((task,i)=>`<g transform="translate(${60+(i%2)*560} ${314+Math.floor(i/2)*139})">
  <g transform="translate(7 27) scale(1.22)" stroke="${ink}" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.9">${glyph[i]}</g>
  <text x="122" y="74" font-size="35" font-family="Times New Roman, serif" letter-spacing="-.65">${task[ru?1:3]}</text>
  <path d="M0 123H520" stroke="#bcbab2"/></g>`).join('')}
  </g></svg>`
}
