const hits = [14, 18, 22.5, 27, 33, 37, 47, 52, 58, 62, 67, 72]
const duration = 4600

// один такт задаёт удар литеры, отпечаток и шаг каретки
function movement(text, keys) {
  let feed = '', strikes = '', buttons = ''
  hits.forEach((t,i)=>{
    const dx = 90 - 15*i
    feed += `${t}%{transform:translateX(${dx}px)}${t+1.7}%{transform:translateX(${dx-15}px)}`
    if(text[i]===' ') return
    strikes += `${t-1.7}%,${t+1.6}%{transform:scaleY(.05)}${t}%{transform:scaleY(1)}`
  })
  for(const key of new Set(keys)) {
    const down = hits.map((t,i)=>keys[i]===key?
      `${t-2}%,${t+1.6}%{transform:translateY(0)}${t-.45}%{transform:translateY(4px)}`:'').join('')
    buttons += `@keyframes tap${key}{${down}}.ribbon .cap${key}{animation:tap${key} ${duration}ms}`
  }
  return `<style>
@media screen and (prefers-reduced-motion:no-preference){
  @keyframes carriage{
    0%,3%{transform:translateX(0)}
    12%{transform:translateX(90px)}
    ${feed}
    79%{transform:translateX(-90px)}
    90%{transform:translateX(3px)}
    93%,100%{transform:translateX(0)}
  }
  @keyframes newLine{0%,78%{transform:translateY(27px)}85%,100%{transform:translateY(0)}}
  @keyframes printInk{from{opacity:0}to{opacity:1}}
  @keyframes strike{${strikes}}
  @keyframes handle{0%,76%,91%,100%{transform:rotate(0deg)}80%,86%{transform:rotate(12deg)}}
  .ribbon .truck{animation:carriage ${duration}ms cubic-bezier(.35,.03,.22,1)}
  .ribbon .sheet-feed{animation:newLine ${duration}ms}
  .ribbon .type-arm{animation:strike ${duration}ms linear}
  .ribbon .return-arm{animation:handle ${duration}ms;transform-origin:-126px 112px}
  .ribbon .imprint{animation-name:printInk;animation-duration:18ms;animation-fill-mode:backwards}
  ${buttons}
}</style>`
}

function keyboard(){
  return [10,10,9].map((n,row)=>Array.from({length:n},(_,i)=>{
    const x=(i-(n-1)/2)*(23.9+row*1.2)+[0,2,-3][row]
    const y=[201,220,241][row]
    const special=row===2&&i===0
    return `<g transform="translate(${x.toFixed(1)} ${y})">
<path d="M-10 0v5q1 8 10 8t10-8V0" fill="#242822"/>
<g class="cap${row*10+i}"><ellipse rx="10.3" ry="7.6" fill="${special?'#d85433':'#f9e9ca'}"/><path d="M-3 .5h${i%3+3}" stroke-width="1.6"/></g></g>`
  }).join('')).join('')
}

