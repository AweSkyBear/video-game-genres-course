<script setup lang="ts">
// Injected below every lesson (layout slot `doc-after`): mark complete + continue.
import { withBase } from 'vitepress'
import { useProgress } from '../progress'

const { current, next, isDone, toggle } = useProgress()
</script>

<template>
  <div v-if="current" class="lf">
    <button class="mark" :class="{ on: isDone(current.path) }" @click="toggle(current.path)">
      {{ isDone(current.path) ? '✔ Completed — click to undo' : 'Mark lesson as complete' }}
    </button>
    <a v-if="next" class="next" :href="withBase(next.path)">
      Up next: <strong>{{ next.lesson.slug === 'index' ? `Module ${next.module.id}: ${next.module.title}` : next.lesson.title }}</strong> →
    </a>
    <a v-else class="next" :href="withBase('/progress')">🎓 You finished the course — view your progress →</a>
  </div>
</template>

<style scoped>
.lf {
  margin-top: 40px;
  padding: 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  justify-content: space-between;
  background: var(--vp-c-bg-soft);
}
.mark {
  border: 1px solid var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  border-radius: 10px;
  padding: 8px 16px;
  font-weight: 600;
  font-size: 14px;
}
.mark.on {
  background: var(--vp-c-success-soft);
  border-color: var(--vp-c-success-1);
  color: var(--vp-c-success-1);
}
.next {
  font-size: 14px;
  text-decoration: none;
}
</style>
