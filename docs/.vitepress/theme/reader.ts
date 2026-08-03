import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { inBrowser } from 'vitepress'

const KEY = 'tiancai-reader'

type StoredState = {
  theme: 'light' | 'dark'
  fontScale: number
  completed: string[]
  lastChapter?: string
}

const fallback: StoredState = { theme: 'light', fontScale: 1, completed: [] }
const state = reactive<StoredState>({ ...fallback })
const ready = ref(false)

function hydrate() {
  if (!ready.value && inBrowser) {
    try { Object.assign(state, fallback, JSON.parse(localStorage.getItem(KEY) || '{}')) } catch { Object.assign(state, fallback) }
    ready.value = true
  }
}

function save() {
  if (inBrowser && ready.value) localStorage.setItem(KEY, JSON.stringify(state))
}

export function useReaderState() {
  hydrate()

  watch(state, save, { deep: true })

  return {
    state,
    completedCount: computed(() => state.completed.length),
    toggleTheme: () => { state.theme = state.theme === 'light' ? 'dark' : 'light' },
    changeFont: (amount: number) => { state.fontScale = Math.min(1.22, Math.max(0.9, Number((state.fontScale + amount).toFixed(2)))) },
    complete: (id: string) => { if (!state.completed.includes(id)) state.completed.push(id) },
    isComplete: (id: string) => state.completed.includes(id),
    setLastChapter: (id: string) => { state.lastChapter = id },
  }
}

export function useReadingPosition(chapterId: string, onComplete: () => void) {
  const progress = ref(0)
  const savedPosition = ref(0)
  let timer: number | undefined

  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    progress.value = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0
    if (progress.value >= 88) onComplete()
    window.clearTimeout(timer)
    timer = window.setTimeout(() => {
      savedPosition.value = Math.round(window.scrollY)
      localStorage.setItem(`${KEY}:position:${chapterId}`, String(window.scrollY))
    }, 350)
  }

  onMounted(() => {
    const saved = Number(localStorage.getItem(`${KEY}:position:${chapterId}`) || 0)
    savedPosition.value = saved
    requestAnimationFrame(() => { if (saved > 0) window.scrollTo({ top: saved, behavior: 'instant' }) })
    window.addEventListener('scroll', update, { passive: true })
    update()
  })
  onBeforeUnmount(() => { window.removeEventListener('scroll', update); window.clearTimeout(timer) })
  return { progress, savedPosition }
}
