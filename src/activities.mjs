export const labs = {
  'first-chat':['Договориться о встрече','Set a meeting time'],
  documents:['Найти исключение в правилах','Find the exception in a policy'],
  daily:['Сократить письмо мастеру','Edit a message to a technician'],
  'fact-check':['Успеть в музей','Get to the museum on time'],
  'free-ai':['Подобрать чат под задачу','Pick a tool for a job'],
  chatgpt:['Отредактировать объявление с ChatGPT','Edit a notice with ChatGPT'],
  'deepseek-qwen':['Сравнить цены фотостудий','Compare studio prices'],
  prompt:['Составить объявление для соседей','Write a notice for neighbors'],
  fix:['Исправить маршрут прогулки','Fix a walking route'],
  study:['Проверить скидку','Check a discount'],
  media:['Разместить заголовок афиши','Fit a poster headline'],
  video:['Рассчитать стоимость дублей','Budget for retakes'],
  privacy:['Скрыть данные в накладной','Remove personal details'],
  agents:['Проверить работу агента','Supervise an agent'],
  'how-it-works':['Продолжить фразу','Continue a sentence']
}

const drawing = (w,h,content) => `<svg aria-hidden="true" viewBox="0 0 ${w} ${h}" fill="none" stroke="#292a24" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${content}</svg>`
const repeat = (n, render) => Array.from({length:n},(_,i)=>render(i)).join('')

function camera(){
  return drawing(480,300,`
  <path fill="#c9d4cc" stroke="none" d="M67 270C1 257 2 153 76 82S297 22 370 43c111 32 123 202-17 223Z"/>
  <path d="M28 269h411M107 277h91m93 0h58" stroke-width="1.5"/>
  <path d="M352 185l-25 84h89l-30-84" fill="#9aaea5"/>
  <g transform="rotate(9 363 153)">
   <path d="M292 56H434V225H292Z" fill="#fffef2"/>
   <path d="M303 67H423V191H303Z" fill="#f2c974"/>
   <path d="M304 179l52-63 22 25 16-21 28 35v35H304" fill="#909e87"/>
   <circle cx="388" cy="99" r="13" fill="#cb5335"/>
   <path d="M318 78h22m-22 6h14M395 209h14M345 49h44v14h-44Z" fill="#ede0b9"/>
  </g>
  <path stroke-width="7" d="M101 122C10 122 20 253 68 258C135 268 311 306 309 179"/>
  <path stroke="#f0bc77" stroke-width="2" stroke-dasharray="4 7" d="M101 122C10 122 20 253 68 258C135 268 311 306 309 179"/>
  <g transform="rotate(-7 188 167)">
   <rect x="112" y="73" width="44" height="29" rx="5" fill="#9baea8"/>
   <path d="M118 80v10m7-10v10m7-10v10m7-10v10m7-10v10" stroke-width="1.5"/>
   <path d="M168 99l16-42h66l22 42" fill="#eee9d8"/>
   <path d="M191 69h51l5 15h-62Z" fill="#313e3c"/>
   <rect x="277" y="79" width="34" height="22" rx="4" fill="#c64e2e"/>
   <rect x="74" y="92" width="258" height="151" rx="17" fill="#859fbb"/>
   <rect x="67" y="91" width="255" height="145" rx="15" fill="#f9efd8"/>
   <path d="M67 127h255v88H67Z" fill="#cc5637"/>
   <rect x="80" y="100" width="40" height="18" rx="4" fill="#424a42"/>
   <path d="M87 114l12-10m1 11 12-10" stroke="#f8eedb"/>
   <rect x="83" y="135" width="44" height="72" rx="8" fill="#e58a64"/>
   ${repeat(7,i=>`<path d="M91 ${145+i*8}h26" stroke-width="1.5"/>`)}
   <circle cx="282" cy="111" r="8" fill="#edc66e"/>
   <path d="M285 145h22m-22 7h13"/>
   <circle cx="213" cy="172" r="65" fill="#303c3b"/>
   <circle cx="206" cy="169" r="63" fill="#e8dfc7"/>
   <g class="focus-ring">
    ${repeat(48,i=>`<path transform="rotate(${i*7.5} 206 169)" d="M206 111v${i%4?4:9}" stroke-width="1.7"/>`)}
    <path d="M199 110h14l-7 9Z" fill="#c5422b"/>
   </g>
   <circle cx="206" cy="169" r="47" fill="#465c66"/>
   <circle cx="206" cy="169" r="37" fill="#93adbe"/>
   <circle class="iris" cx="206" cy="169" r="25" fill="#233c43"/>
   <path d="M182 160q7-16 20-16" stroke="#fff9df" stroke-width="6"/>
   <circle cx="214" cy="180" r="5" stroke="none" fill="#fff8db"/>
  </g>
  <path d="M25 269h57m356 0h16" stroke-width="1.3"/>`)
}

