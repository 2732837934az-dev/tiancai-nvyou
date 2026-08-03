<script setup lang="ts">
import { book, chapters, groupedChapters, totalMinutes } from '../../book/book'
defineProps<{ completed: number; lastChapter?: string }>()
</script>

<template>
  <main>
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">{{ book.eyebrow }}</p>
        <h1>{{ book.title }}</h1>
        <p class="author">{{ book.author }} 著</p>
        <p class="subtitle">{{ book.subtitle }}</p>
        <div class="hero-actions">
          <a class="primary-button" :href="lastChapter ? chapters.find(c => c.id === lastChapter)?.href : chapters[0].href">{{ lastChapter ? '继续阅读' : '开始阅读' }} <span aria-hidden="true">→</span></a>
          <a class="quiet-link" href="/catalog">浏览目录</a>
        </div>
      </div>
      <div class="cover" role="img" :aria-label="book.coverAlt">
        <span class="cover-kicker">NOVEL · DIGITAL EDITION</span>
        <strong>天才<br>女友</strong>
        <i>素光同</i>
        <div class="constellation" aria-hidden="true"><b></b><b></b><b></b><b></b><b></b></div>
      </div>
    </section>

    <section class="intro-band content-band">
      <div><p class="section-label">关于这本书</p><h2>在每一次选择里，重新认识自己。</h2></div>
      <div><p>{{ book.description }}</p><p class="rights-note">{{ book.rightsNote }}</p></div>
    </section>

    <section class="facts content-band" aria-label="阅读信息">
      <div><span>阅读时长</span><strong>{{ book.readingHours }}</strong></div>
      <div><span>全书章节</span><strong>{{ chapters.length }} 章</strong></div>
      <div><span>本次已读</span><strong>{{ completed }} / {{ chapters.length }}</strong></div>
        <div><span>预计时长</span><strong>约 {{ totalMinutes }} 分钟</strong></div>
    </section>

    <section class="content-band two-column">
      <div><p class="section-label">适合谁读</p><ul class="plain-list"><li v-for="reader in book.readers" :key="reader">{{ reader }}</li></ul></div>
      <div><p class="section-label">阅读主题</p><ul class="plain-list"><li v-for="theme in book.themes" :key="theme">{{ theme }}</li></ul></div>
    </section>

    <section class="toc-preview content-band">
      <div class="section-heading"><div><p class="section-label">目录预览</p><h2>从这里进入故事</h2></div><a class="quiet-link" href="/catalog">完整目录 →</a></div>
      <div v-for="(part, title) in groupedChapters" :key="title" class="preview-part">
        <p>{{ title }}</p>
        <a v-for="chapter in part" :key="chapter.id" :href="chapter.href"><span>{{ chapter.title }}</span><small>{{ chapter.minutes }} 分钟</small></a>
      </div>
    </section>
  </main>
</template>
