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
  dialog.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return
    const items = [...dialog.querySelectorAll('button,a[href]')].filter(
      (el) => el instanceof HTMLElement && el.tabIndex >= 0 && el.offsetWidth,
    )
    const first = items[0],
      last = items[items.length - 1]
    const target = event.shiftKey ? last : first
    if (
      document.activeElement === (event.shiftKey ? first : last) &&
      target instanceof HTMLElement
    ) {
      event.preventDefault()
      target.focus()
    }
  })
}
find('#menu-trigger').onclick = () => {
  const section = [...document.querySelectorAll('main section')].find(
    (el) => el.getBoundingClientRect().bottom > find('header').offsetHeight + 20,
  )
  const href = section?.id === 'arrival' ? '#top' : `#${section?.id ?? 'request'}`
  for (const link of menu.querySelectorAll('a')) {
    if (link.hash === href) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
  menu.showModal()
}
for (const link of menu.querySelectorAll('a')) link.onclick = () => menu.close()
matchMedia('(min-width: 981px)').onchange = (e) => {
  if (e.matches && menu.open) {
    menu.close()
    find('header .brand').focus({ preventScroll: true })
  }
}

/** @param {HTMLElement} root @param {import('./frames.js').Shot[]} list */
function makeViewer(root, list) {
  let active = 0
  let displayed = 0
  let revision = 0
  const stage = find('.stage', root)
  const caption = find('.caption', root)
  const tabs = [...root.querySelectorAll('button[role=tab]')]
  const panel = root.querySelector('[role=tabpanel]')
  const strip = root.querySelector('.strip')
  const wash = new Image()
  if (strip) {
    wash.className = 'wash'
    wash.alt = ''
  }
  const thumbnails = strip
    ? list.map((key, i) => {
        const button = document.createElement('button')
        const preview = new Image()
        preview.alt = ''
        preview.loading = 'lazy'
        preview.src = `./assets/web/${key}-480.webp`
        button.append(preview)
        button.onclick = () => show(i)
        strip.append(button)
        return button
      })
    : []
  function describe() {
    const photo = photos[list[active]]
    caption.textContent = panel
      ? `${count(active + 1)} / ${local(photo.title)}`
      : local(photo.title)
    thumbnails.forEach((button, i) => {
      button.ariaLabel = `${count(i + 1)} / ${local(photos[list[i]].title)}`
      button.tabIndex = i === active ? 0 : -1
      if (i === active) button.setAttribute('aria-current', 'true')
      else button.removeAttribute('aria-current')
    })
    if (strip) {
      const current = thumbnails[active]
      strip.scrollLeft = current.offsetLeft - (strip.clientWidth - current.offsetWidth) / 2
    }
    find('.index', root).textContent = `${count(active + 1)} / ${count(list.length)}`
    const img = stage.querySelector('img:last-child')
    if (img instanceof HTMLImageElement) img.alt = local(photos[list[displayed]].alt)
  }
  /** @param {number} i */
  function select(i) {
    active = cycle(i, list.length)
    tabs.forEach((tab, index) => {
      tab.setAttribute('aria-selected', String(index === active))
      tab.setAttribute('tabindex', index === active ? '0' : '-1')
      if (index === active) panel?.setAttribute('aria-labelledby', tab.id)
    })
    describe()
  }
  /** @param {number} i @param {number} [direction] */
  async function show(i, direction = i - active) {
    const request = ++revision
    select(i)
    const key = list[active]
    const previous = stage.querySelector('img:last-child')
    if (active === displayed && previous instanceof HTMLImageElement && previous.naturalWidth) {
      stage.removeAttribute('aria-busy')
      return
    }
    if (strip && !wash.isConnected) root.prepend(wash)
    const image = new Image()
    image.width = photos[key].width
    image.height = photos[key].height
    image.sizes = panel ? '92vw' : '100vw'
    image.srcset = sources(key)
    image.src = `./assets/web/${key}.webp`
    // Keep the last decoded photo on screen while the user moves through the list.
    stage.setAttribute('aria-busy', 'true')
    try {
      await image.decode()
    } catch {
      if (request !== revision) return
      stage.removeAttribute('aria-busy')
      if (previous) {
        const focused = document.activeElement
        select(displayed)
        if (tabs.includes(focused ?? root)) find('[aria-selected=true]', root).focus()
        if (strip?.contains(focused)) thumbnails[displayed].focus()
      }
      return
    }
    if (request !== revision) return
    displayed = active
    image.alt = local(photos[key].alt)
    if (strip) wash.src = `./assets/web/${key}-480.webp`
    stage.replaceChildren(image)
    stage.removeAttribute('aria-busy')
    if (previous && direction && !reduced.matches) {
      // Finish the interrupted reveal before using its photo as the next backdrop.
      for (const animation of previous.getAnimations()) animation.finish()
      previous.setAttribute('aria-hidden', 'true')
      stage.prepend(previous)
      const clipPath = direction > 0 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)'
      const reveal = image.animate([{ clipPath }, { clipPath: 'inset(0 0 0 0)' }], {
        duration: panel ? 220 : 340,
        easing: ease,
      })
      const remove = () => previous.remove()
      reveal.finished.then(remove, remove)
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
    if (strip?.contains(document.activeElement)) thumbnails[active].focus({ preventScroll: true })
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
new ResizeObserver(() => {
  if (gallery.open) archive.describe()
}).observe(find('.strip', gallery))
for (const entry of document.querySelectorAll('[data-frame]')) {
  entry.setAttribute('aria-haspopup', 'dialog')
  entry.addEventListener('click', (e) => {
    e.preventDefault()
    gallery.showModal()
    archive.show(Number(entry.getAttribute('data-frame')), 0)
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
      ? 'Demo complete. Fields cleared. Your information has not been sent or stored.'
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
  for (const field of fields) field.removeAttribute('aria-invalid')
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
