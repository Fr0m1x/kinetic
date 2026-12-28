import { cp, mkdir, writeFile } from 'node:fs/promises'
import { photos, sources, angles, frames } from './src/frames.js'

const number = (i) => String(i + 1).padStart(2, '0')
function photo(key, sizes = '100vw', hero = false) {
  const { alt, width, height } = photos[key]
  return `<img src="./assets/web/${key}.webp" width="${width}" height="${height}" alt="${alt}"
 srcset="${sources(key)}" sizes="${sizes}" ${hero ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`
}
const logo = `<a href="#top" class="brand" aria-label="KINETIC home"><svg aria-hidden="true" viewBox="0 0 33 15">
<path fill="currentColor" d="M0 15 8 0h5L5 15zM10 15l8-15h5l-8 15z"/><path fill="#d69d80" d="M20 15l8-15h5l-8 15z"/></svg>KINETIC</a>`
const languages = `<div class="languages" role="group" aria-label="Language" hidden><button data-lang="en" aria-pressed="true" aria-label="EN — English">EN</button><span aria-hidden="true">/</span><button data-lang="ru" aria-pressed="false" aria-label="RU — Russian">RU</button></div>`
const request = '<a class="cta" href="#request">Demo request (local)</a>'
const links =
  '<a href="#form">The form</a><a href="#engineering">Engineering</a><a href="#cockpit">Cockpit</a>'
const controls = (item) =>
  `<button data-step="-1" aria-label="Previous ${item}">←</button><span class="index">01 / ${item === 'angle' ? '04' : '13'}</span><button data-step="1" aria-label="Next ${item}">→</button>`
const metrics = [
  ['2.9', 's', '0–100 km/h', 'Time from a standing start to 100 km/h.'],
  ['610', 'kW', 'Peak output', 'Combined peak power of the two motors.'],
  ['1,480', 'kg', 'Curb mass', 'Weight ready for the road, without occupants.'],
]
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'; connect-src 'none'">
<title>KINETIC R01 — Beyond the road</title>
<meta name="description" content="Explore the KINETIC R01, a fictional twin-motor grand tourer. See the exterior from four angles, step inside the cockpit and follow the road.">
<meta name="theme-color" content="#181816">
<meta property="og:title" content="KINETIC R01 — Beyond the road">
<meta property="og:description" content="For every bend and the miles between. A fictional automotive concept.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://fr0m1x.github.io/kinetic/">
<meta property="og:image" content="https://fr0m1x.github.io/kinetic/assets/og-adobe.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="The garnet KINETIC R01 under a concrete hangar">
<link rel="icon" href="./assets/blades.svg" type="image/svg+xml">
<link rel="preload" href="./assets/fonts/BarlowCondensed_700Bold.woff" as="font" type="font/woff" crossorigin>
<link rel="stylesheet" href="./style.css">
<script type="module" src="./app.js"></script>
</head>
<body id="top">
<a class="skip" href="#main">Skip to content</a>
<header>${logo}<a class="model" href="#arrival">R01 &nbsp;/&nbsp; The grand tourer</a>
<nav aria-label="Chapters">${links}</nav>
${languages}<div class="wide">${request}</div>
<button id="menu-trigger" aria-haspopup="dialog" aria-controls="menu" hidden>Menu +</button>
<noscript><a href="#request">Demo request (local)</a></noscript>
</header>
<dialog id="menu" aria-label="Menu">
<div class="menu-bar">${logo}${languages}<button autofocus aria-label="Close menu">Close ×</button></div>
<nav aria-label="Mobile chapters">
${[
  ['intention', 'The intention'],
  ['engineering', 'Engineering'],
  ['form', 'The form'],
  ['signature', 'The signature'],
  ['cockpit', 'Cockpit'],
  ['materials', 'Materials'],
  ['motion', 'In motion'],
  ['road', 'The long way home'],
  ['archive', 'Gallery'],
]
  .map(([id, title], i) => `<a href="#${id}"><span>${number(i + 1)}</span>${title}</a>`)
  .join('')}
${request}</nav>
</dialog>
<main id="main" tabindex="-1">
<section id="arrival" aria-labelledby="headline">
<div class="scene">
<picture><source media="(max-width: 700px)" srcset="${sources('hero-mobile')}" sizes="100vw" width="1122" height="1402">
${photo('hero', '100vw', true)}</picture>
<div class="title">
<p class="label"><span class="wide">001 &nbsp;—&nbsp; KINETIC R01 / Concept</span><span class="narrow">001 / KINETIC R01</span></p>
<h1 id="headline"><span>Beyond</span> <span>the road.</span></h1>
<p>For every bend and the miles between.</p>
</div></div>
<div class="chapter"><p><strong>R01</strong><span class="label">Twin-motor grand tourer</span></p><a class="cta" href="#intention">Explore the R01</a></div>
</section>
<section id="intention">
<p class="label">02 / The intention</p>
<h2>A grand tourer has two rhythms.</h2>
<p>There’s the instant you turn into a bend. Then there are the hours between towns. We imagined the R01 as a two-seat, twin-motor GT for drivers who savour both.</p>
</section>
<section id="engineering" class="dark">
<div class="study">
<h2 class="label">03 / R01 engineering</h2>
<p>Design targets for a fictional vehicle. No road tests.</p>
</div>
${photo('profile')}
<dl>${metrics
  .map(
    ([value, unit, label, description]) => `<div>
<dt><span class="label">${label}</span><span>${description}</span></dt>
<dd><span>${value}</span> <small>${unit}</small></dd>
</div>`,
  )
  .join('')}</dl>