export function typewriter(ru, position=''){
  const line=ru?'Жду в 18:40!':'Meet 6:40 pm'
  const keys=ru?[18,17,6,30,12,30,0,7,6,3,9,0]:[26,2,2,4,30,5,9,3,9,30,9,26]
  const letters=[...line].map((c,i)=>c===' '?'':`<tspan class="imprint" x="${i*15-90}" style="animation-delay:${Math.round(hits[i]*duration/100)}ms">${c}</tspan>`).join('')
  const fan=Array.from({length:27},(_,i)=>`<path transform="rotate(${(i-13)*5} 0 115)" d="M0 170v13"/>`).join('')
  return `<svg class="ribbon" ${position} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 316" aria-hidden="true">
${movement(line,keys)}
<g transform="translate(270 2) rotate(-3 0 154)" stroke="#2b2923" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round" fill="#292922">
<path d="M-175 287Q-85 276 150 280Q210 284 171 291Q53 301-134 296Q-196 294-175 287" fill="#d8cdb8" stroke="none"/>
<path d="M-147 270v14q0 6 6 6h24v-20m234 0v20h24q6 0 6-6v-14"/>
<path d="M-132 174v-64h264v64" fill="#893323"/>
<path d="M-166 135h332v10h-332Z" fill="#bdbaa8"/>
<g class="truck">
  <path d="M-144 115h288v17h-288Z" fill="#928e7b"/>
  <rect x="-133" y="91" width="266" height="38" rx="12"/>
  <svg x="-126" width="252" height="111" viewBox="-126 0 252 111" overflow="hidden"><g class="sheet-feed">
    <path d="M-115 111Q-112 34-122 10Q-72 6 111 11Q119 40 115 111Z" fill="#fffbec"/>
    <path d="M-109 21q29-2 60-1m-58 4 29-1" stroke="#efe6cd" stroke-width="2.5"/>
    <g font-family="'Courier New',monospace" font-weight="bold" font-size="25" stroke="none">
      <text x="-90" y="43">${ru?'Кино в 19:00':'Film 7:00 pm'}</text>
      <text y="77" fill="#a1361e">${letters}</text>
    </g>
  </g></svg>
  <path d="M-115 110h230v11h-230Z" fill="#f9eed6"/>
  <path d="M-138 99h-14v23h14zm276 0h14v23h-14z" fill="#c1c0ad"/>
  <path d="M-143 97h-12q-6 1-6 14t6 13h12q-5-13 0-27Zm286 0h12q6 1 6 14t-6 13h-12q5-13 0-27Z"/>
  <path stroke="#b8aa94" stroke-width="2.5" d="M-156 103v12m311-12v13"/>
  <g class="return-arm">
    <path d="M-121 116V87l-38-7 1-6 42 6q7 2 7 10v26Z" fill="#b9bfba"/>
    <path d="M-149 68l-19-4q-7-1-6 6l1 10 24 4Z" fill="#e15331"/>
  </g>
  <path d="M-133 111h266" stroke-width="4"/>
  <path d="M-99 107h12v10h-12zm185 0h12v10H86Z" fill="#b6c3bf"/>
</g>
<path d="M-165 263l23-112q1-14 18-14h248q16 0 18 14l23 112v10q-1 8-12 9h-306q-10-1-12-9Z" fill="#8e3425"/>
<path d="M-163 253l23-108q2-13 17-13h246q15 0 17 13l23 108q3 14-12 15h-302q-15-1-12-15Z" fill="#df5534"/>
<path d="M-153 248l21-99q2-8 10-8h71M-145 260h43" stroke="#ff9c6a" stroke-width="3" fill="none"/>
<path d="M-134 258l13-66q1-6 7-6h228q6 0 7 6l13 66Z"/>
<path d="M-85 139Q-69 176-44 190h88q30-13 41-51Z" fill="#9f3929"/>
<path d="M-81 129Q-52 197 0 196Q52 197 81 129Z"/>
<g stroke="#dbcaad" stroke-width="2.8">${fan}</g>
<path d="M-62 141q21 45 62 45t62-45" fill="none" stroke="#141910" stroke-width="5"/>
<path d="M-19 141h38l-7-31h-24Z" fill="#afbaaf"/>
<path d="M-4 113h8v22h-8Z"/>
<g transform="translate(0 155)"><g class="type-arm" transform="scale(1 .05)"><path d="M0 0v-54" stroke-width="5"/><rect x="-6" y="-62" width="12" height="15" rx="1" fill="#575a4f"/></g></g>
<path d="M-115 152h23m-26 8h24m-26 8h26" stroke-width="3.7"/>
<rect x="81" y="150" width="37" height="18" rx="4" fill="#f4d17e"/>
<path d="M88 158h7m5 0h10" stroke-width="2.3"/>
<g stroke-width="2.6">${keyboard()}</g>
<path d="M-69 274l3-17h132l3 17Z"/>
<g class="cap30"><rect x="-65" y="254" width="130" height="14" rx="5" fill="#f9e9ca"/><path d="M-58 263H51" stroke="#dfcea8" stroke-width="1.8"/></g>
</g></svg>`
}
