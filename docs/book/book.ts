import { generatedChapters } from './catalog.generated'

export type Chapter = {
  id: string
  title: string
  part: string
  href: string
  summary: string
  minutes: number
  keywords: string[]
  note?: string
}

export const book = {
  title: '天才女友',
  author: '素光同',
  eyebrow: '数字阅读版 · 完整正文与番外',
  subtitle: '从天才少女的好奇心出发，走过知识、成长与漫长的同行。',
  description: '林知夏拥有超乎常人的天赋，也拥有对知识永不熄灭的好奇。故事从 2004 年的小学教室出发，沿着求学、科研与人生选择一路向前，写下她与江逾白共同成长的二十年。',
  readers: ['喜欢成长型长篇故事的读者', '对科学、学习与研究生活感兴趣的读者', '偏好细水长流情感线的读者'],
  themes: ['好奇心与自我成长', '学习、研究与长期主义', '青梅竹马的陪伴与理解'],
  readingHours: '约 80–95 小时',
  coverAlt: '《天才女友》抽象封面：深蓝夜空中的金色星线',
  rightsNote: '正文与番外来自站点持有者提供的材料，仅用于此数字阅读站展示。'
}

export const chapters: Chapter[] = generatedChapters

export const chapterByPath = (path: string) => chapters.find((chapter) =>
  path.replace(/\.html$/, '').replace(/\/$/, '') === chapter.href
)

export const groupedChapters = chapters.reduce<Record<string, Chapter[]>>((groups, chapter) => {
  ;(groups[chapter.part] ||= []).push(chapter)
  return groups
}, {})

export const totalMinutes = chapters.reduce((total, chapter) => total + chapter.minutes, 0)