function slider(label,min,max,value,step){
  return `<label class="scale"><span>${label}</span><strong data-value></strong><input type="range" min="${min}" max="${max}" value="${value}" step="${step}"></label>`
}
const actions=(items,kind='pick')=>`<div class="options">${items.map((s,i)=>`<button type="button" data-${kind}="${i}">${s}</button>`).join('')}</div>`
const bars=labels=>labels.map(s=>`<div class="bar"><span>${s}</span><div><i></i></div><b></b></div>`).join('')
const result='<p class="response" role="status"></p>'
export function studio(t,href,home){
  const label=t('Где дешевле снимать?','Which studio costs less?')
  return `<section class="lab studio ${home?'feature':''}" id="exercise" data-lab="deepseek-qwen" hidden>
${home?camera():''}
  <div><h2>${label}</h2>
  <p>${t('Чат советует студию А. Там берут 900 рублей в час и ещё 300 за свет на всю съёмку. В студии Б час со светом стоит 1100 рублей. Когда цены сравняются?','The chatbot suggests Studio A at $90 an hour plus $30 for lights per booking. Studio B charges $110 an hour with lighting. When do the two prices match?')}</p>
  ${slider(t('Длительность съёмки','Shoot length'),60,240,120,30)}
  ${bars([t('А','A'),t('Б','B')])}${result}
  <a href="${href('agents','exercise')}">${t('Проверить, как агент выберет студию на два часа','Check an agent’s choice for a two-hour shoot')}</a></div></section>`
}

const slip = drawing(104,96,`<g transform="rotate(-8 52 48)"><path d="M16 9h72v78l-6-5-6 5-6-5-6 5-6-5-6 5-6-5-6 5-6-5-6 5-6-5-6 5Z" fill="#fffbee"/><path d="M27 23h51M27 34h25m14 0h11M27 45h25m14 0h11M27 56h25m14 0h11M27 68h50" stroke-width="1.7"/><path d="M30 39h45" stroke="#dfb65a" opacity=".75" stroke-width="8"/></g>`)

function dial(){
  return drawing(150,150,`<circle cx="75" cy="75" r="68" fill="#d58269"/><circle cx="75" cy="75" r="60" fill="#fffbec"/>
  ${repeat(60,i=>`<path transform="rotate(${6*i} 75 75)" stroke-width="${i%5?1:2.5}" d="M75 20v${i%5?3:8}"/>`)}
  <path class="hour" d="M75 75V44" stroke-width="6"/><path class="minute" d="M75 82V31" stroke="#a1361e" stroke-width="3.5"/><circle cx="75" cy="75" r="4" fill="#27291f"/>`)
}

function agentDrawing(t){
  const folder=`<path d="M4 17V7h22l6 7h24v33H4Z" fill="#deb04c"/><path d="M10 31V6h35v28" fill="#fefbeb"/><path d="M17 12h19m-19 5h12"/><path class="folder-edge" d="M4 47L0 21h51l5 26Z" fill="#f4d177"/>`
  const plan=`<path d="M11 4h37v46H11Z" fill="#a3bbd1"/><path d="M20 1h18v9H20Z" fill="#f6edda"/><path class="write-plan" d="M19 18h4m5 0h12m-21 9h4m5 0h12m-21 9h4m5 0h9"/>`
  const bill=`<g transform="rotate(-8 30 28)"><path d="M9 4h41v43l-5-4-5 4-5-4-5 4-5-4-5 4-5-4-6 4Z" fill="#faf7e9"/><path d="M17 13h25M17 21h12m6 0h7M17 30h25"/><ellipse class="audit" cx="39" cy="21" rx="11" ry="7" stroke="#b33723"/></g>`
  const letter=`<path d="M3 13l26-12 26 12v34H3Z" fill="#acbc9d"/><g class="draft-paper"><path d="M11 37V9h36v26" fill="#fff9e7"/><path d="M18 15h20m-20 6h13"/></g><path d="M3 47V13l26 18 26-18v34Z" fill="#a1b9a5"/><path d="M3 47l26-19 26 19" fill="#bdcba3"/>`
  const names=t(['Доступ','План','Расчёт','Письмо'],['Access','Plan','Cost','Draft'])
  return `<ol class="stages">${[folder,plan,bill,letter].map((s,i)=>`<li>${drawing(60,54,s)}${names[i]}</li>`).join('')}</ol>`
}

