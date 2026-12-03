import { ref, computed } from 'vue'
import { useRoute, useData } from 'vitepress'
import { allLessons, modules } from '../course'

const KEY = 'vgg-progress-v1'
const done = ref<Set<string>>(new Set())
let loaded = false

function load() {
  if (loaded || typeof window === 'undefined') return
  loaded = true
  try {
    const raw = window.localStorage.getItem(KEY)
    if (raw) done.value = new Set(JSON.parse(raw))
  } catch {
    /* storage unavailable: progress just won't persist */
  }
  window.addEventListener('storage', (e) => {
    if (e.key === KEY && e.newValue) done.value = new Set(JSON.parse(e.newValue))
  })
}

function save() {
  try {
    window.localStorage.setItem(KEY, JSON.stringify([...done.value]))
  } catch {
    /* ignore */
  }
}

/** Normalize a route path (with base, .html, trailing index) to a course path like '/modules/01-action/lab'. */
export function normalize(path: string, base: string): string {
  let p = decodeURI(path)
  if (base !== '/' && p.startsWith(base)) p = '/' + p.slice(base.length)
  p = p.replace(/\.html$/, '').replace(/index$/, '')
  return p || '/'
}

export function useProgress() {
  load()
  const route = useRoute()
  const { site } = useData()

  const currentPath = computed(() => normalize(route.path, site.value.base))
  const currentIndex = computed(() => allLessons.findIndex((l) => l.path === currentPath.value))
  const current = computed(() => (currentIndex.value >= 0 ? allLessons[currentIndex.value] : undefined))
  const next = computed(() => (currentIndex.value >= 0 ? allLessons[currentIndex.value + 1] : undefined))

  const isDone = (path: string) => done.value.has(path)
  function toggle(path: string) {
    const s = new Set(done.value)
    s.has(path) ? s.delete(path) : s.add(path)
    done.value = s
    save()
  }
  function resetAll() {
    done.value = new Set()
    save()
  }

  const moduleStats = computed(() =>
    modules.map((m) => {
      const lessons = allLessons.filter((l) => l.module.id === m.id)
      const completed = lessons.filter((l) => done.value.has(l.path)).length
      return { module: m, total: lessons.length, completed, firstOpen: lessons.find((l) => !done.value.has(l.path)) }
    }),
  )
  const totals = computed(() => ({
    total: allLessons.length,
    completed: allLessons.filter((l) => done.value.has(l.path)).length,
  }))
  const resume = computed(() => allLessons.find((l) => !done.value.has(l.path)))

  return { currentPath, current, next, isDone, toggle, resetAll, moduleStats, totals, resume }
}
