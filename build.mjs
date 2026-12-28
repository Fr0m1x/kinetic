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
const request = '<a class="cta" href="#request">Request a demo</a>'
const links =
  '<a href="#form">The form</a><a href="#engineering">Engineering</a><a href="#cockpit">Cockpit</a>'
const controls = (item) =>
  `<button data-step="-1" aria-label="Previous ${item}">←</button><span class="index">01 / ${item === 'angle' ? '04' : '13'}</span><button data-step="1" aria-label="Next ${item}">→</button>`
const metrics = [
  ['2.9', 'Sec / 0–100 km/h', 'Acceleration'],
  ['610', 'kW / peak output', 'Twin-motor drive'],
  ['1,480', 'kg / target mass', 'Target curb weight'],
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
<meta property="og:description" content="A grand tourer for the way you feel. A fictional automotive concept.">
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
<noscript><a href="#request">Request a demo</a></noscript>
</header>
<dialog id="menu" aria-label="Menu">
<div class="menu-bar">${logo}${languages}<button autofocus aria-label="Close menu">Close ×</button></div>
<nav aria-label="Mobile chapters"><a href="#intention">The intention</a>${links}<a href="#archive">Gallery</a>${request}</nav>
</dialog>
<main id="main" tabindex="-1">
<section id="arrival" aria-labelledby="headline">
<div class="scene">
<picture><source media="(max-width: 700px)" srcset="${sources('hero-mobile')}" sizes="100vw" width="1122" height="1402">
${photo('hero', '100vw', true)}</picture>
<div class="title">
<p class="label"><span class="wide">001 &nbsp;—&nbsp; KINETIC R01 / Concept</span><span class="narrow">001 / KINETIC R01</span></p>
<h1 id="headline"><span>Beyond</span> <span>the road.</span></h1>
<p>A grand tourer for the way you feel.</p>
</div></div>
<div class="chapter"><p class="label">Frame 01 &nbsp;/&nbsp; The arrival</p><a class="cta" href="#intention">Explore the R01</a></div>
</section>
<section id="intention">
<p class="label">02 / The intention</p>
<h2>The road is<br> not the limit.</h2>
<p>We make one machine for one feeling: the moment the world falls away. R01 is a study in precision, restraint and movement.</p>
</section>
<section id="engineering" class="dark">
<p class="label">03 / Engineered for the feeling <span class="wide">01 &nbsp;·&nbsp; Engineering study</span></p>
<h2>Measured <br class="narrow">in motion.</h2>
<dl>${metrics.map(([value, unit, label]) => `<div><dt><span class="label">${unit}</span><span class="wide">${label}</span></dt><dd>${value}</dd></div>`).join('')}</dl>
${photo('profile')}
<p class="label disclaimer"><span class="wide">Illustrative engineering targets &nbsp;·&nbsp; Fictional vehicle, not verified results</span><span class="narrow">Fictional engineering targets</span></p>
</section>
<section id="form">
<p class="label">04 / Explore the form</p>
<h2>Sculpted <br class="narrow">by air.</h2>
<div id="angles">
<div id="view" role="tabpanel" aria-labelledby="studio" tabindex="0">
<div class="stage">${photo('studio', '92vw')}</div>
<div class="controls"><span class="caption" aria-live="polite">01 / Studio ¾</span><div class="steps" hidden>${controls('angle')}</div></div>
</div>
<div role="tablist" aria-label="Exterior angle" hidden>
${angles.map((key, i) => `<button role="tab" id="${key}" aria-controls="view" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${number(i)} / ${key}</button>`).join('')}
</div></div>
<p>A continuous shoulder line. A recessed intake. A silhouette that looks in motion even when still.</p>
</section>
<section id="signature">
<p class="label">05 / The signature</p>
<div>${['detail', 'wheel'].map((key, i) => `<figure>${photo(key, `(max-width:700px) 90vw, ${i ? 37 : 55}vw`)}<figcaption class="label">${number(i)} / ${photos[key].title}</figcaption></figure>`).join('')}</div>
<h2>Nothing accidental.</h2>
</section>
<section id="cockpit" class="dark">
<p class="label">06 / The cockpit</p>
<h2>The world, <br class="narrow">outside.</h2>
<div class="cabin">
${photo('interior', '(max-width:700px) 100vw, 64vw')}
<div>${photo('dashboard', '(max-width:700px) 90vw, 28vw')}
<p>A cabin drawn around the driver.<br>No distraction. No excess.</p>
<p class="label"><span class="wide">Bespoke / </span>Garnet leather<span class="narrow"> / Brushed titanium</span></p>
</div></div>
</section>
<section id="materials">
<p class="label">07 / Material truth</p>
<div>${photo('materials', '(max-width:700px) 90vw, 48vw')}
<div><h2>Touch the<br> thought.</h2>
<p>Brushed titanium. Open carbon weave.<br>Deep garnet leather, stitched by hand.<br>Real surfaces, honest texture.</p></div></div>
</section>
<section id="motion" class="dark">
${photo('motion', '(max-width:700px) 194vw, 100vw')}
<p class="label">08 / The moment</p>
<h2>Stillness is only <br class="narrow">the beginning.</h2>
</section>
<section id="road">
<div><p class="label">09 / The long way home</p>
<h2><span class="wide">Take the<br>road less<br>expected.</span><span class="narrow">Take the road<br>less expected.</span></h2>
<p class="wide">The point is never just where you arrive. It is the way the road changes you along the way.</p></div>
${photo('road', '(max-width:700px) 90vw, 65vw')}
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
<p>Register your interest in the R01.<br>A concept experience. Form is local only.</p></div>
<form autocomplete="off" novalidate>
<label for="name" class="label">Name</label>
<input id="name" aria-describedby="name-error" required pattern=".*\\S.*" maxlength="100" placeholder="Your name" ><small id="name-error"></small>
<label for="email" class="label">Email</label>
<input id="email" aria-describedby="email-error" type="email" required maxlength="254" placeholder="you@example.com"><small id="email-error"></small>
<label for="interest" class="label">Interest</label>
<select id="interest" aria-describedby="interest-error" required>
<option value="">Choose experience</option><option value="design">Design walkthrough</option><option value="engineering">Engineering study</option><option value="cockpit">Cockpit tour</option>
</select><small id="interest-error"></small>
<button class="cta" disabled>Request a demo</button>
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
<div class="stage"></div>
<div class="controls"><span class="caption" aria-live="polite"></span><div class="steps">${controls('frame')}</div></div>
</dialog>
</body></html>`
await mkdir('dist', { recursive: true })
await cp('assets', 'dist/assets', { recursive: true })
for (const file of ['app.js', 'style.css', 'frames.js', 'locale.js'])
  await cp(`src/${file}`, `dist/${file}`)
await writeFile('dist/index.html', html)
