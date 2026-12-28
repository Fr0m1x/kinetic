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
  'Demo request (local)': 'Демо-заявка',
  'Gallery thumbnails': 'Миниатюры галереи',
  'The signature': 'Почерк',
  Materials: 'Материалы',
  'The long way home': 'Дальний путь домой',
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
  'For every bend and the miles between.': 'Ради поворотов и дорог между ними.',
  'Twin-motor grand tourer': 'Двухмоторный гран-туризмо',
  'Explore the R01': 'Открыть R01',
  '02 / The intention': '02 / Замысел',
  'A grand tourer has two rhythms.': 'У гран-туризмо два ритма.',
  'There’s the instant you turn into a bend. Then there are the hours between towns. We imagined the R01 as a two-seat, twin-motor GT for drivers who savour both.':
    'Миг, когда входишь в поворот. И долгие часы в пути между городами. Мы задумали R01 как двухместный гран-туризмо с двумя электромоторами для тех, кому дорого и то и другое.',
  '03 / R01 engineering': '03 / Инженерия R01',
  'Design targets for a fictional vehicle. No road tests.':
    'Проектные ориентиры вымышленной модели. Испытания не проводились.',
  '0–100 km/h': '0–100 км/ч',
  'Time from a standing start to 100 km/h.': 'Время разгона с места до 100 км/ч.',
  'Peak output': 'Пиковая мощность',
  'Combined peak power of the two motors.': 'Суммарная мощность двух электромоторов на пике.',
  'Curb mass': 'Снаряжённая масса',
  'Weight ready for the road, without occupants.':
    'Масса готового к поездке автомобиля без водителя и пассажира.',
  2.9: '2,9',
  '1,480': '1 480',
  s: 'с',
  kW: 'кВт',
  kg: 'кг',
  '04 / Explore the form': '04 / Линии кузова',
  'One line.': 'Одна линия.',
  'Four views.': 'Четыре ракурса.',
  'Follow the shoulder from the edge of the headlamp to the rear wheel. Seen in profile, it draws the low nose and the high rear haunch into a single line.':
    'Проследите за ребром кузова от края фары до заднего колеса. В профиль видно, как одна линия соединяет низкий нос и высокий изгиб заднего крыла.',
  'Previous angle': 'Предыдущий ракурс',
  'Next angle': 'Следующий ракурс',
  'Exterior angle': 'Ракурс кузова',
  '05 / The signature': '05 / Почерк',
  'Three blades of light.': 'Три штриха света.',
  'Three bright strokes cut across the dark housing. At dusk, they trace the face of the R01 before you can see the body.':
    'Три светлые полосы рассекают тёмную глубину фары. В сумерках по ним узнаёшь R01 ещё до того, как проступят очертания кузова.',
  'Six spokes.': 'Шесть спиц.',
  'Each broad spoke leans into the next. Even at rest, the wheel suggests a direction of travel.':
    'Каждая широкая спица наклонена к следующей. В этом рисунке угадывается вращение, даже когда машина стоит.',
  '06 / The cockpit': '06 / Салон',
  'Take the driver’s seat.': 'Садитесь за руль.',
  'The three blades of light reappear inside. A thin copper line carries your eye from the door, past the wheel and across the dash.':
    'В салоне вновь встречаются три полосы света. Взгляд скользит по тонкой медной линии от двери мимо руля и дальше по всей передней панели.',
  '07 / Materials': '07 / Материалы',
  'Under your fingertips.': 'Кончиками пальцев.',
  'Your hand leaves the leather rim and settles on the ridged metal dial. Next to it, three selectors rise from the dark weave of the console.':
    'Ладонь соскальзывает с кожаного обода руля. Под пальцами — рифлёный металл шайбы. Рядом, на тёмном плетении углеволокна, три переключателя.',
  '08 / R01 in motion': '08 / R01 в движении',
  'Into the bend.': 'В вираж.',
  '09 / The long way home': '09 / Дальний путь домой',
  'We took the coast.': 'Мы поехали вдоль моря.',
  'The direct road cuts inland. We stayed by the water, where the headlands hide the next turn. Each time the sea came back into view, the light had changed.':
    'Короткая дорога уходит вглубь материка. Мы остались у воды, где за каждым мысом прячется новый поворот. И всякий раз, когда море вновь открывалось перед нами, свет был уже другим.',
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
  'Try the R01 request form.': 'Попробуйте заполнить заявку на показ R01.',
  'Local demo only. Nothing is sent or saved.':
    'Это демоверсия. Данные не отправляются и не сохраняются.',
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
  'Demo complete. Fields cleared. Your information has not been sent or stored.':
    'Проверка пройдена. Поля очищены. Данные не отправлены и не сохранены.',
  'Enter your name.': 'Введите имя.',
  'Enter a valid email address.': 'Укажите корректный адрес электронной почты.',
  'Choose an experience.': 'Выберите тему показа.',
  'R01 / Fictional concept': 'R01 / Вымышленный концепт',
  'Fictional concept / © KINETIC 2026': 'Вымышленный концепт / © KINETIC 2026',
  'Explore the KINETIC R01, a fictional twin-motor grand tourer. See the exterior from four angles, step inside the cockpit and follow the road.':
    'KINETIC R01 — вымышленный гран-туризмо с двумя электромоторами. Изучите кузов с четырёх ракурсов и загляните в салон.',
  'For every bend and the miles between. A fictional automotive concept.':
    'Ради поворотов и дорог между ними. Вымышленный автомобиль.',
  'The garnet KINETIC R01 under a concrete hangar':
    'Гранатовый KINETIC R01 под бетонным сводом ангара',
}

const shots = {
  hero: [
    'Первая встреча',
    'Бордовый KINETIC R01 под бетонным навесом, вид спереди в три четверти.',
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
      const marker = document.querySelector('header')?.offsetHeight ?? 0
      const section = [...document.querySelectorAll('main section')].find(
        (el) => el.getBoundingClientRect().bottom > marker + 1,
      )
      const offset = section
        ? (marker - section.getBoundingClientRect().top) / section.clientHeight
        : 0
      set(lang)
      if (section && scrollY > 0) {
        const restore = () =>
          scrollBy({
            top: section.getBoundingClientRect().top + offset * section.clientHeight - marker,
            behavior: 'instant',
          })
        restore()
        document.fonts.ready.then(restore)
      }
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
