<script setup lang="ts">
/**
 * <CoreLoop> — the course's built-in "video".
 * An animated, narrated walkthrough of a game's core loop: nodes arranged on a ring,
 * a token travels from step to step while captions (and optional voice narration) explain each one.
 *
 * Usage in markdown:
 *   <CoreLoop title="..." center="Platformer loop" :steps="[{ label, icon, say }, ...]" />
 * See docs/SPEC.md for the data format.
 */
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

interface Step {
  label: string // ≤ 18 chars, shown in the node
  icon?: string // one emoji
  say: string // caption + narration, plain text
}

const props = withDefaults(defineProps<{ title?: string; center?: string; steps: Step[] }>(), {
  title: 'Core loop walkthrough',
  center: 'Core loop',
})

const W = 760
const H = 440
const CX = W / 2
const CY = H / 2
const RX = 270
const RY = 160
const NW = 150 // node width
const NH = 46 // node height

const current = ref(-1) // -1 = not started
const playing = ref(false)
const narrate = ref(false)
const repeat = ref(false)
const speed = ref(1)
const showTranscript = ref(false)
const canSpeak = ref(false)
const lap = ref(1)
let timer: ReturnType<typeof setTimeout> | undefined
let runToken = 0

const n = computed(() => props.steps.length)
const angleOf = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / n.value
const pt = (a: number) => ({ x: CX + RX * Math.cos(a), y: CY + RY * Math.sin(a) })
const nodes = computed(() => props.steps.map((_, i) => pt(angleOf(i))))

function inside(p: { x: number; y: number }, c: { x: number; y: number }) {
  return Math.abs(p.x - c.x) < NW / 2 + 8 && Math.abs(p.y - c.y) < NH / 2 + 8
}

// Arc from node i to node i+1 along the ellipse, trimmed so it starts/ends outside the node boxes.
const arcs = computed(() =>
  props.steps.map((_, i) => {
    const j = (i + 1) % n.value
    const a1 = angleOf(i)
    const a2 = angleOf(i) + (2 * Math.PI) / n.value
    const step = (a2 - a1) / 200
    let s = a1
    while (s < a2 && inside(pt(s), nodes.value[i])) s += step
    let e = a2
    while (e > s && inside(pt(e), nodes.value[j])) e -= step
    const p1 = pt(s)
    const p2 = pt(e)
    return `M${p1.x.toFixed(1)},${p1.y.toFixed(1)} A${RX},${RY} 0 0 1 ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`
  }),
)

function stepDuration(i: number) {
  const text = props.steps[i]?.say ?? ''
  return Math.max(2800, text.length * 60) / speed.value
}

function pickVoice(): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang?.toLowerCase().startsWith('en'))
  return (
    voices.find((v) => /natural|neural|google us|samantha|aria|jenny/i.test(v.name)) ??
    voices.find((v) => v.default) ??
    voices[0]
  )
}

function speak(text: string, onEnd: () => void) {
  const synth = window.speechSynthesis
  synth.cancel()
  const u = new SpeechSynthesisUtterance(text)
  const v = pickVoice()
  if (v) u.voice = v
  u.rate = Math.min(2, Math.max(0.6, speed.value))
  u.onend = onEnd
  u.onerror = onEnd
  synth.speak(u)
}

function stopAudio() {
  if (canSpeak.value) window.speechSynthesis.cancel()
}

function clear() {
  if (timer) clearTimeout(timer)
  timer = undefined
  runToken++
  stopAudio()
}

function show(i: number) {
  clear()
  current.value = Math.max(0, Math.min(n.value - 1, i))
  if (playing.value) schedule()
}

function schedule() {
  const token = ++runToken
  const advance = () => {
    if (token !== runToken || !playing.value) return
    if (current.value >= n.value - 1) {
      if (!repeat.value) {
        playing.value = false
        return
      }
      lap.value++
      current.value = 0
    } else current.value++
    schedule()
  }
  if (narrate.value && canSpeak.value) {
    speak(props.steps[current.value].say, () => {
      timer = setTimeout(advance, 450)
    })
  } else {
    timer = setTimeout(advance, stepDuration(current.value))
  }
}

function play() {
  if (current.value >= n.value - 1 || current.value < 0) {
    current.value = 0
    lap.value = 1
  }
  playing.value = true
  clear()
  schedule()
}
function pause() {
  playing.value = false
  clear()
}
function toggle() {
  playing.value ? pause() : play()
}
function next() {
  show(current.value + 1)
}
function prev() {
  show(current.value - 1)
}
function restart() {
  lap.value = 1
  playing.value = true
  show(0)
}
function setNarrate(e: Event) {
  narrate.value = (e.target as HTMLInputElement).checked
  if (playing.value) {
    clear()
    schedule()
  } else stopAudio()
}

function onKey(e: KeyboardEvent) {
  if (e.key === ' ' || e.key === 'k') {
    e.preventDefault()
    toggle()
  } else if (e.key === 'ArrowRight') {
    e.preventDefault()
    next()
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    prev()
  }
}

