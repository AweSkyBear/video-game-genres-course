<script setup lang="ts">
/**
 * <Worksheet id="01-action" title="..." :prompts="[{ q: 'Question', hint: 'optional hint' }]" />
 * Play Lab notes. Answers are saved in this browser (localStorage) and can be copied as Markdown.
 */
import { onMounted, reactive, ref, watch } from 'vue'

interface Prompt {
  q: string
  hint?: string
}
const props = withDefaults(defineProps<{ id: string; title?: string; prompts: Prompt[] }>(), {
  title: 'Play Lab worksheet',
})

const KEY = `vgg-worksheet-${props.id}`
const answers = reactive<Record<number, string>>({})
const copied = ref(false)

onMounted(() => {
  try {
    const raw = window.localStorage.getItem(KEY)
    if (raw) Object.assign(answers, JSON.parse(raw))
  } catch {
    /* storage unavailable: notes just won't persist */
  }
})
watch(answers, () => {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(answers))
  } catch {
    /* ignore */
  }
})

function asMarkdown() {
  return [`# ${props.title}`, '', ...props.prompts.flatMap((p, i) => [`## ${i + 1}. ${p.q}`, '', answers[i]?.trim() || '_(no answer yet)_', ''])].join('\n')
}
async function copy() {
  try {
    await navigator.clipboard.writeText(asMarkdown())
    copied.value = true
    setTimeout(() => (copied.value = false), 1800)
  } catch {
    alert('Copy failed — select the text manually instead.')
  }
}
function clearAll() {
  if (!confirm('Clear all answers on this worksheet?')) return
  for (const k of Object.keys(answers)) delete answers[Number(k)]
}
</script>

<template>
  <section class="ws">
    <header>
      <span class="badge">📝 WORKSHEET</span>
      <strong>{{ title }}</strong>
      <span class="saved">Saved in this browser</span>
    </header>
    <ol>
      <li v-for="(p, i) in prompts" :key="i">
        <label :for="`${id}-${i}`" class="q" v-html="p.q" />
        <p v-if="p.hint" class="hint" v-html="p.hint" />
        <textarea :id="`${id}-${i}`" v-model="answers[i]" rows="3" placeholder="Your notes…" />
      </li>
    </ol>
    <footer>
      <button class="primary" @click="copy">{{ copied ? '✔ Copied' : 'Copy as Markdown' }}</button>
      <button @click="clearAll">Clear</button>
    </footer>
  </section>
</template>

<style scoped>
.ws {
  margin: 28px 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  padding: 14px 18px;
  background: var(--vp-c-bg-soft);
}
header {
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;
}
.badge {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  background: var(--gg-series-2);
  color: #fff;
  padding: 2px 8px;
  border-radius: 999px;
}
.saved {
  margin-left: auto;
  font-size: 12px;
  color: var(--vp-c-text-3);
}
ol {
  padding-left: 20px !important;
}
li {
  margin: 16px 0 !important;
}
.q {
  display: block;
  font-weight: 600;
  margin-bottom: 4px;
}
.hint {
  margin: 0 0 6px !important;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
textarea {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font: inherit;
  font-size: 14px;
  resize: vertical;
}
textarea:focus {
  outline: none;
  border-color: var(--vp-c-brand-1);
}
footer {
  display: flex;
  gap: 10px;
}
footer button {
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 6px 14px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 14px;
}
footer button.primary {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-white);
  font-weight: 600;
}
</style>
