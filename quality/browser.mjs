import { chromium } from 'playwright'
import { readFile, mkdir, writeFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
import { serve, url } from './server.mjs'
import { frames, angles } from '../src/frames.js'

const sizes = [
  [320, 568],
  [390, 844],
  [768, 1024],
  [1024, 768],
  [1440, 900],
  [1920, 1080],
]
const axe = await readFile('node_modules/axe-core/axe.min.js', 'utf8')
const server = serve()
const browser = process.env.QA_PORT
  ? await chromium.connectOverCDP(`http://127.0.0.1:${process.env.QA_PORT}`)
  : await chromium.launch({
      channel: 'chromium',
      chromiumSandbox: true,
      executablePath: process.env.CHROME_PATH,
    })
console.log('Chromium', browser.version(), url)
await mkdir('evidence', { recursive: true })
const failures = []
async function motionAndFallback() {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'no-preference',
  })
  try {
    await page.goto(url)
    const played = await page
      .locator('h1 span')
      .first()
      .evaluate((el) => getComputedStyle(el).animationName)
    assert.equal(played, 'title')
    await page.locator('#front').click()
    await page.waitForFunction(
      () =>
        document.querySelectorAll('.stage img').length === 1 &&
        document.querySelector('#angles img').src.endsWith('front.webp'),
    )
    await page.locator('dl').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }))
    await page.waitForSelector('dl.arrived')
  } finally {
    await page.close()
  }
  const fallback = await browser.newPage({ javaScriptEnabled: false })
  try {
    await fallback.goto(url)
    assert.equal(await fallback.locator('section').count(), 11)
    assert.equal(await fallback.locator('#archive a[href$=".webp"]').count(), 14)
    assert.ok(await fallback.locator('form button').isDisabled())
  } finally {
    await fallback.close()
  }
  console.log('PASS motion, angle transition, metrics and no-script content')
}

// Cold navigation and a controlled in-flight request, without forcing eager loading.
async function slowImages() {
  for (const reducedMotion of ['reduce', 'no-preference']) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion })
    const release = Promise.withResolvers()
    try {
      await page.route(/\/interior(-\d+)?\.webp$/, async (route) => {
        await new Promise((resolve) => setTimeout(resolve, 250))
        await route.continue()
      })
      await page.goto(`${url}#cockpit`)
      await page.waitForFunction(() => {
        const image = document.querySelector('#cockpit > img')
        const box = image.getBoundingClientRect()
        return box.top < innerHeight && box.bottom > 0 && image.naturalWidth > 0
      })
      await page.locator('#cockpit > img').evaluate((image) => image.decode())

      // Jump through the actual menu and keep the first new angle pending.
      await page.locator('#menu-trigger').click()
      await page.locator('#menu a[href="#form"]').click()
      await page.waitForFunction(() => {
        const image = document.querySelector('#angles .stage img')
        return image.getBoundingClientRect().top < innerHeight && image.naturalWidth > 0
      })
      await page.locator('#studio').focus()
      const current = page.locator('#angles .stage img:last-child')
      await current.evaluate((image) => image.decode())
      const front = /\/front(-\d+)?\.webp$/
      await page.route(front, async (route) => {
        await release.promise
        await route.continue()
      })
      const requested = page.waitForRequest(front, { timeout: 5000 })
      await page.keyboard.press('ArrowRight')
      await requested
      assert.ok((await current.getAttribute('src')).endsWith('/studio.webp'))
      assert.ok(await current.evaluate((img) => img.complete && img.naturalWidth > 0))
      await page.keyboard.press('ArrowRight')
      await page.waitForSelector('#angles .stage:not([aria-busy]) img[src$="/profile.webp"]')
      const response = page.waitForResponse(front, { timeout: 5000 })
      release.resolve()
      await (await response).finished()
      await page.evaluate(
        () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
      )
      assert.ok((await current.getAttribute('src')).endsWith('/profile.webp'))
      assert.equal(await page.locator('#profile').getAttribute('aria-selected'), 'true')
      assert.ok(await page.locator('#profile').evaluate((el) => el === document.activeElement))
      if (reducedMotion === 'reduce')
        assert.equal(await current.evaluate((el) => el.getAnimations().length), 0)
      console.log('PASS cockpit deep link, delayed frame, rapid selection, focus', reducedMotion)
    } finally {
      release.resolve()
      await page.close()
    }
  }
}

