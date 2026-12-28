import { photos } from './frames.js'

/** @type {Record<string,string>} */
const copy = {
  'KINETIC R01 — Beyond the road': 'KINETIC R01 — За горизонтом',
  'Skip to content': 'К содержанию',
  'KINETIC home': 'KINETIC, в начало',
  'R01 / The grand tourer': 'R01 / Гран-туризмо',
  Chapters: 'Разделы',
  'The form': 'Кузов',
  Engineering: 'Инженерия',
  Cockpit: 'Салон',
  'Request a demo': 'Запросить показ',
  Language: 'Язык',
  'EN — English': 'EN — Английский',
  'RU — Russian': 'RU — Русский',
  'Menu +': 'Меню +',
  Menu: 'Меню',
  'Close menu': 'Закрыть меню',
  'Close ×': 'Закрыть ×',
  'Mobile chapters': 'Навигация по разделам',
  'The intention': 'Замысел',
  Gallery: 'Галерея',
  '001 — KINETIC R01 / Concept': '001 — KINETIC R01 / Концепт',
  Beyond: 'За',
  'the road.': 'горизонтом.',
  'A grand tourer for the way you feel.': 'Гран-туризмо. Ради самого чувства пути.',
  'Frame 01 / The arrival': 'Кадр 01 / Первая встреча',
  'Explore the R01': 'Открыть R01',
  '02 / The intention': '02 / Замысел',
  'The road is': 'Дорога —',
  'not the limit.': 'лишь начало.',
  'We make one machine for one feeling: the moment the world falls away. R01 is a study in precision, restraint and movement.':
    'Мы создали R01 ради мгновения, когда весь мир остаётся позади. Только вы, дорога и точность каждого движения.',
  '03 / Engineered for the feeling': '03 / Инженерия ощущений',
  '01 · Engineering study': '01 · Проектные данные',
  Measured: 'Движение',
  'in motion.': 'в цифрах.',
  'Sec / 0–100 km/h': 'с / 0–100 км/ч',
  Acceleration: 'Разгон',
  'kW / peak output': 'кВт / пиковая мощность',
  'Twin-motor drive': 'Два электромотора',
  'kg / target mass': 'кг / расчётная масса',
  'Target curb weight': 'В снаряжённом состоянии',
  2.9: '2,9',
  '1,480': '1 480',
  'Illustrative engineering targets · Fictional vehicle, not verified results':
    'Расчётные показатели вымышленного автомобиля · Испытания не проводились',
  'Fictional engineering targets': 'Расчётные данные вымышленной модели',
  '04 / Explore the form': '04 / Линии кузова',
  Sculpted: 'Форма',
  'by air.': 'ветра.',
  'Previous angle': 'Предыдущий ракурс',
  'Next angle': 'Следующий ракурс',
  'Exterior angle': 'Ракурс кузова',
  'A continuous shoulder line. A recessed intake. A silhouette that looks in motion even when still.':
    'Непрерывная плечевая линия. Глубокий воздухозаборник. Даже в покое силуэт устремлён вперёд.',
  '05 / The signature': '05 / Почерк',
  'Nothing accidental.': 'Ничего случайного.',
  '06 / The cockpit': '06 / Салон',
  'The world,': 'Весь мир —',
  'outside.': 'за стеклом.',
  'A cabin drawn around the driver.': 'В центре салона — водитель.',
  'No distraction. No excess.': 'Ничего лишнего. Ничто не отвлекает.',
  'Bespoke /': 'Ручная работа /',
  'Garnet leather': 'Кожа цвета граната',
  '/ Brushed titanium': '/ Матовый титан',
  '07 / Material truth': '07 / Фактура',
  'Touch the': 'Замысел',
  'thought.': 'на ощупь.',
  'Brushed titanium. Open carbon weave.': 'Матовый титан. Переплетение углеволокна.',
  'Deep garnet leather, stitched by hand.': 'Гранатовая кожа с ручной строчкой.',
  'Real surfaces, honest texture.': 'У каждого материала свой характер.',
  '08 / The moment': '08 / Мгновение',
  'Stillness is only': 'Тишина —',
  'the beginning.': 'только начало.',
  '09 / The long way home': '09 / Дальний путь домой',
  'Take the': 'Выберите',
  'road less': 'другую',
  'expected.': 'дорогу.',
  'Take the road': 'Выберите',
  'less expected.': 'другую дорогу.',
  'The point is never just where you arrive. It is the way the road changes you along the way.':
    'Важен не только пункт назначения. Важно, каким вы станете по пути.',
  '10 / The archive': '10 / Архив',
  'The R01': 'R01',
  'in frames.': 'в кадре.',
  '01 — 13 Expand ↗': '01 — 13 Смотреть ↗',
  'Open full gallery': 'Открыть галерею',
  'R01 gallery': 'Галерея R01',
  'Previous frame': 'Предыдущий кадр',
  'Next frame': 'Следующий кадр',
  'Close gallery': 'Закрыть галерею',
  '11 / The next move': '11 / Следующий шаг',
  'Make it': 'Ваш',
  'personal.': 'выбор.',
  'Register your interest in the R01.': 'Хотите познакомиться с R01 поближе?',
  'A concept experience. Form is local only.':
    'Это демоверсия. Форма работает только на устройстве.',
  Name: 'Имя',
  'Your name': 'Ваше имя',
  Email: 'Электронная почта',
  'you@example.com': 'primer@example.com',
  Interest: 'Что вас интересует',
  'Choose experience': 'Выберите тему',
  'Design walkthrough': 'Обзор дизайна',
  'Engineering study': 'Инженерные решения',
  'Cockpit tour': 'Знакомство с салоном',
  'Your details are not sent or stored.': 'Мы не отправляем и не сохраняем ваши данные.',
  'This is a fictional concept. Your information has not been sent or stored.':
    'Это вымышленный концепт. Ваши данные не отправлены и не сохранены.',
  'Enter your name.': 'Введите имя.',
  'Enter a valid email address.': 'Укажите корректный адрес электронной почты.',
  'Choose an experience.': 'Выберите тему показа.',
  'R01 / Fictional concept': 'R01 / Вымышленный концепт',
  'Fictional concept / © KINETIC 2026': 'Вымышленный концепт / © KINETIC 2026',
  'Explore the KINETIC R01, a fictional twin-motor grand tourer. See the exterior from four angles, step inside the cockpit and follow the road.':
    'KINETIC R01 — вымышленный гран-туризмо с двумя электромоторами. Изучите кузов с четырёх ракурсов и загляните в салон.',
  'A grand tourer for the way you feel. A fictional automotive concept.':
    'Гран-туризмо. Ради самого чувства пути. Вымышленный автомобиль.',
  'The garnet KINETIC R01 under a concrete hangar':
    'Гранатовый KINETIC R01 под бетонным сводом ангара',
}

