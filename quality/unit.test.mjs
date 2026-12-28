import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { cycle, angles, frames, photos, sources } from '../src/frames.js'

test('both controls loop through each shot once and reverse at the boundary', () => {
  for (const list of [angles, frames]) {
    const count = list.length
    assert.equal(cycle(-1, count), count - 1)
    assert.equal(cycle(count, count), 0)
    assert.equal(new Set(list).size, count)
    assert.deepEqual(
      list.map((_, i) => list[cycle(i + count * 2, count)]),
      list,
    )
  }
  assert.deepEqual(angles, ['studio', 'front', 'profile', 'rear'])
})
test('every frame has three real sources and text alternatives', () => {
  assert.equal(frames.length, 13)
  const files = frames.flatMap((key) => {
    assert.ok(photos[key].alt && photos[key].title)
    return sources(key)
      .split(', ')
      .map((pair) => pair.split(' ')[0].split('/').pop())
  })
  assert.deepEqual(files.sort(), readdirSync('dist/assets/web').sort())
})
test('static document works under a subpath and has valid destinations', () => {
  const html = readFileSync('dist/index.html', 'utf8')
  assert.equal(html.match(/<section\b/g)?.length, 11)
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(html.includes(`id="${id}"`), id)
  assert.doesNotMatch(html, /(?:src|href)="\//)
  assert.doesNotMatch(html, /<(?:input|select) [^>]*name=/)
  assert.match(html, /form-action 'none'/)
})

test('local form and gallery keep their accessible static fallback', () => {
  const html = readFileSync('dist/index.html', 'utf8')
  assert.match(html, /<button class="cta" disabled>Demo request \(local\)<\/button>/)
  assert.match(html, /Nothing is sent or saved\./)
  assert.match(html, /<form autocomplete="off" novalidate>/)
  assert.match(html, /connect-src 'none'/)
  assert.equal(html.match(/<dialog /g)?.length, 2)
  assert.match(html, /class="strip" role="group" aria-label="Gallery thumbnails"/)
})