async function run(width, height, lang) {
  const touch = width <= 768
  const page = await browser.newPage({
    viewport: { width, height },
    hasTouch: touch,
    isMobile: touch,
    reducedMotion: 'reduce',
  })
  // Keep the content viewport equal to the baseline on hosts with classic scrollbars.
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Emulation.setScrollbarsHidden', { hidden: true })
  const loc = (s) => page.locator(s)
  const click = (s) => (touch ? loc(s).tap() : loc(s).click())
  const key = (k) => page.keyboard.press(k)
  const focused = async (s) =>
    assert.ok(await loc(s).evaluate((e) => e === document.activeElement), `Expected focus on ${s}`)
  const requests = []
  const errors = []
  const name = `${width}-${lang}`
  const other = lang === 'ru' ? 'en' : 'ru'
  const detail = width === 390 || width === 1440
  const capture = async (state, fullPage = false) => {
    if (
      process.env.QUICK ||
      (process.env.FINAL_REVIEW &&
        (!detail || !['menu', 'gallery', 'full', 'success'].includes(state)))
    )
      return
    if (touch) await page.waitForTimeout(420) // Allow the native tap highlight to clear.
    const png = await page.screenshot({
      path: `evidence/${name}-${state}.png`,
      fullPage,
      timeout: 60000,
    })
    if (process.env.BASELINE && ['hero', 'full'].includes(state)) {
      const baseline = await readFile(`${process.env.BASELINE}/${name}-${state}.png`)
      assert.ok(png.equals(baseline), `Screenshot mismatch: ${name}-${state}`)
    }
  }
  page.setDefaultTimeout(5000)
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`)
  })
  page.on('request', (r) => requests.push([r.method(), r.url()]))
  async function audit(state) {
    const report = await page.evaluate(async () => {
      const r = await window.axe.run()
      return {
        version: r.testEngine.version,
        passes: r.passes.length,
        incomplete: r.incomplete.map((i) => i.id),
        violations: r.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
      }
    })
    await writeFile(`evidence/${name}-${state}.json`, JSON.stringify(report, null, 2))
    if (report.violations.length) errors.push(report.violations)
  }
  try {
    await page.goto(url)
    await page.waitForSelector('header [data-lang=en]')
    assert.equal(await loc('html').getAttribute('lang'), 'en')
    await key('Tab')
    await focused('.skip')
    assert.ok(await loc('.skip').evaluate((el) => getComputedStyle(el).outlineStyle !== 'none'))
    await key('Enter')
    await focused('main')
    await click(`header [data-lang=${lang}]`)
    assert.equal(await loc('html').getAttribute('lang'), lang)
    await page.evaluate(async (review) => {
      await document.fonts.ready
      if (review) {
        for (const image of document.querySelectorAll('main img')) {
          if (!image.getClientRects().length) continue
          image.scrollIntoView({ block: 'center', behavior: 'instant' })
          await new Promise((resolve) => requestAnimationFrame(resolve))
          if (!image.complete) image.loading = 'eager'
          await image.decode()
        }
      }
      for (const image of document.images) image.loading = 'eager'
      await Promise.all([...document.images].map((image) => image.decode()))
      scrollTo(0, 0)
    }, detail)
    const stats = await page.evaluate(() => ({
      width: document.documentElement.clientWidth,
      height: document.documentElement.scrollHeight,
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      cta: document.querySelector('.chapter a').getBoundingClientRect().bottom,
      hero: document.querySelector('picture img').currentSrc,
      fonts: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family),
      clipped: [
        ...document.querySelectorAll('h1,h2,p,label,button,a,dt,dd,figcaption,.controls,header'),
      ]
        .filter((e) => e.clientWidth && e.scrollWidth > e.clientWidth + 1)
        .map((e) => e.outerHTML.slice(0, 70)),
      reduced:
        document.getAnimations().length === 0 &&
        getComputedStyle(document.documentElement).scrollBehavior === 'auto',
      targets: [...document.querySelectorAll('header [data-lang]')].every(
        (e) => e.offsetWidth >= 44 && e.offsetHeight >= 44,
      ),
    }))
    console.log(name, JSON.stringify(stats))
    assert.equal(stats.width, width)
    assert.equal(stats.overflow, 0)
    assert.deepEqual(stats.clipped, [])
    assert.ok(stats.cta <= height && stats.targets && stats.reduced)
    assert.equal(stats.hero.includes('hero-mobile'), width <= 700)
    for (const font of lang === 'ru' ? ['Oswald', 'Manrope'] : ['Barlow', 'Space'])
      assert.ok(stats.fonts.includes(font))
    if (lang === 'ru') {
      const untranslated = await page.evaluate(() =>
        [
          ...Array.from(document.querySelectorAll('body :not(noscript)')).flatMap((el) =>
            [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent),
          ),
          ...[...document.querySelectorAll('[aria-label],[alt]')].map((e) => e.alt || e.ariaLabel),
        ]
          .join(' ')
          .replaceAll('KINETIC', '')
          .match(/[a-z]{3,}/gi),
      )
      assert.equal(untranslated, null, JSON.stringify(untranslated))
    }
    await capture('hero')
    await capture('full', true)
    await page.evaluate(axe)
    await audit('page')
    await click('.chapter a')
    assert.ok(page.url().endsWith('#intention'))
    if (width <= 980) {
      await click('#menu-trigger')
      await focused('#menu [autofocus]')
      assert.equal(await loc('#menu [aria-current=location]').getAttribute('href'), '#intention')
      await loc('header [data-lang=en]').evaluate((e) => e.focus())
      await focused('#menu [autofocus]')
      assert.ok(
        await loc('#menu').evaluate(
          (e) => e.clientHeight === innerHeight && e.scrollWidth <= e.clientWidth,
        ),
      )
      if (detail) {
        await capture('menu')
        await audit('menu')
      }
      await key('Tab')
      await focused('#menu a[href="#intention"]')
      await key('Escape')
      await focused('#menu-trigger')
      if (detail) {
        await click('#menu-trigger')
        await page.setViewportSize({ width: 1100, height })
        await page.waitForSelector('#menu:not([open])', { state: 'attached' })
        await focused('header .brand')
        await page.setViewportSize({ width, height })
        console.log('PASS', name, 'resize, inert background, focus return')
      }
      await click('#menu-trigger')
      await click('#menu a[href="#form"]')
    } else await click('header a[href="#form"]')
    assert.ok(page.url().endsWith('#form'))
    await click('#studio')
    for (const angle of angles) {
      const chosen = loc('#angles [aria-selected=true]')
      assert.equal(await chosen.getAttribute('id'), angle)
      await loc('#angles .stage:not([aria-busy]) img').evaluate((i) => i.decode())
      assert.ok((await loc('#angles img').getAttribute('src')).endsWith(`/${angle}.webp`))
      await key('ArrowRight')
    }
    await key('ArrowLeft')
    await focused('#rear')
    await click('#angles [data-step="-1"]')
    await click('#angles [data-step="1"]')
    await click('#profile')
    if (touch && detail) await page.waitForTimeout(420)
    if (detail && !process.env.FINAL_REVIEW && !process.env.QUICK)
      await loc('#form').screenshot({ path: `evidence/${name}-profile.png` })
    const opener = '#archive button'
    await click(opener)
    await focused('#gallery [autofocus]')
    await key('Tab')
    await focused('#gallery [data-step="-1"]')
    await key('Tab')
    await key('Tab')
    await focused('.strip [aria-current=true]')
    await key('Tab')
    await focused('#gallery [data-lang=en]')
    await key('Shift+Tab')
    await focused('.strip [aria-current=true]')
    assert.equal(await loc('.strip button').count(), 13)
    await loc('#gallery .stage img').evaluate((i) => i.decode())
    await click('.strip button:nth-child(2)')
    assert.equal(await loc('#gallery .index').textContent(), '02 / 13')
    await key('Home')
    assert.equal(await loc('#gallery .index').textContent(), '01 / 13')
    await key('ArrowLeft')
    assert.equal(await loc('#gallery .index').textContent(), '13 / 13')
    await page.waitForSelector('#gallery .stage:not([aria-busy]) img')
    await click('#gallery [data-step="1"]')
    for (const shot of frames) {
      await page.waitForSelector('#gallery .stage:not([aria-busy]) img')
      const img = loc('#gallery .stage img')
      assert.equal(await loc('.strip [aria-current=true]').count(), 1)
      assert.ok(
        (await loc('.strip [aria-current=true] img').getAttribute('src')).endsWith(
          `/${shot}-480.webp`,
        ),
      )
      assert.ok(
        await loc('#gallery').evaluate((d) => {
          const stage = d.querySelector('.stage').getBoundingClientRect()
          const thumb = d.querySelector('[aria-current=true]').getBoundingClientRect()
          const image = d.querySelector('.stage img')
          return (
            stage.height > 100 &&
            image.offsetHeight <= stage.height + 1 &&
            getComputedStyle(image).objectFit === 'contain' &&
            d.scrollHeight <= d.clientHeight + 1 &&
            d.scrollWidth <= d.clientWidth + 1 &&
            thumb.left >= 0 &&
            thumb.right <= innerWidth + 1 &&
            [...d.querySelectorAll('button')].every(
              (b) => b.offsetWidth >= 44 && b.offsetHeight >= 44,
            )
          )
        }),
        `Gallery geometry: ${shot}`,
      )
      await img.evaluate((i) => i.decode())
      assert.ok((await img.getAttribute('src')).endsWith(`/${shot}.webp`))
      assert.equal(/[а-яё]/i.test(await img.getAttribute('alt')), lang === 'ru')
      assert.equal(/[а-яё]/i.test(await loc('#gallery .caption').textContent()), lang === 'ru')
      await key('ArrowRight')
    }
    await click('#gallery [data-step="1"]')
    await click(`#gallery [data-lang=${other}]`)
    assert.equal(await loc('#gallery .index').textContent(), '02 / 13')
    await click(`#gallery [data-lang=${lang}]`)
    if (detail) {
      await page.waitForSelector('#gallery .stage:not([aria-busy]) img')
      await capture('gallery')
      await audit('gallery')
    }
    if (touch && detail) {
      await loc('#gallery .stage img').evaluate((i) => i.decode())
      const area = await loc('#gallery .stage').boundingBox()
      for (const [type, x] of [
        ['touchStart', 320],
        ['touchMove', 210],
        ['touchMove', 70],
        ['touchEnd', null],
      ]) {
        await page.waitForTimeout(70)
        await cdp.send('Input.dispatchTouchEvent', {
          type,
          touchPoints: x ? [{ x, y: area.y + area.height / 2 }] : [],
        })
      }
      assert.equal(await loc('#gallery .index').textContent(), '03 / 13')
      console.log('PASS', name, 'touch swipe')
    }
    await key('Escape')
    await focused(opener)
    const navigation = page.url()
    assert.equal(
      (await loc('form button').innerText()).toUpperCase(),
      lang === 'ru' ? 'ДЕМО-ЗАЯВКА' : 'DEMO REQUEST (LOCAL)',
    )
    await click('form button')
    await focused('#name')
    assert.equal(await loc('[aria-invalid=true]').count(), 3)
    await loc('#name').fill('   ')
    await loc('#email').fill('invalid')
    await click('form button')
    assert.equal(await loc('[aria-invalid=true]').count(), 3)
    assert.equal(/[а-яё]/i.test(await loc('#email-error').innerText()), lang === 'ru')
    await loc('#name').fill('Test')
    await loc('#email').fill('test@example.com')
    await loc('select').selectOption({ index: 2 })
    await click(`header [data-lang=${other}]`)
    assert.equal(await loc('#name').inputValue(), 'Test')
    assert.equal(await loc('select').inputValue(), 'engineering')
    assert.equal(await loc('#profile').getAttribute('aria-selected'), 'true')
    assert.equal(page.url(), navigation)
    await click(`header [data-lang=${lang}]`)
    await page.evaluate(() => document.fonts.ready)
    const before = requests.length
    await click('form button')
    assert.equal(await loc('#name').inputValue(), '')
    assert.match(
      await loc('[role=status]').innerText(),
      lang === 'ru' ? /не отправлены и не сохранены/ : /not been sent or stored/,
    )
    assert.equal(requests.length, before)
    for (const language of [other, lang]) {
      await click(`header [data-lang=${language}]`)
      assert.equal(await loc('form [aria-invalid]').count(), 0)
      assert.deepEqual(await loc('form small').allTextContents(), ['', '', ''])
      assert.match(
        await loc('[role=status]').innerText(),
        language === 'ru' ? /Проверка пройдена/ : /Demo complete/,
      )
    }
    if (detail) await capture('success')
    await loc('#name').fill('Test')
    assert.match(
      await loc('[role=status]').innerText(),
      lang === 'ru' ? /Мы не отправляем/ : /Your details are not sent/,
    )
    await click('form button')
    await focused('#email')
    assert.equal(await loc('form [aria-invalid=true]').count(), 2)
    assert.equal(/[а-яё]/i.test(await loc('#email-error').innerText()), lang === 'ru')
    console.log('PASS', name, 'localized success after reset, fresh validation')
    assert.deepEqual(await page.evaluate(() => ({ ...localStorage })), { 'kinetic.language': lang })
    assert.ok(requests.every(([m, u]) => m === 'GET' && u.startsWith(url)))
    await page.reload()
    await page.waitForSelector('header [data-lang=en]')
    assert.equal(await loc('html').getAttribute('lang'), lang)
    assert.deepEqual(errors, [])
    console.log(
      'PASS',
      name,
      'navigation, 4 angles, 13 frames, focus, axe, local form, language, network',
    )
  } finally {
    await page.close()
  }
}
try {
  await motionAndFallback()
  try {
    await slowImages()
  } catch (error) {
    console.error(error)
    failures.push('slow images')
  }
  for (const [w, h] of sizes) {
    if (process.env.WIDTHS && !process.env.WIDTHS.split(',').includes(String(w))) continue
    for (const lang of ['en', 'ru']) {
      try {
        await run(w, h, lang)
      } catch (e) {
        console.error(w, lang, e)
        failures.push([w, lang])
      }
    }
  }
  assert.deepEqual(failures, [])
} finally {
  await browser.close()
  server.close()
}