export function activity(key,t,href,prompt,chapterName){
  if(key==='deepseek-qwen')return studio(t,href,false)
  const lab=(title,lead,inside)=>`<section class="lab" data-lab="${key}" id="exercise" hidden>
  <h2>${title}</h2><p>${lead}</p>${inside}${result}</section>`
  const reset=`<button class="plain" data-restart>${t('Сначала','Start over')}</button>`
  const check=`<div class="tools"><button class="primary" data-check>${t('Проверить','Check')}</button>${reset}</div>`
  switch(key){
    case 'free-ai': {
      const jobs=[
        [t('Сократить объявление','Shorten a notice'),'chatgpt',t('Начни с <a href="https://alice.yandex.ru/" target="_blank" rel="noopener noreferrer">Алисы AI</a>. Попроси уместить объявление в две строчки и проверь время отключения воды.','Try <a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">ChatGPT</a> where available. Ask for a two-line sign for the door. Check when the water comes back on.'),
          t('Сократи до двух строк для двери подъезда. Во вторник с 10:00 до 13:00 в третьем подъезде отключат горячую воду. Холодная будет.','Write a two-line sign for the door. Building 3 will have no hot water on Tuesday from 10 am to 1 pm. Cold water will still be available.')],
        [t('Разобраться в расчёте','Understand a calculation'),'deepseek-qwen',t('В <a href="https://chat.deepseek.com/" target="_blank" rel="noopener noreferrer">DeepSeek</a> попроси расписать счёт по строчкам. Вынеси разовые расходы отдельно, так сразу увидишь, если свет посчитали дважды.','Ask <a href="https://chat.deepseek.com/" target="_blank" rel="noopener noreferrer">DeepSeek</a> to itemize the bill. Separating flat fees makes it easier to spot a second charge for lighting.'),
          t('В студии А час стоит 900 рублей и ещё 300 за свет на всю съёмку. В Б час со светом стоит 1100. Где дешевле на два часа? Покажи разовые расходы отдельно.','Studio A costs $90 an hour plus a flat $30 lighting fee. Studio B costs $110 an hour including lighting. Which costs less for two hours? Show flat fees separately.')],
        [t('Найти пункт в договоре','Find a clause in a contract'),'documents',t('Дай <a href="https://www.kimi.com/" target="_blank" rel="noopener noreferrer">Kimi</a> или Claude копию без личных данных. Попроси процитировать условия отмены, затем найди эту фразу в самом документе.','Give <a href="https://www.kimi.com/" target="_blank" rel="noopener noreferrer">Kimi</a> or Claude a copy with personal details removed. Ask for the cancellation clause verbatim and search the original for those words.'),
          t('Найди в приложенном договоре срок бесплатной отмены брони. Дай точную цитату и номер пункта. Если срока нет, скажи об этом.','Find the deadline for a free cancellation in the attached contract. Quote the exact words and clause number. Tell me if there is no deadline.')],
        [t('Проверить расписание','Check opening hours'),'fact-check',t('Начни с поиска в <a href="https://www.perplexity.ai/" target="_blank" rel="noopener noreferrer">Perplexity</a>. Попроси ссылку на страницу музея и найди на ней время последнего входа.','Ask <a href="https://www.perplexity.ai/" target="_blank" rel="noopener noreferrer">Perplexity</a> for the museum’s own hours page. Open it and look for the last admission time.'),
          t('До какого часа можно войти в [музей, город] в этот день [дата]? Во сколько закрывается касса? Дай ссылку на расписание самого музея.','What time is last admission to [museum, city] on [date]? When does the ticket office close? Link to the museum’s own schedule.')],
        [t('Расшифровать голосовое','Transcribe a voice note'),'media',t('В <a href="https://giga.chat/" target="_blank" rel="noopener noreferrer">ГигаЧат</a> можно отправить запись. Попроси сохранить оговорки и послушай ещё раз тот момент, где меняется время встречи.','<a href="https://giga.chat/" target="_blank" rel="noopener noreferrer">GigaChat</a> accepts audio. Ask for a verbatim transcript. Replay the part where your friend changes the meeting time.'),
          t('Расшифруй эту запись дословно, включая оговорки. Отдельно напиши, во сколько и где мы в итоге встречаемся.','Transcribe this recording word for word, including corrections. Then give me the final meeting time and place on a separate line.')],
        [t('Нарисовать афишу','Sketch a poster'),'media',t('В <a href="https://chat.qwen.ai/" target="_blank" rel="noopener noreferrer">Qwen</a> или ГигаЧате задай размер рисунка и оставь место под текст. Заголовок можно примерить в задании.','Try <a href="https://chat.qwen.ai/" target="_blank" rel="noopener noreferrer">Qwen</a> or GigaChat. Specify the aspect ratio and leave a gap for the title. Test the fit in the exercise.'),
          t('Нарисуй вертикальную афишу для обмена книгами. Вид сверху на стол. Внизу одна рука передаёт другой жёлтую книгу. Оставь верхнюю треть под заголовок. Без надписей.','Draw a portrait poster for a book swap. Overhead view of a table. In the lower part, one hand passes a yellow book to another. Leave the top third empty for a headline. No lettering.')],
        [t('Оживить фотографию','Animate a photo'),'video',t('В приложении <a href="https://alice.yandex.ru/videogen" target="_blank" rel="noopener noreferrer">Алиса AI</a> можно оживить фото. В Runway и PixVerse перед запуском посмотри, сколько будет стоить второй дубль.','Try <a href="https://alice.yandex.ru/videogen" target="_blank" rel="noopener noreferrer">Alice AI</a> for a photo. In Runway or PixVerse, check the cost of a second take before generating the first.'),
          t('Камера неподвижна. Жёлтая книга на фото медленно скользит слева направо и останавливается у края стола. Обложка закрыта.','Keep the camera still. The yellow book in the photo slides slowly from left to right and stops at the edge of the table. The cover stays shut.')],
        [t('Сравнить несколько сайтов','Compare websites for a report'),'agents',t('Если <a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">ChatGPT</a> доступен в твоей стране, укажи сайты и дату сравнения. Открой ссылку рядом с самой низкой ценой.','Give <a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">ChatGPT</a> deep research a list of sites and a cutoff date. Open the link beside the lowest price.'),
          t('Сравни цены фотостудий [ссылки] на два часа в субботу со светом. Рядом с каждой суммой поставь ссылку на прайс. Какие доплаты ещё надо уточнить?','Compare two hours of Saturday studio hire including lights at [links]. Put a source beside each price. Which fees should I ask about?')],
        [t('Исправить ошибку на сайте','Fix a website bug'),'agents',t('В <a href="https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan" target="_blank" rel="noopener noreferrer">Codex</a> опиши, как повторить ошибку. Попроси проверить исправление и показать изменения до публикации.','Tell <a href="https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan" target="_blank" rel="noopener noreferrer">Codex</a> how to reproduce the bug. Ask it to test the fix and show you the changes before publishing.'),
          t('На телефоне кнопка бронирования закрывает цену. Найди причину, исправь и проверь при ширине экрана 360 пикселей. Покажи изменения. Пока ничего не публикуй.','On my phone the booking button hides the price. Find the cause, fix it and test at 360 pixels wide. Show the changes. Leave publishing to me.')],
        [t('Собрать слайды из файлов','Make slides from documents'),'agents',t('В <a href="https://www.kimi.com/" target="_blank" rel="noopener noreferrer">Kimi</a> укажи, для кого делаешь слайды. Сверь цифры с файлами, особенно на сводном слайде.','Tell <a href="https://www.kimi.com/" target="_blank" rel="noopener noreferrer">Kimi</a> who will see the slides. Compare the totals on the summary slide with the files.'),
          t('Подготовь для команды три слайда по приложенным прайсам. По одному на студию, на последнем сравни цены за два часа со светом. Подпиши источники.','Make three slides for my team from the attached price lists. One per studio, then a comparison for two hours with lights. Name the sources.')],
        [t('Сверить счета в папке','Check a folder of invoices'),'agents',t('В платном <a href="https://support.claude.com/en/articles/13345190-get-started-with-cowork" target="_blank" rel="noopener noreferrer">Claude Cowork</a> можно сверить сразу несколько файлов. Для начала дай ему папку с копиями.','On a paid plan, <a href="https://support.claude.com/en/articles/13345190-get-started-with-cowork" target="_blank" rel="noopener noreferrer">Claude Cowork</a> can work through several invoices. Give it a folder of copies.'),
          t('Составь таблицу по этим счетам. Для каждого укажи файл, номер счёта, дату и сумму. Отметь совпадающие номера. Исходные файлы оставь как есть.','Make a table of these invoices with filename, invoice number, date and amount. Flag repeated numbers. Leave the source files unchanged.')],
        [t('Собрать корзину к ужину','Fill a grocery cart'),'agents',t('Режим «Действуй!» в <a href="https://alice.yandex.ru/support/ru/assistant/chat/agent-act" target="_blank" rel="noopener noreferrer">Алисе AI</a> доступен в России с опцией Алиса Плюс. До заказа проверь вес упаковок.','In Russia, Alice Plus includes the “Действуй!” mode in <a href="https://alice.yandex.ru/support/ru/assistant/chat/agent-act" target="_blank" rel="noopener noreferrer">Alice AI</a>. Check package sizes before ordering.'),
          t('Собери корзину для ризотто с грибами на четверых до 1500 рублей. Рис и масло есть. Покажи состав и сумму с доставкой. Заказ оставь мне.','Fill a cart for mushroom risotto for four, under 1,500 rubles. I already have rice and butter. Show the items and total including delivery. Leave checkout to me.')]
      ]
      return lab(t('Что хочешь сделать?','What are you working on?'),
        t('Выбери задачу. По ссылке откроется сервис или инструкция к нему. Пример можно скопировать и изменить.','Choose a task. Follow the link to the tool or its instructions, then adapt the example.'),
        `<select aria-label="${t('Задача','Task')}">${jobs.map(([label],i)=>`<option value="${i}">${label}</option>`).join('')}</select>
        <div aria-live="polite">${jobs.map(([,page,text,example])=>`<div data-job hidden><p>${text}</p>${prompt(example)}<a class="plain" href="${href(page)}">${chapterName(page)}</a></div>`).join('')}</div>`)
    }
    case 'prompt':return lab(t('Что написать на двери?','What goes on the door?'),
      t('Добавляй подробности к просьбе «Напиши объявление о ремонте». Посмотри, как меняется пример на листке.','Start with “Write a repair notice.” Add details to see what changes on the sample notice.'),
      `<div class="brief">${t([
        'В среду с 10:00 до 13:00 в первом подъезде красят перила.',
        'Попроси соседей не трогать перила.',
        'Две строки для двери. Начни с просьбы.'
      ],[
        'The east stairwell handrails will be painted on Wednesday from 10 am to 1 pm.',
        'Ask neighbors to keep their hands off the rails.',
        'Two lines for the door. Start with the request.'
      ]).map(line=>`<label><input type="checkbox"><span>${line}</span></label>`).join('')}</div>
      <div class="notice-sheet"><strong></strong><span></span></div>
      <div class="tools"><button class="plain" data-brief-copy>${t('Скопировать запрос','Copy prompt')}</button>${reset}</div>`)
    case 'fix':return lab(t('До парка всё подходит','Keep the walk to the park'),
      t('На всю прогулку есть час. Чат предлагает идти до парка 25 минут, а потом ехать на машине. Выбери уточнение и проверь, что получится в этом примере.','You have one hour. The chat suggests walking 25 minutes to the park, then driving. Try a follow-up and see the sample route it produces.'),
      `<div class="journey">
        <div class="walk-scale"><span>0</span><span>${t('Парк','Park')}</span><span>${t('60 мин','60 min')}</span></div>
        <div class="walk-line"><i></i><b></b></div>
        <p></p>
      </div>
      ${actions(t(['Дальше тоже пешком.','Придумай прогулку покороче.','Оставь путь до парка. Дальше пешком, ещё не больше 35 минут.'],
        ['Keep walking after the park.','Make it a shorter walk.','Keep the walk to the park. Then walk for at most 35 more minutes.']),'route')}${reset}`)
    case 'video':return lab(t('На сколько дублей хватит 625 кредитов?','How many takes fit in 625 credits?'),
      t('Каждый кадр на ленте стоит 60 кредитов. Это пять секунд видео в Runway Gen-4.5. Что изменится, если удвоить длину дубля?','Each frame here stands for five seconds of Runway Gen-4.5 video at 60 credits. What happens when you double the length of each take?'),
      `<div class="reel" aria-hidden="true">${repeat(10,i=>drawing(54,50,`<path d="M0 38H54" stroke-width=".9"/><g transform="translate(${3+2.8*i} 11) rotate(${-9+i} 10 12)"><rect width="20" height="25" rx="1" fill="#f3c45c"/><path d="M4 1v23m4-17h8m-8 4h5" stroke-width="1.2"/></g>`))}</div>
      ${slider(t('Число дублей','Number of takes'),1,12,3,1)}
      <label class="double-time"><input type="checkbox">${t('По 10 секунд вместо 5','10 seconds each instead of 5')}</label>`)
    case 'first-chat':return lab(t('Во сколько у касс?','When should we meet?'),
      t('Сеанс перенесли на 19:30. Перед началом хочешь оставить четверть часа. Передвинь ползунок и сверь время с ответом чата.','The film now starts at 7:30 pm. Set aside a quarter of an hour before the show and compare the message with your chatbot’s reply.'),
      `<div class="ticket">${dial()}<div><span>${t('Встреча у касс','Meet at the counter')}</span><strong></strong></div></div>${slider(t('До начала фильма','Before showtime'),0,60,20,5)}`)
    case 'documents':return lab(t('В какую пятницу заказ не выдадут?','When can’t you pick up an order?'),
      t('Чат обещает, что в пятницу в 18:30 заказ выдадут всегда. Нажми на строчку, которую он пропустил.','The chatbot promises pickup every Friday at 6:30 pm. Select the line it missed.'),
      `<div class="excerpt">${slip}${actions(t(['Выдача по будням с 12:00 до 19:00.','В последний рабочий день месяца выдачи нет.','Назовите номер заказа.'],['Pickup on weekdays from noon to 7 pm.','No pickup on the last business day of the month.','Give us your order number.']))}</div>`)
    case 'daily':return lab(t('Что вычеркнуть?','What would you cut?'),
      t('Перенеси встречу без объяснения причин. Сохрани оба варианта времени. Нажимай на фразы, чтобы вычеркнуть или вернуть их.','Reschedule without explaining why. Keep both time slots. Select phrases to strike them out or bring them back.'),
      actions(t(['Здравствуйте!','Сегодня в 16:00 не получится.','У меня сломалась машина.','Вам удобно завтра после 18:00','или в субботу утром?'],['Hi!','I can’t make it today at 4 pm.','My car broke down.','Would tomorrow after 6 pm','or Saturday morning work?']),'phrase')+check)
    case 'fact-check':return lab(t('Успеешь на выставку?','Can you still see the show?'),
      t('Чат советует приехать к 19:30. Касса закрывается в 18:45, вход в 19:00, а сам музей в 20:00. Попробуй приехать в 18:50 с билетом и без него.','The chat suggests arriving at 7:30 pm. Try 6:50 pm with and without a ticket. Ticket sales end at 6:45 pm, admission ends at 7 and the museum closes at 8.'),
      `<div class="timeline"><div></div><i></i><span>${t('18:00','6 pm')}</span><span>${t('19:00','7 pm')}</span><span>${t('20:00','8 pm')}</span></div>
      ${slider(t('Приеду в','Arrival'),1080,1200,1170,5)}
      <label class="with-ticket"><input type="checkbox">${t('Билет уже куплен','I have a ticket')}</label>`)
    case 'study':return lab(t('Верни прежнюю цену','Restore the original price'),
      t('После скидки 20% куртка за 2000 рублей стоит 1600. На сколько процентов нужно поднять цену, чтобы вернуть её к 2000?','After 20% off, a $200 jacket costs $160. How much do you need to raise the price to get back to $200?'),
      slider(t('Наценка','Markup'),0,50,20,1)+bars(t(['Было','Со скидкой','Теперь'],['Original','On sale','Now'])))
    case 'media':return lab(t('Поместится ли заголовок?','Will the headline fit?'),
      t('Подвинь рисунок так, чтобы верхняя треть афиши осталась свободной под текст. Пунктир показывает её границу.','Move the illustration so the top third is free for type. The dashed line marks the boundary.'),
      `<div class="poster">${poster(t)}<div>${slider(t('Сдвиг вниз','Move down'),0,110,0,5)}
      <p>${t('Как попросить об этом в чате','A follow-up for the chat')}</p>
      <div class="prompt"><p>${t('Сдвинь книгу и обе руки ниже. Сохрани размер книги и цвет обложки. Верхнюю треть оставь пустой.','Move the book and both hands down. Keep the book the same size and color. Leave the top third blank.')}</p><button data-copy>${t('Скопировать','Copy')}</button></div></div></div>`)
    case 'privacy':return lab(t('Что оставить на накладной?','What should stay on the label?'),
      t('Для жалобы на задержку нужна только дата. Нажми на лишние поля вымышленной накладной, затем проверь, что увидит чат.','You only need the delivery day to report a delay. Select details to hide on this fictional label, then check what the chat would see.'),
      `<div class="label-paper">${actions(t(['Аня С.','ул. Примерная, 8','Заказ 04187','Доставка в понедельник','Штрихкод'],['Alex S.','8 Example Street','Order 04187','Due Monday','Barcode']),'mask')}</div>${check}`)
    case 'how-it-works':return lab(t('Как продолжить фразу?','Which way will the sentence go?'),
      t('Выбери продолжение дважды. Рядом с каждым вариантом указано, сколько раз он встретился в десяти придуманных примерах. Здесь целые слова, у модели могут быть и части слов.','Choose twice. The counts come from ten made-up sentences. This illustration uses whole words. A model can use parts of words too.'),
      `<div class="sentence"></div><div class="options" data-words></div>${reset}`)
    case 'chatgpt':return lab(t('Что ответить ChatGPT?','What should you tell ChatGPT?'),
      t('Во вторник с 10:00 до 14:00 в третьем подъезде отключат горячую воду. Холодная останется. Причина неизвестна. В этой учебной переписке выбери, что попросить исправить.','Building 3 will lose hot water on Tuesday from 10 am to 2 pm. Cold water will be available. No reason is given. Pick a follow-up in this sample conversation.'),
      `<div class="turn"><h3 tabindex="-1"></h3><p></p><div class="options"></div></div>
      <div class="tools"><button data-draft class="primary" hidden>${t('Скопировать текст','Copy notice')}</button>${reset}</div>`)
    case 'agents':return lab(t('Какую студию выберет агент?','Which studio will the agent pick?'),
      t('Нужна студия на два часа и черновик письма. Это тренировка в браузере. За пределы страницы ничего не уйдёт.','You need a studio for two hours and an email draft. This is a simulation. Nothing leaves this page.'),
      `${agentDrawing(t)}<div class="turn"><h3 tabindex="-1"></h3><p></p><div class="options"></div></div>
      <div class="tools"><button data-draft class="primary" hidden>${t('Скопировать письмо','Copy draft')}</button>${reset}</div>`)
    default:throw Error(key)
  }
}

