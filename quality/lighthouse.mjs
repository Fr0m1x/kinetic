import { mkdir, writeFile } from 'node:fs/promises'
import lighthouse from 'lighthouse'
import { launch } from 'chrome-launcher'
import { serve, url } from './server.mjs'

const server = serve()
const chrome = process.env.QA_PORT
  ? null
  : await launch({ chromePath: process.env.CHROME_PATH, chromeFlags: ['--headless'] })
try {
  await mkdir('evidence', { recursive: true })
  const { lhr, report } = await lighthouse(url, {
    port: chrome?.port ?? Number(process.env.QA_PORT),
    output: ['json', 'html'],
    onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
  })
  await writeFile('evidence/lighthouse.json', report[0])
  await writeFile('evidence/lighthouse.html', report[1])
  if (lhr.runtimeError) throw Error(lhr.runtimeError.message)
  console.log(lhr.lighthouseVersion, lhr.finalDisplayedUrl)
  for (const [name, category] of Object.entries(lhr.categories))
    console.log(name, Math.round(category.score * 100))
  for (const name of ['largest-contentful-paint', 'cumulative-layout-shift', 'total-blocking-time'])
    console.log(name, lhr.audits[name].displayValue)
  for (const key of ['performance', 'accessibility', 'best-practices', 'seo']) {
    if (!(lhr.categories[key]?.score >= 0.9)) throw Error(`Lighthouse ${key} below 90`)
  }
} finally {
  await chrome?.kill()
  server.close()
}
