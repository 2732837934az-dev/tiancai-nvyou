<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData } from 'vitepress'
import { chapters } from '../../book/book'
import BookHeader from './BookHeader.vue'
import HomePage from './HomePage.vue'
import CatalogPage from './CatalogPage.vue'
import CharacterMap from './CharacterMap.vue'
import ReaderPage from './ReaderPage.vue'
import SearchDialog from './SearchDialog.vue'
import { useReaderState } from './reader'

const { frontmatter, page } = useData()
const { state, completedCount, toggleTheme, changeFont, complete, isComplete, setLastChapter } = useReaderState()
const searchOpen = ref(false)
const rawModules = import.meta.glob('../../book/chapters/*.md', { eager: true, query: '?raw', import: 'default' }) as Record<string, string>
const chapterTexts = computed(() => Object.fromEntries(chapters.map((chapter) => [chapter.id, Object.entries(rawModules).find(([path]) => path.endsWith(`${chapter.id}.md`))?.[1] || ''])))
</script>
<template>
  <div class="book-app" :class="`theme-${state.theme}`">
    <a class="skip-link" href="#main-content">跳到正文</a>
    <BookHeader :completed="completedCount" :last-chapter="state.lastChapter" @search="searchOpen = true" />
    <div id="main-content">
      <HomePage v-if="frontmatter.page === 'home'" :completed="completedCount" :last-chapter="state.lastChapter" />
      <CatalogPage v-else-if="frontmatter.page === 'catalog'" :is-complete="isComplete" />
      <CharacterMap v-else-if="frontmatter.page === 'characters'" />
      <ReaderPage v-else-if="frontmatter.page === 'reader'" :key="page.relativePath" :theme="state.theme" :font-scale="state.fontScale" :toggle-theme="toggleTheme" :change-font="changeFont" :complete="complete" :set-last-chapter="setLastChapter" />
      <main v-else class="not-found page-shell"><p class="eyebrow">404</p><h1>这一页还没有写好</h1><p class="page-lead">你可以回到目录，从任意章节重新进入故事。</p><a class="primary-button" href="/catalog">返回目录</a></main>
    </div>
    <footer v-if="frontmatter.page !== 'reader'" class="site-footer">《天才女友》数字阅读版 · 当前为原创示例内容 · <a href="/catalog">开始阅读</a></footer>
    <SearchDialog :open="searchOpen" :texts="chapterTexts" @close="searchOpen = false" />
  </div>
</template>
