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
