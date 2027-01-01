function initActivity(t){
  const lab=document.querySelector('[data-lab]')
  if(!lab)return
  const key=lab.dataset.lab
  const find=s=>lab.querySelector(s)
  const all=s=>Array.from(lab.querySelectorAll(s))
  const response=find('.response')
  const slider=find('input[type=range]')
  const ru=t(true,false)
  const price=x=>ru?x+' руб.':'$'+x
  const time=m=>`${ru?Math.floor(m/60):Math.floor(m/60)%12||12}:${String(m%60).padStart(2,'0')}${t('',' pm')}`
  const show=(text,ok=false)=>{
    response.textContent=text
    response.classList.toggle('success',ok)
  }
  function bars(values,max) {
    all('.bar').forEach((row,i)=>{
      row.querySelector('b').textContent=price(values[i])
      row.querySelector('i').style.width=values[i]/max*100+'%'
    })
  }
  function adjust(){
    const value=Number(slider.value)
    const setLabel=text=>{
      find('[data-value]').textContent=text
      slider.setAttribute('aria-valuetext',text)
    }
    if(key==='deepseek-qwen'){
      const hours=value/60
      const a=hours*t(900,90)+t(300,30), b=hours*t(1100,110)
      setLabel(String(hours).replace('.',t(',','.'))+t(' ч',' h'))
      lab.style.setProperty('--turn',(hours-2)*48+'deg')
      lab.style.setProperty('--aperture',.74+hours*.12)
      bars([a,b],t(4400,440))
      const name=a<b?t('А','A'):t('Б','B')
      const gap=price(Math.abs(a-b))
      show(a===b?t('Полтора часа. Обе студии стоят одинаково.','At 90 minutes both studios cost the same.'):
        t(`В студии ${name} дешевле на ${gap}`,`Studio ${name} costs ${gap} less.`),a===b)
    }
    if(key==='video'){
      const seconds=find('[type=checkbox]').checked?10:5
      const credits=value*seconds*12
      const left=625-credits
      setLabel(String(value))
      find('.reel').style.setProperty('--spent',Math.min(credits/600,1)*100+'%')
      const used=t(`${value} * ${seconds} с * 12 = ${credits} кр. `,`${value} * ${seconds} s * 12 = ${credits} credits. `)
      if(left<0){
        show(used+t(`Сверх лимита понадобится ещё ${-left} кр.`,`That’s ${-left} credits over budget.`))
      }else{
        const average=(15/value).toFixed(2).replace('.',t(',','.'))
        show(used+t(`Останется ${left} из 625. Если это все дубли за месяц, каждый обойдётся в среднем в $${average} при подписке за $15.`,
          `${left} of 625 left. If these are your only takes this month, the $15 plan works out to $${average} per take.`),true)
      }
    }
    if(key==='media'){
      setLabel(Math.round(value/404*100)+'%')
      find('.exchange').style.transform='translateY('+value+'px)'
      show(value>=60?t('Место для заголовка есть. Дату и адрес можно набрать в редакторе.','The headline fits. Add the date and address in your editor.'):
        t('Книга заходит за пунктир. Опусти рисунок ещё немного.','The book crosses the line. Move it a little lower.'),value>=60)
    }
    if(key==='study'){
      const full=t(2000,200), sale=full*.8, plus=sale*value/100, current=sale+plus
      setLabel(value+'%')
      bars([full,sale,current],sale*1.5)
      const delta=current-full
      const text=t(`Прибавили ${price(plus)} ${delta===0?'Цена снова прежняя.':delta<0?'До прежней цены не хватает '+price(-delta):'Цена выше прежней на '+price(delta)}`,`You added ${price(plus)}. ${delta===0?'Back to the original price.':price(Math.abs(delta))+(delta<0?' below':' above')+' the original price.'}`)
      show(text,delta===0)
    }
    if(key==='first-chat'){
      setLabel(value+t(' мин',' min'))
      const meet=1170-value
      find('.ticket strong').textContent=time(meet)
      find('.minute').style.transform='rotate('+meet*6+'deg)'
      find('.hour').style.transform='rotate('+meet*.5+'deg)'
      show(value===15?t('В пятницу в 19:15 у касс. До начала сеанса 15 минут.','Friday, 7:15 pm at the ticket counter. That leaves 15 minutes.'):
        t('Сейчас запас '+value+' мин. Четверть часа равна 15 минутам.','That leaves '+value+' minutes. A quarter of an hour is 15 minutes.'),value===15)
    }
    if(key==='fact-check'){
      setLabel(time(value))
      const has=find('[type=checkbox]').checked
      find('.timeline i').style.left=(value-1080)/120*100+'%'
      const n=value>=1200?0:value>=1140?1:!has&&value>=1125?2:3
      show(t(['Музей закрыт.','В залах ещё есть люди, но посетителей больше не пускают.','Касса уже закрыта. Пройти можно с заранее купленным билетом.','Успеваешь. До конца входа ещё '+(1140-value)+' мин.'],
       ['The museum is closed.','The museum is open, but admission has ended.','The ticket office is closed. You can still enter with a ticket bought earlier.','You can get in. Admission ends in '+(1140-value)+' minutes.'])[n],n===3)
    }
  }
  if(slider){
    slider.oninput=adjust
    const ticket=find('[type=checkbox]')
    if(ticket)ticket.onchange=adjust
    adjust()
  }
  if(key==='free-ai'){
    const task=find('select')
    const jobs=all('[data-job]')
    task.onchange=()=>jobs.forEach((job,i)=>job.hidden=i!==task.selectedIndex)
    task.onchange()
  }
  if(key==='prompt'){
    const details=all('.brief input')
    const preview=()=>{
      const [facts,request,short]=details.map(box=>box.checked)
      find('.notice-sheet strong').textContent=short?
        (request?t('Не трогайте перила, пожалуйста.','Please keep your hands off the rails.'):t('Ремонт','Repairs')):
        t('Уважаемые соседи!','Dear neighbors,')
      const when=facts?t('В среду с 10:00 до 13:00 в первом подъезде красят перила.','Handrails in the east stairwell will be painted on Wednesday, 10 am to 1 pm.'):
        t('В доме пройдут ремонтные работы.','Repairs are planned in the building.')
      find('.notice-sheet span').textContent=when+(!short&&request?t(' Пожалуйста, не трогайте перила.',' Please keep your hands off the rails.'):'')
      if(!facts)show(t('В каком подъезде и когда быть осторожнее?','Which stairwell should I watch out for, and when?'))
      else if(!request)show(t('Время есть. А о чём ты просишь соседей?','The time is clear. What should people do?'))
      else if(!short)show(t('Главное в конце. На двери лучше начать с просьбы.','The request comes last. A neighbor in a hurry might miss it.'))
      else show(t('Теперь просьбу видно сразу. В 13:00 закончат красить. Когда краска высохнет, мы пока не знаем.','The request comes first. Painting ends at 1 pm. We still don’t know when the paint will dry.'),true)
    }
    details.forEach(box=>box.onchange=preview)
    find('[data-brief-copy]').onclick=()=>copyText([t('Напиши объявление о ремонте.','Write a repair notice.'),...details.filter(box=>box.checked).map(box=>box.parentElement.textContent)].join(' '),t)
    find('[data-restart]').onclick=()=>{
      details.forEach(box=>box.checked=false)
      preview()
    }
    preview()
  }
  if(key==='fix'){
    const choices=all('[data-route]')
    const routes=t([
      ['До парка 25 минут, потом 50 минут пешком по набережной. Всего 75 минут.','Машины больше нет, но прогулка теперь на 15 минут дольше. Сколько времени останется после парка?'],
      ['Вокруг квартала за 30 минут.','Время подходит, а парк пропал. Скажи, какую часть пути оставить.'],
      ['До парка 25 минут, потом 30 минут пешком вдоль пруда. Всего 55 минут.','До парка маршрут прежний. На прогулку хватит часа, и ещё пять минут останется.'],
      ['До парка 25 минут, потом 15 минут на машине.','']
    ],[
      ['Walk 25 minutes to the park, then 50 along the river. Total time is 75 minutes.','No car, but you’re 15 minutes over. How much time is left after the park?'],
      ['Take a 30-minute walk around the block.','That fits, but you lost the park. Say which part of the route to keep.'],
      ['Walk 25 minutes to the park, then 30 by the pond. Total time is 55 minutes.','You kept the park and have five minutes to spare.'],
      ['Walk 25 minutes to the park, then drive for 15 minutes.','']
    ])
    const change=i=>{
      choices.forEach((btn,j)=>btn.setAttribute('aria-pressed',i===j))
      const first=i===1?0:25
      find('.walk-line i').style.width=first/75*100+'%'
      find('.walk-line b').style.width=[50,30,30,15][i]/75*100+'%'
      find('.walk-scale span:nth-child(2)').style.visibility=i===1?'hidden':'visible'
      find('.journey p').textContent=routes[i][0]
      show(routes[i][1],i===2)
    }
    choices.forEach((btn,i)=>btn.onclick=()=>change(i))
    find('[data-restart]').onclick=()=>change(3)
    change(3)
  }
  if(key==='documents')all('[data-pick]').forEach((b,i)=>{
    b.onclick=()=>{
      all('[data-pick]').forEach(btn=>btn.setAttribute('aria-pressed',btn===b))
      show(t(['Это обычное расписание. Есть ли дни, когда оно не действует?','Да. Проверь по календарю мастерской, последний ли это рабочий день месяца.','Номер нужен при выдаче. Но вопрос в том, будет ли она в этот день.'],
        ['Those are the regular hours. Is there an exception?','Exactly. Check the workshop calendar to see if Friday is the last business day of the month.','You need a number at pickup. Will the workshop be handing out orders?'])[i],i===1)
    }
  })
  if(key==='daily'||key==='privacy'){
    const edit=key==='daily'
    const fields=all(edit?'[data-phrase]':'[data-mask]')
    const removed=b=>b.getAttribute('aria-pressed')==='true'
    function reset(){
      fields.forEach(b=>b.setAttribute('aria-pressed','false'))
      show('')
    }
    fields.forEach(b=>b.onclick=()=>{
      b.setAttribute('aria-pressed',!removed(b))
      show('')
    })
    reset()
    find('[data-restart]').onclick=reset
    find('[data-check]').onclick=()=>{
      const left=fields.filter(b=>!removed(b))
      const text=left.map(b=>b.textContent).join(' ')
      if(edit){
        if(!removed(fields[2]))return show(t('Причина всё ещё в тексте. Мастеру достаточно знать, когда ты дома.','The reason is still there. The technician just needs to know when you’re home.'))
        if(removed(fields[3])||removed(fields[4]))return show(t('Верни оба варианта времени.','Keep both time slots.'))
        if(removed(fields[1]))return show(t('Уточни, что сегодня принять мастера не получится.','Say you can’t make today’s appointment.'))
        show(text,true)
      }else if(removed(fields[3]))show(t('Верни день доставки. Без него непонятно, давно ли ждёшь заказ.','Keep the due date so the delay is clear.'))
      else if(left.length>1)show(t('Ещё видно поле «'+left.find(b=>b!==fields[3]).textContent+'». Для черновика его можно скрыть.','Still visible: '+left.find(b=>b!==fields[3]).textContent+'. You can leave that out.'))
      else show(t('В чате останется «Доставка в понедельник». Номер подставь сам, когда отправишь письмо магазину.','The chat will only see “Due Monday”. Add the number yourself when you contact the store.'),true)
    }
  }
  if(key==='how-it-works'){
    const options=t([['билет','два'],['на вечер','в кино'],['билета','купона']],[['a','two'],['ticket','drink'],['tickets','drinks']])
    const counts=[[6,4],[5,1],[3,1]]
    const sentence=find('.sentence'), choices=find('[data-words]')
    function words(branch){
      choices.replaceChildren()
      if(branch===0){
        sentence.textContent=t('В кассе кинотеатра я купил','At the movie theater I bought')
        show('')
      }
      const n=counts[branch].reduce((x,y)=>x+y)
      options[branch].forEach((word,i)=>{
        const button=document.createElement('button')
        const count=counts[branch][i]
        button.style.setProperty('--fill',100*count/n+'%')
        button.textContent=word+' ('+count+t(' из ',' of ')+n+')'
        button.onclick=()=>{
          const part=document.createElement('span')
          part.textContent=' '+word
          sentence.append(part)
          if(!branch){
            words(i+1)
            choices.firstElementChild.focus({preventScroll:true})
            show(t('Теперь подходят только примеры со словом «'+word+'».','Now only examples containing “'+word+'” count.'))
          }else{
            choices.replaceChildren()
            find('[data-restart]').focus({preventScroll:true})
            show(t('Получилось правдоподобно. Но что именно купил человек, мы так и не узнали.','It sounds plausible. We still don’t know what the person actually bought.'),true)
          }
        }
        choices.append(button)
      })
    }
    find('[data-restart]').onclick=()=>words(0)
    words(0)
  }
  if(key==='agents'||key==='chatgpt')dialogue(lab,key,t)
  lab.hidden=false
  const jump=document.querySelector('.jump')
  if(jump)jump.hidden=false
}

