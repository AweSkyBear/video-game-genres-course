<script setup lang="ts">
/**
 * <Quiz :questions="[{ q, options: [...], answer: 1, explain }]" />
 * `answer` is the zero-based index of the correct option.
 */
import { computed, reactive, ref } from 'vue'

interface Question {
  q: string
  options: string[]
  answer: number
  explain?: string
}
const props = withDefaults(defineProps<{ questions: Question[]; title?: string }>(), {
  title: 'Check your understanding',
})

const picked = reactive<Record<number, number | undefined>>({})
const checked = ref(false)

const score = computed(() => props.questions.filter((q, i) => picked[i] === q.answer).length)
const allAnswered = computed(() => props.questions.every((_, i) => picked[i] !== undefined))

function reset() {
  for (const k of Object.keys(picked)) delete picked[Number(k)]
  checked.value = false
}
function state(qi: number, oi: number) {
  if (!checked.value) return picked[qi] === oi ? 'picked' : ''
  if (oi === props.questions[qi].answer) return 'correct'
  if (picked[qi] === oi) return 'wrong'
  return ''
}
</script>

<template>
  <section class="quiz">
    <header>
      <span class="badge">QUIZ</span>
      <strong>{{ title }}</strong>
    </header>
    <ol>
      <li v-for="(q, qi) in questions" :key="qi">
        <p class="q" v-html="q.q" />
        <div class="opts">
          <button
            v-for="(o, oi) in q.options"
            :key="oi"
            :class="state(qi, oi)"
            :disabled="checked"
            @click="picked[qi] = oi"
            v-html="o"
          />
        </div>
        <p v-if="checked && q.explain" class="explain" :class="picked[qi] === q.answer ? 'ok' : 'ko'">
          <strong>{{ picked[qi] === q.answer ? '✔ Correct.' : '✘ Not quite.' }}</strong>
          <span v-html="' ' + q.explain" />
        </p>
      </li>
    </ol>
    <footer>
      <button v-if="!checked" class="primary" :disabled="!allAnswered" @click="checked = true">
        Check answers
      </button>
      <template v-else>
        <span class="score">
          You scored <strong>{{ score }} / {{ questions.length }}</strong>
          {{ score === questions.length ? '— excellent! 🎉' : '— review the explanations above.' }}
        </span>
        <button @click="reset">Try again</button>
      </template>
    </footer>
  </section>
</template>

<style scoped>
.quiz {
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
}
.badge {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  background: var(--vp-c-success-1);
  color: var(--vp-c-white);
  padding: 2px 8px;
  border-radius: 999px;
}
ol {
  padding-left: 20px !important;
}
li {
  margin: 16px 0 !important;
}
.q {
  margin: 0 0 8px !important;
  font-weight: 600;
}
.opts {
  display: grid;
  gap: 6px;
}
.opts button {
  text-align: left;
  padding: 8px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 14px;
  line-height: 1.45;
}
.opts button:hover:not(:disabled) {
  border-color: var(--vp-c-brand-1);
}
.opts button.picked {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}
.opts button.correct {
  border-color: var(--vp-c-success-1);
  background: var(--vp-c-success-soft);
}
.opts button.wrong {
  border-color: var(--vp-c-danger-1);
  background: var(--vp-c-danger-soft);
}
.opts button:disabled {
  cursor: default;
}
.explain {
  margin: 8px 0 0 !important;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 14px;
}
.explain.ok {
  background: var(--vp-c-success-soft);
}
.explain.ko {
  background: var(--vp-c-danger-soft);
}
footer {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
footer button {
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 6px 14px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
}
footer button.primary {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-white);
  font-weight: 600;
}
footer button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
</style>
