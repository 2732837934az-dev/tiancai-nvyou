<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useData } from 'vitepress'
import { chapterByPath, chapters, groupedChapters } from '../../book/book'
import { useReadingPosition } from './reader'
import ReadingTools from './ReadingTools.vue'

const props = defineProps<{ theme: 'light' | 'dark'; fontScale: number; toggleTheme: () => void; changeFont: (amount: number) => void; complete: (id: string) => void; setLastChapter: (id: string) => void }>()
const { page } = useData()
const chapter = computed(() => chapterByPath(page.value.relativePath.replace(/\.md$/, '').replace(/^book\/chapters\//, '/book/chapters/')) || chapters[0])
const titleCharacterCount = computed(() => Math.max(12, Array.from(chapter.value.title).length + 1))
const index = computed(() => chapters.findIndex(c => c.id === chapter.value.id))
const prev = computed(() => chapters[index.value - 1])
const next = computed(() => chapters[index.value + 1])
const headings = ref<{ id: string; text: string; level: number }[]>([])
const navOpen = ref(false)
const mobileControlsOpen = ref(false)
const { progress, savedPosition } = useReadingPosition(chapter.value.id, () => props.complete(chapter.value.id))

function collectHeadings() {
  const titledSections = Array.from(document.querySelectorAll('.reader-content h2, .reader-content h3')).map((node) => ({ id: node.id, text: node.textContent || '', level: Number(node.tagName.slice(1)) }))
  if (titledSections.length) {
    headings.value = titledSections
    return
  }

  headings.value = []
}
function jump(id: string) { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); navOpen.value = false }
function resumePosition() { window.scrollTo({ top: savedPosition.value, behavior: 'smooth' }) }
onMounted(() => { props.setLastChapter(chapter.value.id); nextTick(collectHeadings) })
watch(chapter, () => { props.setLastChapter(chapter.value.id); nextTick(collectHeadings) })
</script>

<template>
  <div class="reading-progress" :style="{ width: progress + '%' }" aria-hidden="true"></div>
  <main class="reader-shell" :style="{ '--reader-scale': fontScale }">
    <aside class="reader-side">
      <a href="/catalog">← 目录</a>
      <button type="button" class="outline-button" @click="navOpen = !navOpen" :aria-expanded="navOpen">全书目录 <span aria-hidden="true">⌄</span></button>
      <div class="book-outline" :class="{ open: navOpen }" aria-label="全书目录">
        <details v-for="(part, name) in groupedChapters" :key="name" :open="name === chapter.part">
          <summary>{{ name }}</summary>
          <a v-for="item in part" :key="item.id" :href="item.href" :class="{ active: item.id === chapter.id }">{{ item.title }}</a>
        </details>
      </div>
    </aside>
    <article class="reader-article" :style="{ '--reader-title-length': titleCharacterCount }">
      <header class="chapter-header"><p>{{ chapter.part }}</p><h1>{{ chapter.title }}</h1><div><span>第 {{ index + 1 }} / {{ chapters.length }} 章</span><span>{{ chapter.minutes }} 分钟阅读</span><span>{{ Math.round(progress) }}% 本章进度</span></div></header>
      <div class="chapter-summary"><strong>本章摘要</strong><p>{{ chapter.summary }}</p></div>
      <div class="reader-content"><Content /></div>
      <footer class="chapter-footer"><a v-if="prev" :href="prev.href" class="chapter-link previous"><small>上一章</small><strong>← {{ prev.title }}</strong></a><a v-else href="/catalog" class="chapter-link previous"><small>浏览</small><strong>← 返回目录</strong></a><a v-if="next" :href="next.href" class="chapter-link next"><small>下一章</small><strong>{{ next.title }} →</strong></a><a v-else href="/" class="chapter-link next"><small>读完了</small><strong>返回首页 →</strong></a></footer>
    </article>
    <aside class="reader-right" aria-label="阅读辅助">
      <div v-if="headings.length" class="reader-toc"><p>本章目录</p><nav aria-label="本章目录"><button v-for="heading in headings" :key="heading.id" type="button" :class="'level-' + heading.level" @click="jump(heading.id)">{{ heading.text }}</button></nav></div>
      <button v-if="savedPosition > 0" type="button" class="resume-position" @click="resumePosition">继续上次阅读位置</button>
      <ReadingTools :theme="theme" :font-scale="fontScale" @toggle-theme="toggleTheme" @change-font="changeFont" />
    </aside>
  </main>
  <button type="button" class="mobile-reader-fab" :aria-expanded="mobileControlsOpen" aria-controls="mobile-reader-controls" title="阅读工具" @click="mobileControlsOpen = !mobileControlsOpen">☰</button>
  <div id="mobile-reader-controls" class="mobile-reader-panel" :class="{ open: mobileControlsOpen }">
    <nav class="mobile-chapter-nav" aria-label="快速切换章节">
      <a v-if="prev" :href="prev.href" :aria-label="`上一章：${prev.title}`">← 上一章</a>
      <span v-else aria-disabled="true">← 上一章</span>
      <a v-if="next" :href="next.href" :aria-label="`下一章：${next.title}`">下一章 →</a>
      <span v-else aria-disabled="true">下一章 →</span>
    </nav>
    <ReadingTools class="mobile-reading-tools" :theme="theme" :font-scale="fontScale" @toggle-theme="toggleTheme" @change-font="changeFont" />
  </div>
  <nav class="quick-chapter-nav" aria-label="快速切换章节">
    <a v-if="prev" :href="prev.href" class="quick-chapter-button previous" :aria-label="`上一章：${prev.title}`">← 上一章</a>
    <span v-else class="quick-chapter-button previous disabled" aria-disabled="true">← 上一章</span>
    <a v-if="next" :href="next.href" class="quick-chapter-button next" :aria-label="`下一章：${next.title}`">下一章 →</a>
    <span v-else class="quick-chapter-button next disabled" aria-disabled="true">下一章 →</span>
  </nav>
</template>
