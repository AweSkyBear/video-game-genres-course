// Verifies every <VideoEmbed id="..."> in docs/ points at a real, embeddable YouTube video.
// Usage: node scripts/verify-videos.mjs            (scan all docs)
//        node scripts/verify-videos.mjs ID1 ID2   (check specific IDs)
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.name === 'node_modules' || e.name.startsWith('.')) continue
    const p = join(dir, e.name)
    if (e.isDirectory()) yield* walk(p)
    else if (p.endsWith('.md') && !p.endsWith('SPEC.md')) yield p // SPECs hold template placeholders
  }
}

async function check(id) {
  const url = `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent('https://www.youtube.com/watch?v=' + id)}`
  const res = await fetch(url)
  if (!res.ok) return { id, ok: false, status: res.status }
  const j = await res.json()
  return { id, ok: true, title: j.title, author: j.author_name }
}

const args = process.argv.slice(2)
const found = new Map()
if (args.length) args.forEach((id) => found.set(id, ['(cli)']))
else {
  for await (const f of walk('docs')) {
    const text = await readFile(f, 'utf8')
    for (const m of text.matchAll(/<VideoEmbed[^>]*\sid="([^"]+)"/g)) {
      found.set(m[1], [...(found.get(m[1]) ?? []), f])
    }
  }
}

let bad = 0
for (const [id, files] of found) {
  const r = await check(id)
  if (r.ok) console.log(`✔ ${id}  ${r.title} — ${r.author}`)
  else {
    bad++
    console.log(`✘ ${id}  HTTP ${r.status}  in ${files.join(', ')}`)
  }
}
console.log(`\n${found.size - bad}/${found.size} videos OK`)
process.exit(bad ? 1 : 0)