onMounted(() => {
  canSpeak.value = typeof window !== 'undefined' && 'speechSynthesis' in window
  if (canSpeak.value) window.speechSynthesis.getVoices() // warm up voice list
})
onBeforeUnmount(clear)

const caption = computed(() =>
  current.value < 0 ? 'Press ▶ to play the loop. Each step lights up as the token travels around it.' : props.steps[current.value].say,
)
const progress = computed(() => ((current.value + 1) / n.value) * 100)
// the arc *into* the current node, so the token visibly arrives
const incoming = computed(() => (current.value < 0 ? -1 : (current.value - 1 + n.value) % n.value))
const showIncoming = computed(() => current.value > 0 || (current.value === 0 && lap.value > 1))

function seek(e: MouseEvent) {
  const el = e.currentTarget as HTMLElement
  const ratio = (e.clientX - el.getBoundingClientRect().left) / el.clientWidth
  show(Math.floor(ratio * n.value))
}
</script>

<template>
  <figure class="cl" tabindex="0" @keydown="onKey" :aria-label="`Animated core loop: ${title}`">
    <figcaption class="cl-head">
      <span class="cl-badge">▶ CORE LOOP</span>
      <span class="cl-title">{{ title }}</span>
      <span class="cl-count" v-if="current >= 0">{{ current + 1 }} / {{ steps.length }}<template v-if="lap > 1"> · lap {{ lap }}</template></span>
    </figcaption>

    <div class="cl-stage">
      <svg :viewBox="`0 0 ${W} ${H}`" role="img" :aria-label="title">
        <defs>
          <marker id="cl-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" class="arrowhead" />
          </marker>
        </defs>

        <!-- arcs -->
        <path
          v-for="(d, i) in arcs"
          :key="'a' + i"
          :d="d"
          class="arc"
          :class="{ hot: showIncoming && i === incoming }"
          marker-end="url(#cl-arrow)"
        />

        <!-- travelling token on the incoming arc -->
        <circle
          v-if="showIncoming"
          :key="'t' + current + '-' + lap"
          r="7"
          class="token"
          :style="{ offsetPath: `path('${arcs[incoming]}')` }"
        />

        <!-- center -->
        <g class="center">
          <text :x="CX" :y="CY - 22" text-anchor="middle" class="center-kicker">{{ center }}</text>
          <text :x="CX" :y="CY + 26" text-anchor="middle" class="center-icon">
            {{ current >= 0 ? steps[current].icon ?? '●' : '🔁' }}
          </text>
          <text v-if="current >= 0" :x="CX" :y="CY + 58" text-anchor="middle" class="center-label">
            {{ steps[current].label }}
          </text>
        </g>

        <!-- nodes -->
        <g
          v-for="(s, i) in steps"
          :key="'n' + i + (i === current ? 'c' : '')"
          class="node"
          :class="{ cur: i === current, past: current >= 0 && i < current, idle: current < 0 }"
          @click="show(i)"
        >
          <rect :x="nodes[i].x - NW / 2" :y="nodes[i].y - NH / 2" :width="NW" :height="NH" rx="12" class="node-box" />
          <circle :cx="nodes[i].x - NW / 2 + 2" :cy="nodes[i].y - NH / 2 + 2" r="10" class="num-bg" />
          <text :x="nodes[i].x - NW / 2 + 2" :y="nodes[i].y - NH / 2 + 6" text-anchor="middle" class="num">{{ i + 1 }}</text>
          <text :x="nodes[i].x" :y="nodes[i].y + 5" text-anchor="middle" class="node-label">
            {{ s.icon ? s.icon + ' ' : '' }}{{ s.label }}
          </text>
        </g>
      </svg>
    </div>

    <div class="cl-caption" aria-live="polite">{{ caption }}</div>

    <div class="cl-bar" @click="seek" title="Jump to step">
      <div class="cl-bar-fill" :style="{ width: `${Math.max(0, progress)}%` }" />
    </div>

    <div class="cl-controls">
      <button @click="prev" :disabled="current <= 0" aria-label="Previous step">⏮</button>
      <button class="primary" @click="toggle" :aria-label="playing ? 'Pause' : 'Play'">
        {{ playing ? '⏸ Pause' : current >= steps.length - 1 ? '↺ Replay' : '▶ Play' }}
      </button>
      <button @click="next" :disabled="current >= steps.length - 1" aria-label="Next step">⏭</button>
      <button @click="restart" aria-label="Restart">↺</button>
      <label class="cl-opt" title="Keep going around the loop, the way a player does">
        <input type="checkbox" v-model="repeat" /> 🔁 Loop
      </label>
      <label class="cl-opt" v-if="canSpeak" title="Read captions aloud using your browser's voice">
        <input type="checkbox" :checked="narrate" @change="setNarrate" /> 🔊 Narrate
      </label>
      <label class="cl-opt">
        Speed
        <select v-model.number="speed">
          <option :value="0.75">0.75×</option>
          <option :value="1">1×</option>
          <option :value="1.25">1.25×</option>
          <option :value="1.5">1.5×</option>
        </select>
      </label>
      <button class="link" @click="showTranscript = !showTranscript">
        {{ showTranscript ? 'Hide' : 'Show' }} transcript
      </button>
    </div>

    <ol v-if="showTranscript" class="cl-transcript">
      <li v-for="(s, i) in steps" :key="i" :class="{ active: i === current }" @click="show(i)">
        <strong>{{ s.label }}.</strong> {{ s.say }}
      </li>
    </ol>
  </figure>
