<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { chapters } from '../../book/book'

const props = defineProps<{ open: boolean; texts: Record<string, string> }>()
const emit = defineEmits<{ close: [] }>()
const query = ref('')
const matches = computed(() => {
  const needle = query.value.trim().toLowerCase()
  if (!needle) return []
  return chapters.filter((chapter) => `${chapter.title} ${chapter.summary} ${chapter.keywords.join(' ')} ${props.texts[chapter.id] || ''}`.toLowerCase().includes(needle)).map((chapter) => {
    const plain = (props.texts[chapter.id] || '').replace(/^---[\s\S]*?---/, ' ').replace(/[#>*_`\-]/g, ' ').replace(/\s+/g, ' ')
    const at = plain.toLowerCase().indexOf(needle)
    return { chapter, excerpt: at >= 0 ? `…${plain.slice(Math.max(0, at - 38), at + needle.length + 70)}…` : chapter.summary }
  })
})
watch(() => props.open, (isOpen) => { if (isOpen) nextTick(() => document.querySelector<HTMLInputElement>('#book-search')?.focus()) })
</script>
<template>
  <Teleport to="body"><div v-if="open" class="search-dialog" role="dialog" aria-modal="true" aria-label="搜索全书" @keydown.esc="emit('close')"><div class="search-panel"><div class="search-panel-head"><label for="book-search">搜索全书</label><button type="button" aria-label="关闭搜索" @click="emit('close')">×</button></div><input id="book-search" v-model="query" type="search" placeholder="搜索章节标题或正文"><p v-if="query && !matches.length" class="empty-state">没有找到结果。</p><ul v-else-if="query"><li v-for="match in matches" :key="match.chapter.id"><a :href="match.chapter.href" @click="emit('close')"><strong>{{ match.chapter.title }}</strong><span>{{ match.excerpt }}</span></a></li></ul><p v-else class="search-hint">例如：林知夏、学校、研究</p></div></div></Teleport>
</template>
