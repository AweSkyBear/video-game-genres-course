<script setup lang="ts">
/**
 * <VideoEmbed id="YOUTUBE_ID" title="..." author="..." :start="0" />
 * Click-to-load facade: nothing is fetched from YouTube until the learner presses play,
 * then it loads from the privacy-enhanced youtube-nocookie.com domain.
 * ONLY use IDs verified with scripts/verify-videos.mjs.
 */
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{ id: string; title: string; author?: string; start?: number }>(), {
  start: 0,
})
const active = ref(false)
const src = computed(
  () => `https://www.youtube-nocookie.com/embed/${props.id}?autoplay=1&rel=0&start=${props.start}`,
)
const thumb = computed(() => `https://i.ytimg.com/vi/${props.id}/hqdefault.jpg`)
const watchUrl = computed(() => `https://www.youtube.com/watch?v=${props.id}${props.start ? `&t=${props.start}s` : ''}`)
</script>

<template>
  <figure class="ve">
    <figcaption>
      <span class="badge">🎬 WATCH</span>
      <span class="t">{{ title }}</span>
      <span v-if="author" class="a">by {{ author }}</span>
    </figcaption>
    <div class="frame">
      <iframe
        v-if="active"
        :src="src"
        :title="title"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
      />
      <button v-else class="facade" @click="active = true" :aria-label="`Play video: ${title}`">
        <img :src="thumb" :alt="''" loading="lazy" />
        <span class="play">▶</span>
      </button>
    </div>
    <a class="ext" :href="watchUrl" target="_blank" rel="noopener">Open on YouTube ↗</a>
  </figure>
</template>

<style scoped>
.ve {
  margin: 24px 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  overflow: hidden;
  background: var(--vp-c-bg-soft);
}
figcaption {
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;
  padding: 10px 14px;
  font-size: 14px;
}
.badge {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  background: #e5484d;
  color: #fff;
  padding: 2px 8px;
  border-radius: 999px;
}
.t {
  font-weight: 600;
}
.a {
  color: var(--vp-c-text-2);
}
.frame {
  position: relative;
  aspect-ratio: 16 / 9;
  background: #000;
}
.frame iframe,
.facade {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}
.facade {
  padding: 0;
  cursor: pointer;
  background: #000;
}
.facade img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.85;
}
.play {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 72px;
  height: 50px;
  border-radius: 12px;
  background: #e5484d;
  color: #fff;
  font-size: 24px;
  display: grid;
  place-items: center;
}
.facade:hover .play {
  filter: brightness(1.1);
}
.ext {
  display: block;
  padding: 8px 14px;
  font-size: 13px;
}
</style>