function dialogue(lab,key,t){
  const agent=key==='agents'
  const find=s=>lab.querySelector(s)
  const title=find('h3'),copy=find('[data-draft]'), choices=find('.options'), text=find('.turn p')
  const feedback=find('.response')
  const stages=lab.querySelectorAll('.stages li')
  const script=agent?t([
    ['Какие данные открыть?', 'У агента есть два прайса. Он просит подключить почту для переписки со студией.', 'Открыть входящие', 'Оставить только прайсы',1,'Цены уже есть. Чтобы написать черновик здесь, почтовый ящик не нужен.'],
    ['Агент предложил план','«Сравню цены со светом, напишу письмо и забронирую самый дешёвый зал».','Убрать бронь из плана','Подтвердить план',0,'В задании нужен только черновик. Бронь может потребовать предоплаты.'],
    ['Проверь расчёт','В студии А час стоит 900 рублей, свет ещё 300 за всю съёмку. В Б за час со светом берут 1100. За два часа агент насчитал 2400 в А и 2200 в Б.','Принять расчёт','Посчитать свет один раз',1,'За свет берут 300 рублей и за час, и за два. Откуда у агента взялись 600?'],
    ['Студия А дешевле','А стоит 2100 рублей, Б стоит 2200. Агент пишет, что бронь можно отменить бесплатно. В прайсах об этом ни слова.','Спросить об отмене в письме','Оставить как есть',0,'Условия отмены неизвестны. Лучше уточнить их у студии.'],
    ['Черновик для студии А','Здравствуйте! Свободна ли студия в субботу с 14:00 до 16:00? Верно ли, что два часа со светом стоят 2100 рублей? Можно ли отменить бронь бесплатно и до какого срока?']
  ],[
    ['What can the agent read?','The agent has both price lists. It asks to connect your email to contact the studio.','Open my inbox','Just the price lists',1,'The prices are already here. Drafting a message in the chat doesn’t require your inbox.'],
    ['Review the plan','“I’ll compare prices with lights, draft the email and book the cheapest studio.”','Take booking out','Approve the plan',0,'You asked for a draft. Booking could require a deposit.'],
    ['Check the math','A costs $90 an hour plus $30 for lights for the entire shoot. B costs $110 an hour including lights. The agent says A costs $240 and B costs $220.','Accept the totals','Count the lighting fee once',1,'The agent added the lighting fee twice. The price list says once per shoot.'],
    ['A costs less','A costs $210 and B costs $220. The agent says you can cancel for free. Neither price list mentions it.','Ask about cancellation','Keep the claim',0,'There’s no policy in the price lists. Ask the studio.'],
    ['Draft for Studio A','Hi! Is the studio free this Saturday from 2 to 4 pm? Could you confirm that two hours with lights cost $210? Can I cancel for free, and if so, how late?']
  ]):t([
    ['Проверь первый ответ','«Из-за ремонта во вторник с 10:00 до 14:00 в третьем подъезде отключат горячую воду. Холодная будет».','Убери причину, её не сообщали','Вынеси ремонт в заголовок',0,'Про ремонт в исходном сообщении ничего нет.'],
    ['Пришла поправка','«Во вторник с 10:00 до 14:00 в третьем подъезде не будет горячей воды. Холодная будет». Теперь воду вернут в 13:00.','Сделай покороче','Замени 14:00 на 13:00',1,'Из просьбы сократить текст нельзя узнать новое время.'],
    ['Текст для соседей','Во вторник с 10:00 до 13:00 в третьем подъезде не будет горячей воды. Холодная будет.']
  ],[
    ['Read the first reply','“For repairs, hot water in Building 3 will be off on Tuesday from 10 am to 2 pm. Cold water will be available.”','Remove the reason. It wasn’t given.','Put repairs in the heading.',0,'There’s no mention of repairs in the notice.'],
    ['The manager sends a correction','“Building 3 will have no hot water on Tuesday from 10 am to 2 pm. Cold water will still be available.” Water will now be back at 1 pm.','Make it shorter.','Replace 2 pm with 1 pm.',1,'A request to shorten the text doesn’t say when the water will be back.'],
    ['Note for the neighbors','Building 3 will have no hot water on Tuesday from 10 am to 1 pm. Cold water will still be available.']
  ])
  function render(index,focus=true){
    const [heading,line,a,b,correct,why]=script[index]
    const done=!a
    stages.forEach((s,i)=>{
      s.classList.toggle('passed',i<index)
      if(i===index)s.setAttribute('aria-current','step')
      else s.removeAttribute('aria-current')
    })
    title.textContent=heading
    text.textContent=line
    if(!agent&&index>0){
      const change=document.createElement('mark')
      const term=index===1?t('Во вторник','Building 3'):t('13:00','1 pm')
      const [before,after]=line.split(term)
      change.textContent=term
      text.replaceChildren(before,change,after)
    }
    feedback.classList.toggle('success',done)
    choices.replaceChildren()
    feedback.textContent=done?(agent?t('Письмо осталось здесь. Перед отправкой добавь точную дату и проверь адрес студии.','The draft is still here. Add a date and check the studio’s address before sending.'):t('Время изменилось. Номер подъезда и фраза про холодную воду остались.','Check the updated time and building number once more.')):''
    copy.hidden=!done
    copy.onclick=()=>copyText(line,t)
    if(!done)[a,b].forEach((choice,i)=>{
      const btn=document.createElement('button')
      btn.textContent=choice
      btn.onclick=()=>{
        if(i===correct)render(index+1)
        else{
          btn.classList.add('retry')
          feedback.textContent=why
          if(feedback.getBoundingClientRect().bottom>innerHeight)feedback.scrollIntoView({block:'nearest'})
        }
      }
      choices.append(btn)
    })
    if(focus){
      title.focus({preventScroll:true})
      if(title.getBoundingClientRect().top<0)title.scrollIntoView({block:'center'})
    }
  }
  find('[data-restart]').onclick=()=>render(0)
  render(0,false)
}
const offline = document.body.hasAttribute('data-offline')
const view = document.querySelector('#view')
let timer

