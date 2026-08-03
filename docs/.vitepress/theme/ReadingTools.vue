<script setup lang="ts">
defineProps<{ theme: 'light' | 'dark'; fontScale: number }>()
defineEmits<{ toggleTheme: []; changeFont: [amount: number] }>()
</script>
<template>
  <aside class="reading-tools" aria-label="阅读设置">
    <button type="button" :aria-label="theme === 'light' ? '切换深色模式' : '切换浅色模式'" :title="theme === 'light' ? '切换深色模式' : '切换浅色模式'" @click="$emit('toggleTheme')">{{ theme === 'light' ? '◐' : '◑' }}</button>
    <span></span>
    <button type="button" aria-label="减小字体" title="减小字体" :disabled="fontScale <= .9" @click="$emit('changeFont', -.04)">A−</button>
    <button type="button" aria-label="增大字体" title="增大字体" :disabled="fontScale >= 1.22" @click="$emit('changeFont', .04)">A+</button>
  </aside>
</template>
