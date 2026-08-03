<script setup lang="ts">
import { computed } from 'vue'
import { book, chapters } from '../../book/book'

const props = defineProps<{ completed: number; lastChapter?: string }>()
defineEmits<{ search: [] }>()
const resume = computed(() => chapters.find((item) => item.id === props.lastChapter) || chapters[0])
</script>

<template>
  <header class="site-header">
    <a class="brand" href="/" aria-label="返回《天才女友》首页">{{ book.title }}</a>
    <nav aria-label="主导航">
      <a href="/catalog">目录</a>
      <a href="/characters">人物</a>
    </nav>
    <div class="header-actions">
      <a v-if="lastChapter" class="resume-link" :href="resume.href">继续阅读 <span>{{ completed }}/{{ chapters.length }}</span></a>
      <button class="icon-button" type="button" aria-label="搜索全书" title="搜索全书" @click="$emit('search')">
        <span aria-hidden="true">⌕</span>
      </button>
    </div>
  </header>
</template>
