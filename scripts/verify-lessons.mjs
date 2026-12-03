// Checks that every lesson in docs/.vitepress/course.ts exists, every module has a SPEC.md,
// and every lesson contains the required building blocks.
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const src = readFileSync('docs/.vitepress/course.ts', 'utf8')
const modules = [...src.matchAll(/id: '(\d\d)',[\s\S]*?base: '([^']+)',[\s\S]*?lessons: \[([\s\S]*?)\n    \]/g)].map(
  (m) => ({ id: m[1], base: m[2], slugs: [...m[3].matchAll(/slug: '([^']+)'/g)].map((s) => s[1]) }),
)

let problems = 0
const warn = (msg) => {
  problems++
  console.log('✘ ' + msg)
}

for (const m of modules) {
  const dir = join('docs', m.base)
  if (!existsSync(join(dir, 'SPEC.md'))) warn(`${dir}SPEC.md missing`)
  for (const slug of m.slugs) {
    const file = join(dir, `${slug}.md`)
    if (!existsSync(file)) {
      warn(`${file} missing`)
      continue
    }
    const t = readFileSync(file, 'utf8')
    const isLesson = /^\d\d-/.test(slug) && m.id !== '13'
    if (isLesson) {
      if (!t.includes('<CoreLoop')) warn(`${file}: no <CoreLoop> walkthrough`)
      if (!t.includes('<GenreRadar')) warn(`${file}: no <GenreRadar>`)
      if (!t.includes('<Quiz')) warn(`${file}: no <Quiz>`)
      if (!/## Key takeaways/i.test(t)) warn(`${file}: no "Key takeaways" section`)
      const words = t.split(/\s+/).length
      if (words < 900) warn(`${file}: only ${words} words`)
    }
    if (slug === 'lab' && !t.includes('<Worksheet')) warn(`${file}: no <Worksheet>`)
    // component attributes must not contain blank lines (markdown-it would break the HTML block)
    for (const c of t.matchAll(/<(CoreLoop|GenreRadar|Quiz|Worksheet)\b[\s\S]*?\/>/g)) {
      if (/\n\s*\n/.test(c[0])) warn(`${file}: blank line inside <${c[1]}>`)
    }
  }
}
console.log(problems ? `\n${problems} problem(s)` : `✔ ${modules.length} modules look complete`)
process.exit(problems ? 1 : 0)
