import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import CoreLoop from './components/CoreLoop.vue'
import GenreRadar from './components/GenreRadar.vue'
import Quiz from './components/Quiz.vue'
import VideoEmbed from './components/VideoEmbed.vue'
import Worksheet from './components/Worksheet.vue'
import LessonMeta from './components/LessonMeta.vue'
import LessonFooter from './components/LessonFooter.vue'
import CourseProgress from './components/CourseProgress.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-before': () => h(LessonMeta),
      'doc-after': () => h(LessonFooter),
    })
  },
  enhanceApp({ app }) {
    app.component('CoreLoop', CoreLoop)
    app.component('GenreRadar', GenreRadar)
    app.component('Quiz', Quiz)
    app.component('VideoEmbed', VideoEmbed)
    app.component('Worksheet', Worksheet)
    app.component('CourseProgress', CourseProgress)
  },
} satisfies Theme
