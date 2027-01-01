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
  ru: 'Как пользоваться нейросетями с нуля',
  en: 'How to use AI for beginners'
}
export const trainingTitle = {
  ru: 'Тренажёр запросов к нейросетям',
  en: 'AI prompt practice for beginners'
}