</section>
<section id="form">
<p class="label">04 / Explore the form</p>
<div class="proportions">
<h2>One line.<br>Four views.</h2>
<p>Follow the shoulder from the edge of the headlamp to the rear wheel. Seen in profile, it draws the low nose and the high rear haunch into a single line.</p>
</div>
<div id="angles">
<div id="view" role="tabpanel" aria-labelledby="studio" tabindex="0">
<div class="stage">${photo('studio', '92vw')}</div>
<div class="controls"><span class="caption" aria-live="polite">01 / Studio ¾</span><div class="steps" hidden>${controls('angle')}</div></div>
</div>
<div role="tablist" aria-label="Exterior angle" hidden>
${angles.map((key, i) => `<button role="tab" id="${key}" aria-controls="view" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${number(i)} / ${key}</button>`).join('')}
</div></div>
</section>
<section id="signature">
<h2 class="label">05 / The signature</h2>
<figure class="lamps">
${photo('detail', '(max-width:700px) 100vw, 61vw')}
<figcaption><h3>Three blades of light.</h3>
<p>Three bright strokes cut across the dark housing. At dusk, they trace the face of the R01 before you can see the body.</p></figcaption>
</figure>
<figure class="wheel">
${photo('wheel', '(max-width:700px) 75vw, 32vw')}
<figcaption><h3>Six spokes.</h3>
<p>Each broad spoke leans into the next. Even at rest, the wheel suggests a direction of travel.</p></figcaption>
</figure>
</section>
<section id="cockpit" class="dark">
<div class="threshold">
<p class="label">06 / The cockpit</p>
<h2>Take the driver’s seat.</h2>
</div>
${photo('interior')}
<div class="driver">
${photo('dashboard', '(max-width:700px) 84vw, 46vw')}
<p>The three blades of light reappear inside. A thin copper line carries your eye from the door, past the wheel and across the dash.</p>
</div>
</section>
<section id="materials" class="dark">
<div>
<p class="label">07 / Materials</p>
<h2>Under your fingertips.</h2>
<p>Your hand leaves the leather rim and settles on the ridged metal dial. Next to it, three selectors rise from the dark weave of the console.</p>
</div>
${photo('materials', '(max-width:700px) 100vw, 58vw')}
</section>
<section id="motion" class="dark">
${photo('motion')}
<div class="apex">
<p class="label">08 / R01 in motion</p>
<h2>Into the bend.</h2>
</div>
</section>
<section id="road">
<div>
<p class="label">09 / The long way home</p>
<h2>We took the coast.</h2>
<p>The direct road cuts inland. We stayed by the water, where the headlands hide the next turn. Each time the sea came back into view, the light had changed.</p>
</div>
${photo('road', '(max-width:700px) 100vw, 63vw')}
</section>
<section id="archive">
<p class="label">10 / The archive</p>
<h2>The R01 <br class="narrow">in frames.</h2>
<a class="expand wide" href="./assets/web/hero.webp" data-frame="0">01 — 13 &nbsp; Expand ↗</a>
<div class="prints">
${frames
  .slice(0, 3)
  .map(
    (key, i) =>
      `<a href="./assets/web/${key}.webp" data-frame="${i}">${photo(key, `(max-width:700px) ${i ? '44' : '90'}vw, 31vw`)}<span class="label">${number(i)} / ${photos[key].title}</span></a>`,
  )
  .join('')}
</div>
<button class="cta" data-frame="0" hidden>Open full gallery</button>
<noscript>${frames
  .slice(3)
  .map((key) => `<a href="./assets/web/${key}.webp">${photos[key].title}</a>`)
  .join(' · ')}</noscript>
</section>
<section id="request">
<div><p class="label">11 / The next move</p>
<h2>Make it<br> personal.</h2>
<p>Try the R01 request form.<br>Local demo only. Nothing is sent or saved.</p></div>
<form autocomplete="off" novalidate>
<label for="name" class="label">Name</label>
<input id="name" aria-describedby="name-error" required pattern=".*\\S.*" maxlength="100" placeholder="Your name" ><small id="name-error"></small>
<label for="email" class="label">Email</label>
<input id="email" aria-describedby="email-error" type="email" required maxlength="254" placeholder="you@example.com"><small id="email-error"></small>
<label for="interest" class="label">Interest</label>
<select id="interest" aria-describedby="interest-error" required>
<option value="">Choose experience</option><option value="design">Design walkthrough</option><option value="engineering">Engineering study</option><option value="cockpit">Cockpit tour</option>
</select><small id="interest-error"></small>
<button class="cta" disabled>Demo request (local)</button>
<p role="status">Your details are not sent or stored.</p>
<noscript>Enable JavaScript to try the local form.</noscript>
</form>
<figure class="narrow">${photo('front', '90vw')}<figcaption class="label">R01 / Fictional concept</figcaption></figure>
</section>
</main>
<footer>${logo}<p class="label">Fictional concept &nbsp;/&nbsp; © KINETIC 2026</p></footer>
<dialog id="gallery" aria-label="R01 gallery">
<div class="gallery-bar"><span class="label">KINETIC R01</span>${languages}
<button aria-label="Close gallery" autofocus>Close ×</button></div>
<div class="reel"><div class="stage"></div>
<div class="controls"><span class="caption" aria-live="polite" aria-atomic="true"></span><div class="steps">${controls('frame')}</div></div>
<div class="strip" role="group" aria-label="Gallery thumbnails"></div></div>
</dialog>
</body></html>`
await mkdir('dist', { recursive: true })
await cp('assets', 'dist/assets', { recursive: true })
for (const file of ['app.js', 'style.css', 'frames.js', 'locale.js'])
  await cp(`src/${file}`, `dist/${file}`)
await writeFile('dist/index.html', html)