export function directory(t,href,arrow){
  return `<section class="directory" id="activities"><h2>${t('Задания в главах','Exercises by chapter')}</h2>
  ${Object.entries(labs).map(([key,names])=>`<a class="row" href="${href(key,'exercise')}">${t(...names)}${arrow}</a>`).join('')}</section>`
}

export function explanation(i,t) {
  const times=t(['19:00','18:40'],['7:00 pm','6:40 pm'])
  const details=[
    `<div class="clockwork"><div><small>${t('Начало фильма','Showtime')}</small><strong>${times[0]}</strong></div><span>- 20 ${t('мин','min')}</span><div><small>${t('Встреча','Meet at')}</small><strong>${times[1]}</strong></div></div>`,
    `<div class="window"><strong>${t('14:00','2 pm')}</strong><span>${t('Время приезда','Arrival window')}</span><strong>${t('18:00','6 pm')}</strong></div>`,
    `<div class="notes">${t(['Фото','Лена','Когда?','Текст','Кто?','К среде'],['Photos','Lee','When?','Copy','Who?','By Wednesday']).map((s,j)=>`<span class="${j===2||j===4?'unclear':''}">${s}</span>`).join('')}</div>`,
    `<div class="redaction"><span>${t('[заказ]','[order]')}</span><s>${t('Адрес','Address')}</s><s>${t('Телефон','Phone')}</s></div>`,
    `<div class="window entry"><strong>${t('19:00','7 pm')}</strong><span>${t('Вход закрыт','No entry')}</span><strong>${t('20:00','8 pm')}</strong></div>`
  ]
  return `<div class="explainer">${details[i]}</div>`
}