</template>

<style scoped>
.cl {
  margin: 24px 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
  overflow: hidden;
  outline: none;
}
.cl:focus-visible {
  box-shadow: 0 0 0 2px var(--vp-c-brand-1);
}
.cl-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--vp-c-divider);
  font-size: 14px;
}
.cl-badge {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--vp-c-white);
  background: var(--vp-c-brand-1);
  padding: 2px 8px;
  border-radius: 999px;
}
.cl-title {
  font-weight: 600;
  flex: 1 1 220px;
  min-width: 0;
}
@media (max-width: 520px) {
  .cl-head .cl-title {
    order: 3;
    flex-basis: 100%;
  }
}
.cl-count {
  color: var(--vp-c-text-2);
  font-variant-numeric: tabular-nums;
}
.cl-stage {
  overflow-x: auto;
  padding: 6px 8px 0;
  background: var(--vp-c-bg);
}
.cl-stage svg {
  width: 100%;
  min-width: 540px;
  height: auto;
  display: block;
  font-family: var(--vp-font-family-base);
}
.arc {
  fill: none;
  stroke: var(--vp-c-divider);
  stroke-width: 2.5;
  transition: stroke 0.3s;
}
.arc.hot {
  stroke: var(--vp-c-brand-1);
  stroke-width: 3;
}
.arrowhead {
  fill: var(--vp-c-text-3);
}
.token {
  fill: var(--vp-c-accent, #f97316);
  offset-distance: 100%;
  animation: cl-travel 0.9s ease-in-out forwards;
}
@keyframes cl-travel {
  from { offset-distance: 0%; }
  to { offset-distance: 100%; }
}
.center-kicker {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  fill: var(--vp-c-text-2);
}
.center-icon {
  font-size: 44px;
}
.center-label {
  font-size: 15px;
  font-weight: 600;
  fill: var(--vp-c-text-1);
}
.node {
  cursor: pointer;
  transition: opacity 0.3s;
}
.node.idle,
.node.past {
  opacity: 0.55;
}
.node-box {
  fill: var(--vp-c-bg-soft);
  stroke: var(--vp-c-divider);
  stroke-width: 1.5;
  transition: fill 0.3s, stroke 0.3s;
}
.node:hover .node-box {
  stroke: var(--vp-c-brand-2);
}
.node.cur .node-box {
  fill: var(--vp-c-brand-soft);
  stroke: var(--vp-c-brand-1);
  stroke-width: 2.5;
}
.node.cur {
  animation: cl-pop 0.45s ease-out;
  transform-box: fill-box;
  transform-origin: center;
}
.node-label {
  font-size: 14px;
  font-weight: 600;
  fill: var(--vp-c-text-1);
}
.num-bg {
  fill: var(--vp-c-default-soft);
  stroke: var(--vp-c-bg);
  stroke-width: 2;
}
.num {
  font-size: 10.5px;
  font-weight: 700;
  fill: var(--vp-c-text-2);
}
.node.cur .num-bg {
  fill: var(--vp-c-brand-1);
}
.node.cur .num {
  fill: var(--vp-c-white);
}
@keyframes cl-pop {
  0% { transform: scale(0.94); }
  60% { transform: scale(1.04); }
  100% { transform: scale(1); }
}
@media (prefers-reduced-motion: reduce) {
  .node.cur { animation: none; }
  .token { display: none; }
}

.cl-caption {
  min-height: 64px;
  padding: 12px 16px;
  font-size: 15px;
  line-height: 1.55;
  border-top: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}
.cl-bar {
  height: 6px;
  background: var(--vp-c-default-soft);
  cursor: pointer;
}
.cl-bar-fill {
  height: 100%;
  background: var(--vp-c-brand-1);
  transition: width 0.3s;
}
.cl-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  font-size: 13px;
}
.cl-controls button {
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 4px 10px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 13px;
}
.cl-controls button:hover:not(:disabled) {
  border-color: var(--vp-c-brand-1);
}
.cl-controls button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.cl-controls button.primary {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-white);
  font-weight: 600;
  min-width: 96px;
}
.cl-controls button.link {
  border: none;
  background: none;
  color: var(--vp-c-brand-1);
  margin-left: auto;
}
.cl-opt {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--vp-c-text-2);
}
.cl-opt select {
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  padding: 2px 4px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
}
.cl-transcript {
  margin: 0 !important;
  padding: 12px 16px 14px 40px !important;
  border-top: 1px solid var(--vp-c-divider);
  font-size: 14px;
}
.cl-transcript li {
  cursor: pointer;
  color: var(--vp-c-text-2);
}
.cl-transcript li.active {
  color: var(--vp-c-text-1);
}
</style>
