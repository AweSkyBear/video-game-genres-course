<script setup lang="ts">
// <CourseProgress /> — dashboard of all modules with per-module progress bars.
import { withBase } from 'vitepress'
import { useProgress } from '../progress'

const props = withDefaults(defineProps<{ compact?: boolean }>(), { compact: false })
const { moduleStats, totals, resume, resetAll } = useProgress()

function onReset() {
  if (confirm('Reset all lesson progress stored in this browser?')) resetAll()
}
</script>

<template>
  <div class="cp">
    <div class="summary">
      <div>
        <strong>{{ totals.completed }} / {{ totals.total }}</strong> lessons complete
        <div class="bar"><div :style="{ width: (totals.completed / totals.total) * 100 + '%' }" /></div>
      </div>
      <a v-if="resume" class="resume" :href="withBase(resume.path)">
        {{ totals.completed ? 'Resume' : 'Start' }}: {{ resume.lesson.title }} →
      </a>
    </div>
    <div class="grid" :class="{ compact: props.compact }">
      <a
        v-for="s in moduleStats"
        :key="s.module.id"
        class="card"
        :class="{ complete: s.completed === s.total }"
        :href="withBase(s.firstOpen?.path ?? s.module.base)"
      >
        <span class="id">{{ s.module.id }}</span>
        <span class="title">{{ s.module.title }}</span>
        <span v-if="!props.compact" class="sum">{{ s.module.summary }}</span>
        <span class="bar"><span :style="{ width: (s.completed / s.total) * 100 + '%' }" /></span>
        <span class="count">{{ s.completed }}/{{ s.total }}{{ s.module.lab ? ' · includes Play Lab' : '' }}</span>
      </a>
    </div>
    <button v-if="!props.compact" class="reset" @click="onReset">Reset progress</button>
  </div>
</template>

<style scoped>
.summary {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 24px;
  align-items: center;
  justify-content: space-between;
  margin: 16px 0;
}
.summary > div {
  min-width: 240px;
  flex: 1;
}
.bar {
  display: block;
  height: 6px;
  border-radius: 6px;
  background: var(--vp-c-default-soft);
  overflow: hidden;
  margin-top: 6px;
}
.bar > * {
  display: block;
  height: 100%;
  background: var(--vp-c-brand-1);
  transition: width 0.3s;
}
.resume {
  font-weight: 600;
  text-decoration: none;
  padding: 8px 14px;
  border-radius: 10px;
  background: var(--vp-c-brand-1);
  color: var(--vp-c-white) !important;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 12px;
}
.card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  text-decoration: none !important;
  color: var(--vp-c-text-1) !important;
  background: var(--vp-c-bg-soft);
  transition: border-color 0.2s;
}
.card:hover {
  border-color: var(--vp-c-brand-1);
}
.card.complete {
  border-color: var(--vp-c-success-1);
}
.card.complete .bar > * {
  background: var(--vp-c-success-1);
}
.id {
  font-size: 12px;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  font-family: var(--vp-font-family-mono);
}
.title {
  font-weight: 600;
}
.sum {
  font-size: 13px;
  color: var(--vp-c-text-2);
  line-height: 1.4;
  flex: 1;
}
.count {
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.reset {
  margin-top: 16px;
  font-size: 13px;
  color: var(--vp-c-text-2);
  text-decoration: underline;
}
</style>
