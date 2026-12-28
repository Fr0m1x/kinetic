import { angles, frames, photos, cycle, sources } from './frames.js'
import { local, setupLanguages } from './locale.js'

const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const ease = 'cubic-bezier(.2,.8,.2,1)'
/** @param {string} selector @param {ParentNode} [root] */
function find(selector, root = document) {
  const el = root.querySelector(selector)
  if (!(el instanceof HTMLElement)) throw Error(selector)
  return el
}
/** @param {number} n */
const count = (n) => String(n).padStart(2, '0')

const menu = /** @type {HTMLDialogElement} */ (find('#menu'))
const gallery = /** @type {HTMLDialogElement} */ (find('#gallery'))
for (const dialog of [menu, gallery]) {
  find('[autofocus]', dialog).onclick = () => dialog.close()
}
find('#menu-trigger').onclick = () => menu.showModal()
for (const link of menu.querySelectorAll('a')) link.onclick = () => menu.close()
matchMedia('(min-width: 981px)').onchange = (e) => {
  if (e.matches) menu.close()
}

/** @param {HTMLElement} root @param {import('./frames.js').Shot[]} list */
function makeViewer(root, list) {
  let active = 0
  const stage = find('.stage', root)
  const caption = find('.caption', root)
  const tabs = [...root.querySelectorAll('button[role=tab]')]
  const panel = root.querySelector('[role=tabpanel]')
  function describe() {
    const photo = photos[list[active]]
    caption.textContent = `${count(active + 1)} / ${local(photo.title)}`
    find('.index', root).textContent = `${count(active + 1)} / ${count(list.length)}`
    const img = stage.querySelector('img:last-child')
    if (img instanceof HTMLImageElement) img.alt = local(photo.alt)
  }
  /** @param {number} i @param {number} [direction] */
  function show(i, direction = i - active) {
    active = cycle(i, list.length)
    tabs.forEach((tab, index) => {
      tab.setAttribute('aria-selected', String(index === active))
      tab.setAttribute('tabindex', index === active ? '0' : '-1')
      if (index === active) panel?.setAttribute('aria-labelledby', tab.id)
    })
    const key = list[active]
    const image = new Image()
    image.width = photos[key].width
    image.height = photos[key].height
    image.sizes = panel ? '92vw' : '100vw'
    image.srcset = sources(key)
    image.src = `./assets/web/${key}.webp`
    const previous = stage.querySelector('img:last-child')
    stage.replaceChildren(image)
    describe()
    if (previous && direction && !reduced.matches) {
      previous.setAttribute('aria-hidden', 'true')
      stage.prepend(previous)
      const remove = () => previous.remove()
      image.decode().then(() => {
        if (stage.lastChild !== image) return
        const clipPath = direction > 0 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)'
        image
          .animate(
            [
              { clipPath, opacity: 0.6 },
              { clipPath: 'inset(0 0 0 0)', opacity: 1 },
            ],
            { duration: 340, easing: ease },
          )
          .finished.then(remove, remove)
      }, remove)
    }
  }
  for (const button of root.querySelectorAll('button[data-step]')) {
    const step = Number(button.getAttribute('data-step'))
    button.addEventListener('click', () => show(active + step, step))
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => show(i))
  })
  root.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return
    switch (e.key) {
      case 'ArrowRight':
        show(active + 1, 1)
        break
      case 'ArrowLeft':
        show(active - 1, -1)
        break
      case 'Home':
        show(0)
        break
      case 'End':
        show(list.length - 1)
        break
      default:
        return
    }
    e.preventDefault()
    if (tabs.includes(document.activeElement ?? root)) find('[aria-selected=true]', root).focus()
  })
  let startX = 0,
    startY = 0
  stage.onpointerdown = (e) => {
    startX = e.clientX
    startY = e.clientY
  }
  stage.onpointerup = (e) => {
    const dx = startX - e.clientX
    if (
      e.pointerType === 'touch' &&
      Math.abs(dx) > Math.max(45, Math.abs(e.clientY - startY) * 1.5)
    )
      show(active + Math.sign(dx))
  }
  return { describe, show }
}
const explorer = makeViewer(find('#angles'), angles)
const archive = makeViewer(gallery, frames)
for (const entry of document.querySelectorAll('[data-frame]')) {
  entry.setAttribute('aria-haspopup', 'dialog')
  entry.addEventListener('click', (e) => {
    e.preventDefault()
    archive.show(Number(entry.getAttribute('data-frame')), 0)
    gallery.showModal()
  })
}

const form = /** @type {HTMLFormElement} */ (find('form'))
const fields = [...form.querySelectorAll('input,select')]
const status = find('[role=status]', form)
const errors = ['Enter your name.', 'Enter a valid email address.', 'Choose an experience.']
let submitted = false
function message() {
  status.textContent = local(
    submitted
      ? 'This is a fictional concept. Your information has not been sent or stored.'
      : 'Your details are not sent or stored.',
  )
}
/** @param {number} index */
function validate(index) {
  const field = /** @type {HTMLInputElement|HTMLSelectElement} */ (fields[index])
  const valid = field.validity.valid && !!field.value.trim()
  field.setAttribute('aria-invalid', String(!valid))
  find(`#${field.id}-error`).textContent = valid ? '' : local(errors[index])
  return valid
}
form.onsubmit = (e) => {
  e.preventDefault()
  const invalid = fields.map((_, i) => validate(i)).indexOf(false)
  if (invalid !== -1) {
    const target = fields[invalid]
    if (target instanceof HTMLElement) target.focus()
    return
  }
  form.reset()
  submitted = true
  message()
}
fields.forEach((field, i) => {
  field.addEventListener('input', () => {
    if (field.hasAttribute('aria-invalid')) validate(i)
    if (submitted) {
      submitted = false
      message()
    }
  })
})
find('button', form).removeAttribute('disabled')

setupLanguages(() => {
  explorer.describe()
  if (gallery.open) archive.describe()
  message()
  fields.forEach((field, i) => {
    if (field.hasAttribute('aria-invalid')) validate(i)
  })
})
for (const el of document.querySelectorAll('[hidden]')) el.removeAttribute('hidden')

if (!reduced.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        observer.unobserve(entry.target)
        if (!reduced.matches) entry.target.classList.add('arrived')
      }
    },
    { threshold: 0.18 },
  )
  for (const chapter of document.querySelectorAll('dl,#motion')) observer.observe(chapter)
}