const shots = {
  hero: [
    'Первая встреча',
    'Гранатовый KINETIC R01 у солончака под бетонным навесом, вид спереди в три четверти.',
  ],
  'hero-mobile': ['Под сводом', 'KINETIC R01 целиком на фоне тёмного потолка ангара.'],
  front: ['Спереди', 'R01 спереди. По три световые полосы с каждой стороны.'],
  profile: ['Профиль', 'Низкий силуэт R01 с треугольным воздухозаборником и турбинными дисками.'],
  rear: ['На выезде', 'R01 сзади в три четверти. Узкие тройные фонари и чёрный диффузор.'],
  studio: ['Студия ¾', 'Гранатовый R01 на графитовом фоне, вид спереди и немного сверху.'],
  motion: [
    'В движении',
    'R01 мчится у подножия вулканических скал. Дорога и колёса размыты в движении.',
  ],
  road: [
    'Дальний путь домой',
    'Гранатовый R01 на извилистой дороге у скалистого берега на рассвете.',
  ],
  interior: ['Салон', 'Бордовые спортивные кресла, графитовая панель и консоль из углеволокна.'],
  dashboard: ['За рулём', 'Бордовый трёхспицевый руль и тёмная приборная панель.'],
  detail: ['Три полосы света', 'Три световые полосы в угловатой фаре на гранатовом крыле.'],
  wheel: [
    'Шесть спиц турбины',
    'Шесть тёмных спиц, медный суппорт и перфорированный тормозной диск.',
  ],
  materials: [
    'Фактура',
    'Рифлёная шайба и три переключателя рядом с углеволокном и прошитой кожей.',
  ],
}
for (const [key, photo] of Object.entries(photos)) {
  const [title, alt] = shots[/** @type {keyof typeof shots} */ (key)]
  copy[photo.title] = title
  copy[photo.alt] = alt
}
Object.assign(copy, { studio: 'Студия', front: 'Спереди', profile: 'Профиль', rear: 'Сзади' })

/** @param {string} en */
function translate(en) {
  const key = en.trim().replace(/\s+/g, ' ')
  const prefix = key.match(/^\d\d \/ /)?.[0] ?? ''
  const ru =
    copy[key] ?? (copy[key.slice(prefix.length)] && prefix + copy[key.slice(prefix.length)])
  return ru ? en.replace(en.trim(), ru) : en
}
/** @param {string} en */
export const local = (en) => (document.documentElement.lang === 'ru' ? translate(en) : en)

// Capture only the authored text nodes. Never replace controls or read form values.
/** @param {()=>void} refresh */
export function setupLanguages(refresh) {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  /** @type {Array<()=>void>} */
  const apply = []
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const source = node.textContent ?? ''
    const target = node
    if (translate(source) !== source && !node.parentElement?.closest('.caption,[role=status]')) {
      apply.push(() => {
        target.textContent = local(source)
      })
    }
  }
  const title = document.title
  for (const el of document.querySelectorAll(
    '[aria-label],[alt],[placeholder],meta[property^="og:"],meta[name=description]',
  )) {
    for (const attr of ['aria-label', 'alt', 'placeholder', 'content']) {
      const source = el.getAttribute(attr)
      if (source && translate(source) !== source)
        apply.push(() => el.setAttribute(attr, local(source)))
    }
  }
  const buttons = document.querySelectorAll('button[data-lang]')
  /** @param {string} lang */
  function set(lang) {
    document.documentElement.lang = lang
    document.title = local(title)
    for (const update of apply) update()
    for (const button of buttons)
      button.setAttribute('aria-pressed', String(button.getAttribute('data-lang') === lang))
    refresh()
  }
  for (const button of buttons)
    button.addEventListener('click', () => {
      const lang = button.getAttribute('data-lang') ?? 'en'
      set(lang)
      try {
        localStorage.setItem('kinetic.language', lang)
      } catch {
        /* Optional preference */
      }
    })
  try {
    if (localStorage.getItem('kinetic.language') === 'ru') set('ru')
  } catch {
    /* Storage blocked */
  }
}