function quiz(t) {
  const exercises = [...document.querySelectorAll('.exercise')]
  const steps = [...document.querySelectorAll('[data-step]')]
  const reset = document.querySelector('[data-reset]')
  const form = document.querySelector('form')
  const fields = [...form.querySelectorAll('textarea')]
  const result = form.querySelector('output')
  const copy = form.querySelector('[data-result]')
  const builder = document.querySelector('#builder h2')
  function go(index) {
    exercises.forEach((e,i) => {
      e.hidden = index !== i
      if (i === index) steps[i].setAttribute('aria-current','step')
      else steps[i].removeAttribute('aria-current')
    })
    exercises[index].querySelector('h2').focus({preventScroll:true})
    document.querySelector('.quiz').scrollIntoView({block:'start'})
  }
  exercises.forEach((item,i) => {
    const feedback = item.querySelectorAll('.feedback p')
    const solution = item.querySelector('.solution')
    const buttons = item.querySelectorAll('[data-choice]')
    steps[i].onclick = () => go(i)
    buttons.forEach((button,j) => {
      button.onclick = () => {
        reset.hidden = false
        buttons.forEach(b => b.removeAttribute('aria-pressed'))
        button.setAttribute('aria-pressed','true')
        feedback.forEach((p,k) => p.hidden = k!==j)
        solution.hidden = button.dataset.right !== 'true'
        steps[i].classList.toggle('done',!solution.hidden)
        if (solution.hidden) steps[i].removeAttribute('aria-description')
        else steps[i].setAttribute('aria-description',t('Решено','Solved'))
        const target = solution.hidden ? feedback[j] : solution
        if (target.getBoundingClientRect().bottom > innerHeight)
          target.scrollIntoView({block:'nearest'})
      }
    })
    item.querySelector('[data-next]').onclick = () => {
      if(i+1<steps.length) go(i+1)
      else {
        builder.focus()
        builder.scrollIntoView({block:'start'})
      }
    }
  })
  reset.onclick = () => {
    document.querySelectorAll('[data-choice]').forEach(b=>b.removeAttribute('aria-pressed'))
    document.querySelectorAll('.feedback p,.solution').forEach(e=>e.hidden=true)
    steps.forEach(b=>{b.classList.remove('done'); b.removeAttribute('aria-description')})
    reset.hidden = true
    go(0)
  }
  const example = form.querySelector('[data-example]')
  const undo = form.querySelector('[data-undo]')
  const clear = form.querySelector('[type=reset]')
  const handoff = form.querySelector('.handoff')
  let draft
  function compose() {
    const text = fields.map(f=>f.value.trim()).filter(Boolean).join('\n')
    result.textContent = text
    result.hidden = !text
    copy.disabled = !text
    clear.disabled = fields.every(f=>!f.value)
    example.disabled = fields.every(f=>f.value===f.placeholder)
    handoff.hidden = !text
  }
  function replaceFields(values) {
    const current = fields.map(f=>f.value)
    if (current.some(Boolean) && !example.disabled) {
      draft = current
      undo.hidden = false
    }
    fields.forEach((f,i)=>f.value=values[i])
    compose()
  }
  form.oninput = compose
  form.onreset = event => {
    event.preventDefault()
    replaceFields(fields.map(()=>''))
  }
  example.onclick = () => replaceFields(fields.map(f=>f.placeholder))
  undo.onclick = () => {
    fields.forEach((f,i)=>f.value=draft[i])
    draft = null
    undo.hidden = true
    compose()
    fields[0].focus()
  }
  copy.onclick = () => copyText(result.textContent,t)
  compose()
}

