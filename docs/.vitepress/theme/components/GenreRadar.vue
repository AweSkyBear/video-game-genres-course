<script setup lang="ts">
/**
 * <GenreRadar> — a genre's "DNA" on six axes, 0–5 each. Overlay up to 4 genres to compare them.
 *
 *   <GenreRadar title="Platformer vs Metroidvania" :genres="[
 *     { name: 'Platformer', values: [5, 1, 1, 2, 2, 1] },
 *     { name: 'Metroidvania', values: [4, 2, 2, 5, 4, 1] },
 *   ]" />
 *
 * Default axes (in order): Reflexes, Strategy, Story, Exploration, Progression, Social.
 * Pass :axes to override (keep 5–7 axes).
 */
import { computed, ref } from 'vue'

interface Genre {
  name: string
  values: number[]
}
const props = withDefaults(defineProps<{ title?: string; genres: Genre[]; axes?: string[]; max?: number }>(), {
  title: 'Genre DNA',
  axes: () => ['Reflexes', 'Strategy', 'Story', 'Exploration', 'Progression', 'Social'],
  max: 5,
})

const S = 360
const C = S / 2
const R = 120
const hidden = ref<Set<number>>(new Set())
const hover = ref<number | null>(null)

const angle = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / props.axes.length
const point = (i: number, v: number) => {
  const r = (Math.max(0, Math.min(props.max, v)) / props.max) * R
  return [C + r * Math.cos(angle(i)), C + r * Math.sin(angle(i))]
}
const rings = computed(() =>
  Array.from({ length: props.max }, (_, k) =>
    props.axes.map((_, i) => point(i, k + 1).map((n) => n.toFixed(1)).join(',')).join(' '),
  ),
)
const polys = computed(() =>
  props.genres.map((g) => props.axes.map((_, i) => point(i, g.values[i] ?? 0).map((n) => n.toFixed(1)).join(',')).join(' ')),
)
const labels = computed(() =>
  props.axes.map((a, i) => {
    const cos = Math.cos(angle(i))
    const sin = Math.sin(angle(i))
    const r = R + 14
    const x = C + r * cos
    // push top labels up and bottom labels down so they clear the outer ring
    const y = C + r * sin + (sin < -0.5 ? -2 : sin > 0.5 ? 12 : 4)
    return { a, x, y, anchor: Math.abs(cos) < 0.2 ? 'middle' : cos > 0 ? 'start' : 'end' }
  }),
)

function toggle(i: number) {
  const s = new Set(hidden.value)
  s.has(i) ? s.delete(i) : s.add(i)
  if (s.size === props.genres.length) return // keep at least one visible
  hidden.value = s
}
</script>

<template>
  <figure class="gr">
    <figcaption>
      <span class="badge">🧬 GENRE DNA</span>
      <span class="t">{{ title }}</span>
    </figcaption>
    <div class="body">
      <svg :viewBox="`0 0 ${S} ${S}`" role="img" :aria-label="`${title}: radar chart`">
        <polygon v-for="(r, k) in rings" :key="'r' + k" :points="r" class="ring" />
        <line
          v-for="(_, i) in axes"
          :key="'x' + i"
          :x1="C"
          :y1="C"
          :x2="point(i, max)[0]"
          :y2="point(i, max)[1]"
          class="spoke"
        />
        <text v-for="l in labels" :key="l.a" :x="l.x" :y="l.y" :text-anchor="l.anchor" class="axis">{{ l.a }}</text>
        <g v-for="(p, gi) in polys" :key="'g' + gi">
          <polygon
            v-if="!hidden.has(gi)"
            :points="p"
            class="shape"
            :class="[`c${gi % 4}`, { dim: hover !== null && hover !== gi }]"
          />
        </g>
        <g v-for="(g, gi) in genres" :key="'d' + gi">
          <template v-if="!hidden.has(gi) && (hover === null || hover === gi)">
            <circle
              v-for="(v, i) in g.values"
              :key="i"
              :cx="point(i, v)[0]"
              :cy="point(i, v)[1]"
              r="3.5"
              class="dot"
              :class="`c${gi % 4}`"
            />
          </template>
        </g>
      </svg>
      <ul class="legend">
        <li
          v-for="(g, gi) in genres"
          :key="g.name"
          :class="{ off: hidden.has(gi) }"
          @mouseenter="hover = gi"
          @mouseleave="hover = null"
        >
          <button @click="toggle(gi)" :aria-pressed="!hidden.has(gi)">
            <span class="sw" :class="`c${gi % 4}`" />{{ g.name }}
          </button>
        </li>
      </ul>
    </div>
    <details class="data">
      <summary>Show as table</summary>
      <table>
        <thead>
          <tr>
            <th>Genre</th>
            <th v-for="a in axes" :key="a">{{ a }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="g in genres" :key="g.name">
            <td>{{ g.name }}</td>
            <td v-for="(a, i) in axes" :key="a">{{ g.values[i] ?? 0 }}</td>
          </tr>
        </tbody>
      </table>
    </details>
  </figure>
</template>

<style scoped>
.gr {
  margin: 24px 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
  overflow: hidden;
}
figcaption {
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;
  padding: 10px 14px;
  border-bottom: 1px solid var(--vp-c-divider);
  font-size: 14px;
}
.badge {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  background: var(--gg-series-1);
  color: #fff;
  padding: 2px 8px;
  border-radius: 999px;
}
.t {
  font-weight: 600;
}
.body {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px 24px;
  padding: 8px 16px;
  background: var(--vp-c-bg);
}
svg {
  width: 100%;
  max-width: 400px;
  height: auto;
  overflow: visible;
  font-family: var(--vp-font-family-base);
}
.ring {
  fill: none;
  stroke: var(--vp-c-divider);
  stroke-width: 1;
}
.spoke {
  stroke: var(--vp-c-divider);
  stroke-width: 1;
}
.axis {
  font-size: 12.5px;
  font-weight: 600;
  fill: var(--vp-c-text-2);
}
.shape {
  stroke-width: 2.5;
  stroke-linejoin: round;
  fill-opacity: 0.16;
  transition: opacity 0.2s;
}
.shape.dim {
  opacity: 0.2;
}
.dot {
  stroke: var(--vp-c-bg);
  stroke-width: 1.5;
}
.c0 { stroke: var(--gg-series-1); fill: var(--gg-series-1); }
.c1 { stroke: var(--gg-series-2); fill: var(--gg-series-2); }
.c2 { stroke: var(--gg-series-3); fill: var(--gg-series-3); }
.c3 { stroke: var(--gg-series-4); fill: var(--gg-series-4); }
.dot.c0, .dot.c1, .dot.c2, .dot.c3 { stroke: var(--vp-c-bg); }
.shape.c0, .shape.c1, .shape.c2, .shape.c3 { fill-opacity: 0.16; }
.legend {
  list-style: none;
  padding: 0 !important;
  margin: 0 !important;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.legend li {
  margin: 0 !important;
}
.legend button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  padding: 4px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
}
.legend li.off button {
  opacity: 0.45;
  text-decoration: line-through;
}
.sw {
  width: 12px;
  height: 12px;
  border-radius: 3px;
  display: inline-block;
}
.sw.c0 { background: var(--gg-series-1); }
.sw.c1 { background: var(--gg-series-2); }
.sw.c2 { background: var(--gg-series-3); }
.sw.c3 { background: var(--gg-series-4); }
.data {
  padding: 8px 14px 10px;
  font-size: 13px;
}
.data summary {
  cursor: pointer;
  color: var(--vp-c-brand-1);
}
.data table {
  margin: 8px 0 0 !important;
  font-size: 13px;
}
</style>