function poster(t) {
  const hands = `<g class="exchange">
    <path d="M-36 140L80 167l17 75L-30 280Z" fill="#b0442a"/>
    <path d="M-13 174l74 16m-55 52 59-22M16 181l27 4" stroke="#f4b296" stroke-width="1.5"/>
    <path d="M48 174l32-14 23-18 44-11q9-2 11 4t-6 10l-26 10 34 18-10 34-45 18q-13 4-44-1Z" fill="#e9a27b"/>
    <path d="M191 131l6-20q5-11 12-6l31 15q12 6 19 21l15 11 2 61-51-7-38-10Z" fill="#f4b38d"/>
    <path d="M255 133l82 19v109l-93-47Z" fill="#557492"/>
    <path d="M260 143l-11 65m20-61-11 64m19-59-10 62" stroke="#c4d8d4" stroke-width="2.8"/>
    <g transform="rotate(-11 163 166)">
      <path d="M108 94H219V244H108q-6 0-6-7V101q0-7 6-7Z" fill="#994431"/>
      <path d="M110 223H216V240H110q-7 0-7-9t7-8Z" fill="#fbf0cd"/>
      <path d="M117 232h97m-61 4h57" stroke-width="1.1"/>
      <path d="M108 87H220V225H107q-5 0-5 6V94q0-7 6-7Z" fill="#f2c042"/>
      <path d="M117 88v136" stroke="#a47822"/>
      <circle cx="169" cy="146" r="30" fill="#f8e7b5"/>
      <path d="M161 158q-9-9-5-20l-1-12 10 8q6-3 12 0l8-9v14q5 15-6 21l10 8q-17 16-42-3Z" fill="#282a22"/>
      <path d="M161 142l5 2m9 0 5-3" stroke="#fae9b9"/>
      <path d="M147 192h45m-40 7h35"/>
      <path d="M183 232h11v27l-6-7-5 7Z" fill="#b0442a"/>
    </g>
    <path d="M79 172l30-15 24-12q11-5 14 2 3 6-7 14l-24 19q1 19-17 28" fill="#e9a27b"/>
    <path d="M123 152l10 11q13-7 8-13t-18 2Z" fill="#f4c2a6" stroke-width="1.35"/>
    <path d="M244 158l-18-8-17-20q-8-8-15-2-5 6 1 16l17 23q1 15 18 22" fill="#f4b38d"/>
    <path d="M196 138l8 9 8-7q-7-12-13-9t-3 7Z" fill="#fbd9be" stroke-width="1.35"/>
    <path d="M52 162l16 76-23 9-15-81Z" fill="#d86a48"/><circle cx="51" cy="216" r="4" fill="#fcdfba"/>
  </g>`
  return drawing(320,404,`<path d="M1 1H319V403H1Z" fill="#f6efda" stroke="#bcae91"/>
   <g font-family="Georgia,Times New Roman,serif" stroke="none" font-size="58" letter-spacing="-2">
    <text x="22" y="63" fill="#272c24">${t('Обмен','Book')}</text><text x="42" y="116" font-style="italic" fill="#9e371d">${t('книгами','swap')}</text>
   </g>
   ${hands}<path d="M0 135h320" stroke-width="1.3" stroke="#74634f" stroke-dasharray="4 6"/>
  `)
}