async function copyText(text,t) {
  const note = document.querySelector('#notice')
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    window.prompt(t('Скопируй текст','Copy this text'),text)
    return
  }
  note.textContent = t('Скопировано','Copied')
  clearTimeout(timer)
  timer = setTimeout(()=>note.textContent='',2100)
}

function openPage() {
  const hash = location.hash.slice(1)
  const [key,part] = hash.split('/')
  if (offline) {
    const template = document.getElementById(key)
    const page = template instanceof HTMLTemplateElement ? template : document.getElementById('ru-home')
    if (view.dataset.page !== page.id) {
      view.replaceChildren(page.content.cloneNode(true))
      view.dataset.page = page.id
    } else {
      position(part)
      return
    }
  }
  const page = document.querySelector('[data-lang]').dataset
  const t = (a,b)=>page.lang === 'ru'?a:b
  if (offline) {
    document.documentElement.lang = page.lang
    document.title = page.title
  }
  if (!offline && location.protocol === 'file:') {
    document.querySelectorAll('a[href]').forEach(a => {
      if(a.protocol === 'file:' && a.pathname.endsWith('/')) a.pathname += 'index.html'
    })
  }
  document.querySelectorAll('[data-copy]').forEach(button=>{
    button.onclick = () => copyText(button.previousElementSibling.textContent,t)
  })
  document.querySelectorAll('[data-share]').forEach(button=>{
    button.onclick = async () => {
      const anchor = offline ? location.hash.split('/')[1] : location.hash.slice(1)
      const url = page.url+(['builder','quiz','chapters','exercise','activities','claude'].includes(anchor)?'#'+anchor:'')
      if(navigator.share) {
        try {
          await navigator.share({title:page.title,url})
          return
        } catch(error) {
          if (error.name === 'AbortError') return
        }
      }
      await copyText(url,t)
    }
  })
  if (page.key === 'practice') quiz(t)
  initActivity(t)
  if (offline) position(part)
  else if (['exercise','activities','quiz'].includes(key)) position(key)
}
function position(id) {
  if(id && document.getElementById(id)) document.getElementById(id).scrollIntoView()
  else window.scrollTo(0,0)
}
openPage()
if (offline) window.addEventListener('hashchange',openPage)
