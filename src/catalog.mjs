export const base = 'https://vincere-mori.github.io/ai-for-everyone/'
export const repo = 'https://github.com/vincere-mori/ai-for-everyone'
export const groups = [
  ['Первые шаги', 'First steps', [
    ['first-chat', 'Первое сообщение', 'Your first message'],
    ['documents', 'PDF, фотографии и таблицы', 'PDFs, photos and spreadsheets'],
    ['daily', 'Дома и на работе', 'At home and at work'],
    ['fact-check', 'Как проверить факты', 'Checking facts']
  ]],
  ['Чаты и запросы', 'Chats and prompts', [
    ['free-ai', 'Бесплатные нейросети в России и мире', 'Free AI tools around the world'],
    ['chatgpt', 'Как пользоваться ChatGPT', 'How to use ChatGPT'],
    ['deepseek-qwen', 'DeepSeek, Qwen или Kimi', 'DeepSeek, Qwen or Kimi'],
    ['prompt', 'Как составить запрос', 'Writing a prompt'],
    ['fix', 'Как исправить ответ', 'Fixing a reply']
  ]],
  ['Другие задачи', 'More ways to use AI', [
    ['study', 'Как учиться с нейросетью', 'Studying with hints'],
    ['media', 'Картинки, голос и видео', 'Images, voice and video'],
    ['video', 'Сколько стоит сделать видео', 'Making a video and budgeting for retakes'],
    ['agents', 'Как работать с ИИ-агентом', 'Working with an AI agent'],
    ['privacy', 'Как защитить свои данные', 'Protecting your data']
  ]],
  ['Как это работает', 'How it works', [
    ['how-it-works', 'Как устроены нейросети', 'How neural networks work'],
    ['local', 'Запуск на компьютере', 'Running a local model'],
    ['resources', 'Бесплатные книги и курсы', 'Free books and courses']
  ]]
]
export const chapters = groups.flatMap(group=>group[2])
export const keys = ['home', 'practice', ...chapters.map(item=>item[0])]
export const route = (lang, key) => key === 'home' ? (lang === 'ru' ? '' : 'en/') : lang+'/'+key+'/'
export const num = i => String(i+1).padStart(2,'0')
export const homeTitle = {
  ru: 'ИИ для начинающих. Как пользоваться нейросетями',
  en: 'How to use AI chatbots'
}
export const trainingTitle = {
  ru: 'Тренажёр запросов к нейросетям',
  en: 'AI prompt practice for beginners'
}

export const descriptions = {
  'first-chat': [
    'Где открыть чат с нейросетью и что написать в первый раз. Составь сообщение друзьям и проверь, правильно ли чат посчитал время встречи.',
    'Open a chatbot, write your first prompt and check the meeting time in its reply. Try the same task in the browser without an account.'
  ],
  documents: [
    'Как найти нужную строчку в PDF, прочитать плохо видную цифру на фото и проверить, вошла ли доставка в итоговую сумму в таблице.',
    'Find the right line in a PDF, flag a blurry number in a photo and check whether a spreadsheet total includes delivery.'
  ],
  daily: [
    'Примеры запросов на каждый день. Перенеси встречу, придумай ужин из того, что есть дома, и разбери, кто за что отвечает в рабочей переписке.',
    'Adapt these prompts to reschedule an appointment, plan dinner with what you have or work out who agreed to do what in a team chat.'
  ],
  'fact-check': [
    'Как проверить ссылку из ответа нейросети. Успеешь ли ты в музей, если до закрытия полчаса? Сверь время последнего входа с расписанием.',
    'Check a chatbot’s source against the original schedule. Can you still get into the museum half an hour before it closes?'
  ],
  'free-ai': [
    'Выбери бесплатный чат для работы с текстом, фото или файлами. Что умеют Алиса AI, ГигаЧат, DeepSeek и Qwen, где нужны регистрация и номер телефона.',
    'Choose a free AI tool for a message, photo or document. Compare ChatGPT, Claude, DeepSeek and Qwen, including sign-up and regional restrictions.'
  ],
  chatgpt: [
    'Как начать разговор в ChatGPT, исправить черновик в том же чате и уточнить время отключения воды. Какие есть варианты в России.',
    'Write a notice in ChatGPT and update it when the schedule changes. Check what stayed in the draft and what you need to correct.'
  ],
  'deepseek-qwen': [
    'Дай один запрос DeepSeek, Qwen и Kimi. Сравни три сметы на аренду фотостудии и проверь, не посчитал ли чат свет дважды.',
    'Give DeepSeek, Qwen and Kimi the same studio rental problem. Compare the quotes and spot a lighting fee that got counted twice.'
  ],
  prompt: [
    'Как составить запрос к нейросети, если пока не знаешь, что написать. На примере объявления о ремонте разберём, что стоит уточнить.',
    'Start with a rough request for a repair notice. See which details a chatbot needs and how to get a draft that sounds like you.'
  ],
  fix: [
    'Что написать нейросети, чтобы она исправила часть ответа, сохранила удачное начало или сократила письмо. Примеры уточнений для того же чата.',
    'Keep the opening you liked, fix a bad route or shorten a long reply. Try follow-up prompts without starting the conversation over.'
  ],
  study: [
    'Как попросить у нейросети подсказку и проверить своё решение. Разберись, почему после скидки и наценки в 20% цена всё равно изменилась.',
    'Ask a chatbot for a hint, try the problem yourself and check the math. Why doesn’t a 20% increase cancel out a 20% discount?'
  ],
  media: [
    'Как описать картинку для афиши и найти время встречи в длинном голосовом сообщении. Примеры запросов для обмена книгами.',
    'Draft a poster for a book swap, find the meeting time in a voice memo and check which details to add by hand.'
  ],
  video: [
    'Как сделать короткое видео из фотографии с помощью нейросети. Посчитай стоимость нескольких попыток и реши, что проще снять на телефон.',
    'Turn a photo into a short AI video. Estimate the cost of retakes and decide which shots would be easier to film on your phone.'
  ],
  agents: [
    'Как выбрать ИИ-агента, поручить ему сравнить цены и проверить результат. Разберись, когда нужен доступ к почте и как остановиться до оплаты.',
    'Pick an AI agent to compare prices, set limits on what it can access and check the result before committing to a booking.'
  ],
  privacy: [
    'Какие данные убрать со скриншота заказа перед отправкой в чат и что проверить, если ИИ-помощник запрашивает доступ к почте.',
    'Decide what to remove from an order screenshot before sharing it with a chatbot and what to check when an assistant asks to read your email.'
  ],
  'how-it-works': [
    'Как нейросеть продолжает фразу, откуда берутся выдуманные детали и почему чат иногда забывает то, о чём вы договорились в начале разговора.',
    'Try predicting the next word. See how language models learn patterns, invent details and lose track of earlier messages.'
  ],
  local: [
    'Как скачать Qwen через Ollama и проверить, работает ли чат на ноутбуке без интернета. Что подготовить перед поездкой и где останутся данные.',
    'Download Qwen with Ollama and test it on your laptop with the internet off. Find out what to set up before a trip and what stays on your device.'
  ],
  resources: [
    'С чего начать изучение ИИ без программирования, где посмотреть на обучение нейросети и какие бесплатные книги открыть, если уже знаешь Python.',
    'Explore AI without programming, watch a neural network learn in your browser or pick a free book for a first project in Python.'
  ]
}
