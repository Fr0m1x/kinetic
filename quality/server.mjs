import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname } from 'node:path'

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.woff': 'font/woff',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
}
export const url = 'http://127.0.0.1:4174/kinetic/'
export function serve() {
  return createServer(async (req, res) => {
    const path = req.url.split('?')[0]
    if (path === '/' || path === '/kinetic')
      return res.writeHead(302, { Location: '/kinetic/' }).end()
    const file = path === '/kinetic/' ? 'index.html' : path.slice('/kinetic/'.length)
    if (
      path.startsWith('/kinetic/') &&
      /^[a-z0-9_/-]+\.[a-z0-9]+$/i.test(file) &&
      types[extname(file)]
    ) {
      try {
        const bytes = await readFile(`dist/${file}`)
        return res
          .writeHead(200, { 'Content-Type': types[extname(file)], 'Content-Length': bytes.length })
          .end(bytes)
      } catch {
        /* Missing asset */
      }
    }
    res.writeHead(404).end()
  }).listen(4174, '127.0.0.1')
}
if (import.meta.main) {
  serve()
  console.log(url)
}
