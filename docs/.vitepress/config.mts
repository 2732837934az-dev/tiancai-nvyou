import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '天才女友',
  description: '一部适合沉浸阅读的数字书籍',
  cleanUrls: true,
  appearance: false,
  head: [
    ['link', { rel: 'icon', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#f6f1e7' }],
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' }]
  ],
  themeConfig: {
    search: { provider: 'local' }
  }
})
