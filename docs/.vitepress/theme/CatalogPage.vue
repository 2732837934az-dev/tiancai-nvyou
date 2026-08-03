<script setup lang="ts">
import { computed, ref } from 'vue'
import { chapters, groupedChapters } from '../../book/book'
const props = defineProps<{ isComplete: (id: string) => boolean }>()
const query = ref('')
const filtered = computed(() => {
  const needle = query.value.trim().toLowerCase()
  if (!needle) return groupedChapters
  return Object.fromEntries(Object.entries(groupedChapters).map(([part, list]) => [part, list.filter(c => `${c.title} ${c.summary} ${c.keywords.join(' ')}`.toLowerCase().includes(needle))]).filter(([, list]) => list.length))
})
</script>

<template>
  <main class="page-shell catalog-page">
    <p class="eyebrow">READING GUIDE</p><h1>目录</h1><p class="page-lead">按章节进入，也可以从上次停下的地方继续。正文与番外共 {{ chapters.length }} 篇。</p>
    <label class="search-field"><span aria-hidden="true">⌕</span><input v-model="query" type="search" placeholder="筛选标题或摘要" aria-label="筛选目录"></label>
    <section v-for="(part, name) in filtered" :key="name" class="catalog-part">
      <h2>{{ name }}</h2>
      <ol>
        <li v-for="chapter in part" :key="chapter.id" :class="{ complete: props.isComplete(chapter.id) }">
          <a :href="chapter.href"><span class="chapter-order">{{ String(chapters.indexOf(chapter) + 1).padStart(2, '0') }}</span><span class="chapter-copy"><strong>{{ chapter.title }}</strong><small>{{ chapter.summary }}</small></span><span class="chapter-meta">{{ props.isComplete(chapter.id) ? '已读' : chapter.minutes + ' 分钟' }} <b aria-hidden="true">→</b></span></a>
        </li>
      </ol>
    </section>
    <p v-if="!Object.keys(filtered).length" class="empty-state">没有找到匹配的章节。试试换一个关键词。</p>
  </main>
</template>
